<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Actions\Brands\DetectLogoType;
use App\Models\Brand;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Symfony\Component\HttpFoundation\Response;

class BrandLogoController extends Controller
{
    /**
     * Serve a brand's logo without a login (payment pages need it). Archived brands too.
     */
    public function __invoke(Request $request, string $slug, DetectLogoType $types): Response
    {
        $brand = Brand::query()->select(['id', 'logo_path', 'logo_hash'])->where('slug', $slug)->first();

        if ($brand === null || $brand->logo_path === null || ! Storage::disk('local')->exists($brand->logo_path)) {
            abort(404);
        }

        $etag = '"'.$brand->logo_hash.'"';
        $headers = [
            'ETag' => $etag,
            'Cache-Control' => 'public, max-age=300',
            'Content-Disposition' => 'inline',
            'X-Content-Type-Options' => 'nosniff',
        ];

        if ($request->headers->get('If-None-Match') === $etag) {
            return response('', 304, $headers);
        }

        $bytes = Storage::disk('local')->get($brand->logo_path) ?? '';
        $mime = $types->mime($bytes);

        if ($mime === null) {
            abort(404);
        }

        if ($mime === 'image/svg+xml') {
            // Scripts must never run, even if the SVG is opened directly.
            $headers['Content-Security-Policy'] = "default-src 'none'; style-src 'unsafe-inline'; sandbox";
        }

        return response($bytes, 200, $headers + ['Content-Type' => $mime]);
    }
}
