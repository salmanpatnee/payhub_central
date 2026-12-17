<?php

declare(strict_types=1);

namespace App\Actions\Customers;

use App\Models\Deployment;
use Illuminate\Contracts\Encryption\DecryptException;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Crypt;

/**
 * Finds the deployment, reads its token on the server, calls PayHub and maps the answer.
 * Throws ModelNotFoundException (a 404) for an unknown or removed slug. Nothing is saved or logged.
 */
class CustomerLookup
{
    private const LIST_PATH = '/api/central/v1/customers';

    private const HISTORY_PATH = '/api/central/v1/customers/history';

    public function __construct(
        private readonly FetchCustomers $fetch,
        private readonly CustomerReplyMapper $mapper,
    ) {}

    /**
     * @param  array<string, scalar>  $query
     */
    public function list(string $slug, array $query): JsonResponse
    {
        return $this->mapper->list($this->call($slug, self::LIST_PATH, $query));
    }

    public function history(string $slug, string $email): JsonResponse
    {
        return $this->mapper->history($this->call($slug, self::HISTORY_PATH, ['email' => $email]));
    }

    /**
     * @param  array<string, scalar>  $query
     */
    private function call(string $slug, string $path, array $query): CustomerReply
    {
        $deployment = Deployment::query()->select(['id', 'base_url', 'token'])->where('slug', $slug)->firstOrFail();
        $token = $this->readToken($deployment);

        if ($token === null || $token === '') {
            return new CustomerReply(null, null, null);
        }

        return $this->fetch->handle($deployment->base_url, $token, $path, $query);
    }

    private function readToken(Deployment $deployment): ?string
    {
        try {
            $stored = $deployment->getRawOriginal('token');

            return is_string($stored) ? Crypt::decryptString($stored) : null;
        } catch (DecryptException) {
            return null;
        }
    }
}
