<?php

declare(strict_types=1);

namespace App\Actions\Brands;

use RuntimeException;

/**
 * An import that stopped. The message is always a fixed line, never a reply body, a URL or exception text.
 */
class ImportRefused extends RuntimeException {}
