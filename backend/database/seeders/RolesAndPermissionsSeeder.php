<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Spatie\Permission\Models\Role;
use Spatie\Permission\Models\Permission;

class RolesAndPermissionsSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Reset cached roles and permissions
        app()[\Spatie\Permission\PermissionRegistrar::class]->forgetCachedPermissions();

        // Create permissions
        $permissions = [
            // Dashboard
            'view dashboard',
            
            // Categories
            'view categories',
            'create categories',
            'edit categories',
            'delete categories',
            
            // Employees
            'view employees',
            'create employees',
            'edit employees',
            'delete employees',
            
            // Assets
            'view assets',
            'create assets',
            'edit assets',
            'delete assets',
            
            // Assignments
            'view assignments',
            'create assignments',
            'return assignments',
            
            // Permissions Management (Admin only)
            'manage permissions',
            'manage roles',
        ];

        foreach ($permissions as $permission) {
            Permission::create(['name' => $permission, 'guard_name' => 'web']);
        }

        // Create roles
        $adminRole = Role::create(['name' => 'admin', 'guard_name' => 'web']);
        $itStaffRole = Role::create(['name' => 'it_staff', 'guard_name' => 'web']);
        $employeeRole = Role::create(['name' => 'employee', 'guard_name' => 'web']);

        // Assign permissions to admin (all permissions)
        $adminRole->givePermissionTo(Permission::all());

        // Assign permissions to IT Staff
        $itStaffRole->givePermissionTo([
            'view dashboard',
            'view categories',
            'create categories',
            'edit categories',
            'view employees',
            'view assets',
            'create assets',
            'edit assets',
            'view assignments',
            'create assignments',
            'return assignments',
        ]);

        // Assign permissions to Employee (view only)
        $employeeRole->givePermissionTo([
            'view dashboard',
            'view employees',
            'view assets',
            'view assignments',
        ]);

        $this->command->info('✅ Roles and permissions created successfully!');
    }
}
