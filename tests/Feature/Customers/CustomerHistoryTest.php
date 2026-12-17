<?php

declare(strict_types=1);

namespace Tests\Feature\Customers;

use App\Models\Deployment;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\Client\Factory;
use Illuminate\Http\Client\Request;
use Illuminate\Support\Facades\Http;
use Tests\TestCase;

class CustomerHistoryTest extends TestCase
{
    use RefreshDatabase;

    private const URL = 'https://pay.example.test/api/central/v1/customers/history*';

    private User $admin;

    protected function setUp(): void
    {
        parent::setUp();

        $this->admin = User::factory()->create();
        Deployment::factory()->create(['slug' => 'ebit', 'base_url' => 'https://pay.example.test', 'token' => 'secret-token-123']);
    }

    /**
     * @return array<string, mixed>
     */
    private function sample(): array
    {
        /** @var array<string, mixed> */
        return json_decode((string) file_get_contents(base_path('docs/central-dashboard-customer-history-sample.json')), true, 512, JSON_THROW_ON_ERROR);
    }

    public function test_a_guest_is_refused(): void
    {
        $this->postJson('/deployments/ebit/customers/history', ['email' => 'ann@example.com'])->assertUnauthorized();
    }

    public function test_it_maps_the_history_and_sends_the_email_only_to_payhub(): void
    {
        Http::fake([self::URL => Http::response($this->sample())]);

        $this->actingAs($this->admin)->postJson('/deployments/ebit/customers/history', ['email' => ' Ann@Example.com '])
            ->assertOk()
            ->assertHeader('Cache-Control', 'no-store, private')
            ->assertJsonPath('customer.name', 'Ann Smith')
            ->assertJsonPath('customer.paid.usd', 125000)
            ->assertJsonPath('paymentsTotal', 1)
            ->assertJsonPath('payments.0.reference', '#001234')
            ->assertJsonPath('payments.0.expired', false)
            ->assertJsonPath('payments.0.attemptsTotal', 1)
            ->assertJsonPath('payments.0.attempts.0.reason', 'Payment succeeded');

        Http::assertSent(fn (Request $request): bool => $request->hasHeader('Authorization', 'Bearer secret-token-123')
            && $request['email'] === 'ann@example.com');
    }

    public function test_the_email_is_not_accepted_in_the_url_and_must_be_valid(): void
    {
        Http::fake();

        $this->actingAs($this->admin)->postJson('/deployments/ebit/customers/history?email=ann@example.com')->assertUnprocessable();
        $this->actingAs($this->admin)->postJson('/deployments/ebit/customers/history', ['email' => 'nope'])->assertUnprocessable();
        $this->actingAs($this->admin)->getJson('/deployments/ebit/customers/history?email=ann@example.com')->assertStatus(405);

        Http::assertNothingSent();
    }

    public function test_an_expired_payment_and_a_cut_attempt_list_keep_their_totals(): void
    {
        $sample = $this->sample();
        $sample['payments_total'] = 230;
        $sample['payments'][0]['expired'] = true;
        $sample['payments'][0]['status'] = 'pending';
        $sample['payments'][0]['attempts_total'] = 212;
        Http::fake([self::URL => Http::response($sample)]);

        $this->actingAs($this->admin)->postJson('/deployments/ebit/customers/history', ['email' => 'ann@example.com'])
            ->assertOk()
            ->assertJsonPath('paymentsTotal', 230)
            ->assertJsonPath('payments.0.expired', true)
            ->assertJsonPath('payments.0.attemptsTotal', 212)
            ->assertJsonCount(1, 'payments.0.attempts');
    }

    public function test_each_payhub_error_becomes_a_fixed_code(): void
    {
        $cases = [
            [404, '', 404, 'not_enabled'],
            [404, '{"error":"customer_not_found"}', 404, 'not_found'],
            [422, '{"error":"invalid_request"}', 422, 'invalid'],
            [401, '{"error":"unauthenticated"}', 503, 'unavailable'],
            [403, '{"error":"https_required"}', 503, 'unavailable'],
            [503, '{"error":"customers_unavailable"}', 503, 'unavailable'],
        ];

        foreach ($cases as [$upstream, $body, $status, $code]) {
            Http::swap(new Factory);
            Http::fake([self::URL => Http::response($body, $upstream)]);

            $this->actingAs($this->admin)->postJson('/deployments/ebit/customers/history', ['email' => 'ann@example.com'])
                ->assertStatus($status)
                ->assertExactJson(['error' => $code]);
        }
    }

    public function test_a_429_passes_the_wait_on(): void
    {
        Http::fake([self::URL => Http::response('', 429, ['Retry-After' => '12'])]);

        $this->actingAs($this->admin)->postJson('/deployments/ebit/customers/history', ['email' => 'ann@example.com'])
            ->assertStatus(429)
            ->assertExactJson(['error' => 'rate_limited', 'retryAfter' => 12]);
    }

    public function test_history_is_per_deployment(): void
    {
        Deployment::factory()->create(['slug' => 'other', 'base_url' => 'https://other.example.test', 'token' => 'other-token']);
        Http::fake(['https://other.example.test/*' => Http::response($this->sample())]);

        $this->actingAs($this->admin)->postJson('/deployments/other/customers/history', ['email' => 'ann@example.com'])->assertOk();

        Http::assertSent(fn (Request $request): bool => str_starts_with($request->url(), 'https://other.example.test/')
            && $request->hasHeader('Authorization', 'Bearer other-token'));
        Http::assertSentCount(1);
    }
}
