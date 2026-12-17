<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Actions\Customers\CustomerLookup;
use App\Http\Requests\CustomerHistoryRequest;
use App\Http\Requests\CustomerListRequest;
use Illuminate\Http\JsonResponse;

/**
 * Live customer lookups for one deployment. Nothing is saved. The browser never sees PayHub's URL or token.
 * History takes the email in the POST body so it never lands in a URL, access log or analytics.
 */
class CustomerController extends Controller
{
    public function index(CustomerListRequest $request, string $deployment, CustomerLookup $lookup): JsonResponse
    {
        /** @var array<string, scalar> $query */
        $query = array_filter($request->validated(), fn (mixed $value): bool => $value !== null && $value !== '');

        return $lookup->list($deployment, $query);
    }

    public function history(CustomerHistoryRequest $request, string $deployment, CustomerLookup $lookup): JsonResponse
    {
        return $lookup->history($deployment, strtolower(trim($request->string('email')->toString())));
    }
}
