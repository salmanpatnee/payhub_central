<?php

declare(strict_types=1);

namespace Tests\Feature\Customers;

use App\Models\Deployment;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\Client\ConnectionException;
use Illuminate\Http\Client\Factory;
use Illuminate\Http\Client\Request;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use Tests\TestCase;

class CustomerListTest extends TestCase
{
    use RefreshDatabase;

    private const URL = 'https://pay.example.test/api/central/v1/customers*';

    private User $admin;

    private Deployment $deployment;

    protected function setUp(): void
    {
        parent::setUp();

        $this->admin = User::factory()->create();
        $this->deployment = Deployment::factory()->create([
            'slug' => 'ebit',
            'base_url' => 'https://pay.example.test',
            'token' => 'secret-token-123',
        ]);
    }

    /**
     * @return array<string, mixed>
     */
    private function sample(): array
    {
        /** @var array<string, mixed> */
        return json_decode((string) file_get_contents(base_path('docs/central-dashboard-customers-sample.json')), true, 512, JSON_THROW_ON_ERROR);
    }

    public function test_a_guest_is_refused(): void
    {
        $this->getJson('/deployments/ebit/customers')->assertUnauthorized();
    }

    public function test_it_maps_the_reply_and_sends_the_bearer_token_and_query(): void
    {
        Http::fake([self::URL => Http::response($this->sample())]);

        $response = $this->actingAs($this->admin)
            ->getJson('/deployments/ebit/customers?window=this_month&type=new&search=ann&page=2&per_page=10')
            ->assertOk()
            ->assertHeader('Cache-Control', 'no-store, private')
            ->assertJsonPath('timezone', 'Asia/Karachi')
            ->assertJsonPath('rows.0.email', 'ann@example.com')
            ->assertJsonPath('rows.0.isNew', true)
            ->assertJsonPath('rows.0.paid.usd', 125000)
            ->assertJsonPath('meta.lastPage', 1);

        $this->assertStringNotContainsString('secret-token-123', $response->getContent() ?: '');

        Http::assertSent(fn (Request $request): bool => $request->hasHeader('Authorization', 'Bearer secret-token-123')
            && $request->method() === 'GET'
            && str_starts_with($request->url(), 'https://pay.example.test/api/central/v1/customers?')
            && $request['window'] === 'this_month'
            && $request['type'] === 'new'
            && $request['search'] === 'ann'
            && (int) $request['page'] === 2
            && (int) $request['per_page'] === 10);
    }

    public function test_no_filter_means_no_query_is_sent(): void
    {
        Http::fake([self::URL => Http::response($this->sample())]);

        $this->actingAs($this->admin)->getJson('/deployments/ebit/customers')->assertOk();

        Http::assertSent(fn (Request $request): bool => $request->url() === 'https://pay.example.test/api/central/v1/customers');
    }

    public function test_a_null_name_and_an_empty_list_pass_through(): void
    {
        $sample = $this->sample();
        $sample['data'] = [['email' => 'x@example.com', 'name' => null, 'is_new' => false, 'payments_count' => 1, 'paid' => ['usd' => 0, 'gbp' => 500, 'pkr' => 0], 'last_paid_at' => null]];
        Http::fake([self::URL => Http::response($sample)]);

        $this->actingAs($this->admin)->getJson('/deployments/ebit/customers')
            ->assertOk()
            ->assertJsonPath('rows.0.name', null)
            ->assertJsonPath('rows.0.paid.gbp', 500);

        Http::swap(new Factory);
        $sample['data'] = [];
        Http::fake([self::URL => Http::response($sample)]);

        $this->actingAs($this->admin)->getJson('/deployments/ebit/customers')->assertOk()->assertJsonPath('rows', []);
    }

