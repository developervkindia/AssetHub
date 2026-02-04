<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Asset;
use App\Models\Employee;
use App\Models\Assignment;
use Illuminate\Http\JsonResponse;

class DashboardController extends Controller
{
    /**
     * Get dashboard statistics and recent activity.
     */
    public function index(): JsonResponse
    {
        $this->authorize('view dashboard');
        
        // Asset counts by status
        $totalAssets = Asset::count();
        $availableAssets = Asset::where('status', 'available')->count();
        $assignedAssets = Asset::where('status', 'assigned')->count();
        $maintenanceAssets = Asset::where('status', 'maintenance')->count();

        // Employee count
        $totalEmployees = Employee::count();

        // Active assignments count
        $activeAssignments = Assignment::whereNull('returned_at')->count();

        // Recent assignments (last 5, ordered by assigned_at desc)
        $recentAssignments = Assignment::with(['asset.category', 'employee'])
            ->orderBy('assigned_at', 'desc')
            ->limit(5)
            ->get();

        return response()->json([
            'total_assets' => $totalAssets,
            'available_assets' => $availableAssets,
            'assigned_assets' => $assignedAssets,
            'maintenance_assets' => $maintenanceAssets,
            'total_employees' => $totalEmployees,
            'active_assignments' => $activeAssignments,
            'recent_assignments' => $recentAssignments,
        ]);
    }
}
