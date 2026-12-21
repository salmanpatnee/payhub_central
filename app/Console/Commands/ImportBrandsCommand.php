<?php

declare(strict_types=1);

namespace App\Console\Commands;

use App\Actions\Brands\ImportBrands;
use App\Actions\Brands\ImportRefused;
use App\Models\Deployment;
use Illuminate\Console\Attributes\Description;
use Illuminate\Console\Attributes\Signature;
use Illuminate\Console\Command;

#[Signature('brands:import {key : The deployment key}')]
#[Description('Copy the brands that already exist in one deployment into Central, without overwriting any')]
class ImportBrandsCommand extends Command
{
    public function handle(ImportBrands $import): int
    {
        // A removed deployment is left out by soft delete. A paused one is allowed.
        $deployment = Deployment::query()->where('slug', strtolower((string) $this->argument('key')))->first();

        if ($deployment === null) {
            $this->error('Not imported: no deployment has that key.');

            return self::FAILURE;
        }

        try {
            $result = $import->handle($deployment);
        } catch (ImportRefused $refused) {
            $this->error('Not imported: '.$refused->getMessage());

            return self::FAILURE;
        }

        $this->line("Imported {$result['imported']} brand(s), skipped {$result['skipped']} that already exist.");

        foreach ($result['clashes'] as $slug) {
            $this->warn("Clash: {$slug} already exists in Central with different values. Central's values were kept.");
        }

        foreach ($result['warnings'] as $warning) {
            $this->warn($warning);
        }

        return self::SUCCESS;
    }
}