    public function test_bad_input_is_refused_before_any_call(): void
    {
        Http::fake();

        foreach (['window=week', 'type=old', 'page=0', 'per_page=101', 'search='.str_repeat('a', 101)] as $query) {
            $this->actingAs($this->admin)->getJson('/deployments/ebit/customers?'.$query)->assertUnprocessable();
        }

        Http::assertNothingSent();
    }

    public function test_each_payhub_error_becomes_a_fixed_code(): void
    {
        $cases = [
            [401, '{"error":"unauthenticated"}', 503, 'unavailable'],
            [403, '{"error":"https_required"}', 503, 'unavailable'],
            [404, '', 404, 'not_enabled'],
            [422, '{"error":"invalid_request"}', 422, 'invalid'],
            [503, '{"error":"customers_unavailable"}', 503, 'unavailable'],
            [500, 'boom with secret-token-123', 503, 'unavailable'],
        ];

        foreach ($cases as [$upstream, $body, $status, $code]) {
            Http::swap(new Factory);
            Http::fake([self::URL => Http::response($body, $upstream)]);

            $response = $this->actingAs($this->admin)->getJson('/deployments/ebit/customers')
                ->assertStatus($status)
                ->assertExactJson(['error' => $code]);

            $this->assertStringNotContainsString('secret', $response->getContent() ?: '');
        }
    }

    public function test_a_429_passes_the_wait_on_clamped(): void
    {
        foreach (['7' => 7, '900' => 60, 'soon' => 30, '0' => 1] as $header => $wait) {
            Http::swap(new Factory);
            Http::fake([self::URL => Http::response('', 429, ['Retry-After' => (string) $header])]);

            $this->actingAs($this->admin)->getJson('/deployments/ebit/customers')
                ->assertStatus(429)
                ->assertExactJson(['error' => 'rate_limited', 'retryAfter' => $wait]);
        }
    }

    public function test_a_timeout_or_a_bad_reply_is_unavailable(): void
    {
        Http::fake([self::URL => fn () => throw new ConnectionException('cURL error 28: with secret-token-123')]);
        $this->actingAs($this->admin)->getJson('/deployments/ebit/customers')->assertStatus(503)->assertExactJson(['error' => 'unavailable']);

        Http::swap(new Factory);
        Http::fake([self::URL => Http::response('not json', 200)]);
        $this->actingAs($this->admin)->getJson('/deployments/ebit/customers')->assertStatus(503)->assertExactJson(['error' => 'unavailable']);

        Http::swap(new Factory);
        Http::fake([self::URL => Http::response(['data' => 'wrong'], 200)]);
        $this->actingAs($this->admin)->getJson('/deployments/ebit/customers')->assertStatus(503)->assertExactJson(['error' => 'unavailable']);
    }

    public function test_a_removed_or_unknown_deployment_is_a_404_and_nothing_is_called(): void
    {
        Http::fake();
        $this->deployment->delete();

        $this->actingAs($this->admin)->getJson('/deployments/ebit/customers')->assertNotFound();
        $this->actingAs($this->admin)->getJson('/deployments/nope/customers')->assertNotFound();

        Http::assertNothingSent();
    }

    public function test_a_paused_deployment_can_still_be_looked_up(): void
    {
        Http::fake([self::URL => Http::response($this->sample())]);
        Deployment::query()->whereKey($this->deployment->id)->update(['is_active' => false]);

        $this->actingAs($this->admin)->getJson('/deployments/ebit/customers')->assertOk();
    }

    public function test_nothing_is_logged_and_the_pull_hold_is_untouched(): void
    {
        $log = Log::spy();
        Http::fake([self::URL => Http::response('', 429, ['Retry-After' => '30'])]);

        $this->actingAs($this->admin)->getJson('/deployments/ebit/customers')->assertStatus(429);

        $log->shouldNotHaveReceived('info');
        $log->shouldNotHaveReceived('warning');
        $log->shouldNotHaveReceived('error');
        $this->assertNull($this->deployment->fresh()?->do_not_pull_before);
        $this->assertDatabaseCount('pulls', 0);
    }
}
