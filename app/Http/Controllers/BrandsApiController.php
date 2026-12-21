<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Actions\Brands\BuildBrandsReply;
use Illuminate\Database\QueryException;
use Illuminate\Http\JsonResponse;

class BrandsApiController extends Controller
{
    /**
     * The whole brand list for a deployment. The token was checked by the route middleware.
     */
    public function __invoke(BuildBrandsReply $reply): JsonResponse
    {
        try {
            return response()->json($reply->handle());
        } catch (QueryException) {
            // A fixed body: never the database message.
            return response()->json(['error' => 'brands_unavailable'], 503);
        }
    }
}
