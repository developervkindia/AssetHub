<?php

namespace Database\Seeders;

use App\Models\Asset;
use App\Models\AssetCategory;
use App\Models\Assignment;
use App\Models\Employee;
use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;
use Spatie\Permission\Models\Role;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        $this->command->info('🌱 Starting comprehensive database seeding...');

        // Seed Roles and Permissions first
        $this->command->info('Creating roles and permissions...');
        $this->call(RolesAndPermissionsSeeder::class);

        // Seed Users
        $this->command->info('Creating users...');
        $this->seedUsers();

        // Seed Asset Categories
        $this->command->info('Creating asset categories...');
        $categories = $this->seedAssetCategories();

        // Seed Employees
        $this->command->info('Creating employees...');
        $employees = $this->seedEmployees();

        // Seed Assets
        $this->command->info('Creating assets...');
        $assets = $this->seedAssets($categories);

        // Seed Assignments
        $this->command->info('Creating assignments...');
        $this->seedAssignments($assets, $employees);

        $this->command->info('✅ Database seeding completed successfully!');
    }

    /**
     * Seed users with various roles
     */
    private function seedUsers(): void
    {
        $adminRole = Role::findByName('admin', 'web');
        $itStaffRole = Role::findByName('it_staff', 'web');
        $employeeRole = Role::findByName('employee', 'web');

        // Create admin users
        $adminUser = User::create([
            'name' => 'Admin User',
            'email' => 'admin@assethub.com',
            'password' => Hash::make('password'),
            'email_verified_at' => now(),
        ]);
        $adminUser->assignRole($adminRole);

        $itManager = User::create([
            'name' => 'IT Manager',
            'email' => 'it.manager@assethub.com',
            'password' => Hash::make('password'),
            'email_verified_at' => now(),
        ]);
        $itManager->assignRole($adminRole);

        // Create IT Staff users
        for ($i = 1; $i <= 5; $i++) {
            $user = User::create([
                'name' => fake()->name(),
                'email' => "it.staff{$i}@assethub.com",
                'password' => Hash::make('password'),
                'email_verified_at' => now(),
            ]);
            $user->assignRole($itStaffRole);
        }

        // Create additional random users (mix of roles)
        for ($i = 0; $i < 10; $i++) {
            $user = User::factory()->create();
            $role = fake()->randomElement([$itStaffRole, $employeeRole]);
            $user->assignRole($role);
        }
    }

    /**
     * Seed asset categories
     */
    private function seedAssetCategories(): array
    {
        $categories = [
            ['name' => 'Laptops', 'description' => 'Portable computers for office and field work'],
            ['name' => 'Desktops', 'description' => 'Desktop computers for office use'],
            ['name' => 'Monitors', 'description' => 'Computer displays and screens'],
            ['name' => 'Keyboards', 'description' => 'Computer input devices'],
            ['name' => 'Mice', 'description' => 'Pointing devices'],
            ['name' => 'Mobile Phones', 'description' => 'Smartphones for communication'],
            ['name' => 'Tablets', 'description' => 'Portable tablet devices'],
            ['name' => 'Printers', 'description' => 'Office printers and scanners'],
            ['name' => 'Projectors', 'description' => 'Presentation projectors'],
            ['name' => 'Servers', 'description' => 'Server hardware and equipment'],
            ['name' => 'Network Equipment', 'description' => 'Routers, switches, and networking gear'],
            ['name' => 'Headphones', 'description' => 'Audio headsets and headphones'],
            ['name' => 'Webcams', 'description' => 'Video conferencing cameras'],
            ['name' => 'Docking Stations', 'description' => 'Laptop docking stations'],
            ['name' => 'External Hard Drives', 'description' => 'Portable storage devices'],
            ['name' => 'USB Drives', 'description' => 'Flash drives and USB storage'],
            ['name' => 'Cables & Adapters', 'description' => 'Various cables and adapters'],
            ['name' => 'Chargers', 'description' => 'Power adapters and chargers'],
            ['name' => 'Desk Chairs', 'description' => 'Office furniture - chairs'],
            ['name' => 'Desks', 'description' => 'Office furniture - desks'],
        ];

        $createdCategories = [];
        foreach ($categories as $category) {
            $createdCategories[] = AssetCategory::create($category);
        }

        return $createdCategories;
    }

    /**
     * Seed employees
     */
    private function seedEmployees(): array
    {
        $departments = [
            'Engineering', 'Sales', 'Marketing', 'HR', 'Finance',
            'Operations', 'IT', 'Customer Support', 'Product', 'Legal'
        ];

        $designations = [
            'Manager', 'Senior Developer', 'Developer', 'Junior Developer',
            'Team Lead', 'Director', 'VP', 'Analyst', 'Specialist',
            'Coordinator', 'Executive', 'Associate', 'Consultant'
        ];

        $employees = [];

        // Create 100 employees (80% active, 20% inactive)
        for ($i = 0; $i < 100; $i++) {
            $status = fake()->boolean(80) ? 'active' : 'inactive';
            
            $employees[] = Employee::create([
                'name' => fake()->name(),
                'email' => fake()->unique()->safeEmail(),
                'department' => fake()->randomElement($departments),
                'designation' => fake()->randomElement($designations),
                'status' => $status,
            ]);
        }

        return $employees;
    }

    /**
     * Seed assets
     */
    private function seedAssets(array $categories): array
    {
        $conditions = ['new', 'good', 'repair', 'damaged'];
        $statuses = ['available', 'assigned', 'maintenance'];
        $purchaseTypes = ['purchase', 'rent'];

        $assetNames = [
            'Dell Latitude 5520', 'HP EliteBook 840', 'MacBook Pro 16"', 'Lenovo ThinkPad X1',
            'ASUS ZenBook', 'Surface Laptop 4', 'Dell OptiPlex 7090', 'HP ProDesk 600',
            'Dell UltraSharp 27"', 'LG 4K Monitor', 'Samsung 32" Curved', 'HP EliteDisplay',
            'Logitech MX Master', 'Apple Magic Mouse', 'Mechanical Keyboard', 'Wireless Keyboard',
            'iPhone 15 Pro', 'Samsung Galaxy S24', 'iPad Pro', 'Surface Pro',
            'HP LaserJet Pro', 'Canon PIXMA', 'Epson EcoTank', 'Brother MFC',
            'Epson Projector', 'BenQ Projector', 'Dell Server R740', 'HP ProLiant',
            'Cisco Switch', 'Netgear Router', 'AirPods Pro', 'Sony WH-1000XM4',
            'Logitech C920', 'Razer Webcam', 'Dell Docking Station', 'HP Thunderbolt Dock'
        ];

        $vendors = [
            'TechCorp Solutions', 'Global IT Supplies', 'Office Depot', 'Best Buy Business',
            'CDW', 'Newegg Business', 'Amazon Business', 'B&H Photo', 'Insight', 'SHI'
        ];

        $assets = [];
        $serialCounter = 1000;

        // Create 300 assets
        for ($i = 0; $i < 300; $i++) {
            $category = fake()->randomElement($categories);
            $condition = fake()->randomElement($conditions);
            $status = fake()->randomElement($statuses);
            $purchaseType = fake()->randomElement($purchaseTypes);
            
            // Weight status distribution: 50% available, 40% assigned, 10% maintenance
            $statusWeights = ['available' => 50, 'assigned' => 40, 'maintenance' => 10];
            $status = $this->weightedRandom($statusWeights);

            $purchaseDate = fake()->dateTimeBetween('-3 years', 'now');
            $price = fake()->randomFloat(2, 50, 5000);

            $assets[] = Asset::create([
                'asset_name' => fake()->randomElement($assetNames) . ' ' . fake()->numberBetween(1, 9),
                'serial_number' => 'SN-' . strtoupper(Str::random(3)) . '-' . $serialCounter++,
                'category_id' => $category->id,
                'purchase_type' => $purchaseType,
                'purchase_date' => $purchaseDate,
                'price' => $price,
                'condition' => $condition,
                'status' => $status,
                'notes' => fake()->boolean(30) ? fake()->sentence() : null,
                'vendor_name' => fake()->boolean(70) ? fake()->randomElement($vendors) : null,
                'vendor_contact' => fake()->boolean(50) ? fake()->phoneNumber() : null,
                'vendor_address' => fake()->boolean(40) ? fake()->address() : null,
            ]);
        }

        return $assets;
    }

    /**
     * Seed assignments
     */
    private function seedAssignments(array $assets, array $employees): void
    {
        // Filter only active employees
        $activeEmployees = array_filter($employees, fn($emp) => $emp->status === 'active');
        $activeEmployees = array_values($activeEmployees); // Re-index array

        if (empty($activeEmployees)) {
            $this->command->warn('No active employees found. Skipping assignments.');
            return;
        }

        // Get assets that are available or assigned
        $assignableAssets = array_filter($assets, fn($asset) => 
            in_array($asset->status, ['available', 'assigned'])
        );
        $assignableAssets = array_values($assignableAssets);

        if (empty($assignableAssets)) {
            $this->command->warn('No assignable assets found. Skipping assignments.');
            return;
        }

        $assignmentCount = 0;
        $usedAssets = [];

        // Create active assignments (for assets with status 'assigned')
        foreach ($assets as $asset) {
            if ($asset->status === 'assigned' && !in_array($asset->id, $usedAssets)) {
                $employee = fake()->randomElement($activeEmployees);
                $assignedDate = fake()->dateTimeBetween('-1 year', 'now');

                Assignment::create([
                    'asset_id' => $asset->id,
                    'employee_id' => $employee->id,
                    'assigned_at' => $assignedDate,
                    'returned_at' => null, // Active assignment
                    'remarks' => fake()->boolean(40) ? fake()->sentence() : null,
                ]);

                $usedAssets[] = $asset->id;
                $assignmentCount++;
            }
        }

        // Create historical assignments (completed assignments)
        $historicalCount = min(150, count($assignableAssets) - count($usedAssets));
        $availableAssets = array_filter($assignableAssets, fn($asset) => 
            !in_array($asset->id, $usedAssets)
        );
        $availableAssets = array_values($availableAssets);

        for ($i = 0; $i < $historicalCount && !empty($availableAssets); $i++) {
            $asset = fake()->randomElement($availableAssets);
            $employee = fake()->randomElement($activeEmployees);
            
            // Remove asset from available list to avoid duplicates
            $availableAssets = array_filter($availableAssets, fn($a) => $a->id !== $asset->id);
            $availableAssets = array_values($availableAssets);

            $assignedDate = fake()->dateTimeBetween('-2 years', '-1 month');
            $returnedDate = fake()->dateTimeBetween($assignedDate, 'now');

            Assignment::create([
                'asset_id' => $asset->id,
                'employee_id' => $employee->id,
                'assigned_at' => $assignedDate,
                'returned_at' => $returnedDate, // Historical assignment
                'remarks' => fake()->boolean(40) ? fake()->sentence() : null,
            ]);

            $assignmentCount++;
        }

        $this->command->info("Created {$assignmentCount} assignments.");
    }

    /**
     * Get a random key based on weights
     */
    private function weightedRandom(array $weights): string
    {
        $total = array_sum($weights);
        $random = fake()->numberBetween(1, $total);
        $current = 0;

        foreach ($weights as $key => $weight) {
            $current += $weight;
            if ($random <= $current) {
                return $key;
            }
        }

        return array_key_first($weights);
    }
}
