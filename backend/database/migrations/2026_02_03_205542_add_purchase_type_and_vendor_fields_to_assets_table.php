<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('assets', function (Blueprint $table) {
            $table->enum('purchase_type', ['purchase', 'rent'])->default('purchase')->after('category_id');
            $table->string('vendor_name')->nullable()->after('notes');
            $table->string('vendor_contact')->nullable()->after('vendor_name');
            $table->text('vendor_address')->nullable()->after('vendor_contact');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('assets', function (Blueprint $table) {
            $table->dropColumn(['purchase_type', 'vendor_name', 'vendor_contact', 'vendor_address']);
        });
    }
};
