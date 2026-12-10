<?php

declare(strict_types=1);

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations. Null means the deployment did not send the customer split.
     */
    public function up(): void
    {
        Schema::table('pull_windows', function (Blueprint $table) {
            $table->unsignedInteger('customers_new')->nullable()->after('paid_count');
            $table->unsignedInteger('customers_existing')->nullable()->after('customers_new');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('pull_windows', function (Blueprint $table) {
            $table->dropColumn(['customers_new', 'customers_existing']);
        });
    }
};
