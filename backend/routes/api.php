<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

// Authentication routes
require __DIR__.'/auth.php';

// Authenticated user route
Route::middleware(['auth:sanctum'])->get('/user', function (Request $request) {
    $user = $request->user();
    if ($user) {
        $user->load(['roles.permissions', 'permissions']);
    }
    return $user;
});

// Dashboard - All authenticated users can view
Route::middleware(['auth:sanctum'])->get('/dashboard', [\App\Http\Controllers\Api\DashboardController::class, 'index']);

// Asset Categories - Permission-based access
Route::middleware(['auth:sanctum'])->apiResource('categories', \App\Http\Controllers\Api\AssetCategoryController::class);

// Employees - Permission-based access (view allowed for all, create/edit/delete requires permission)
Route::middleware(['auth:sanctum'])->get('/employees', [\App\Http\Controllers\Api\EmployeeController::class, 'index']);
Route::middleware(['auth:sanctum'])->get('/employees/{employee}', [\App\Http\Controllers\Api\EmployeeController::class, 'show']);
Route::middleware(['auth:sanctum'])->post('/employees', [\App\Http\Controllers\Api\EmployeeController::class, 'store']);
Route::middleware(['auth:sanctum'])->put('/employees/{employee}', [\App\Http\Controllers\Api\EmployeeController::class, 'update']);
Route::middleware(['auth:sanctum'])->delete('/employees/{employee}', [\App\Http\Controllers\Api\EmployeeController::class, 'destroy']);

// Assets - Permission-based access
Route::middleware(['auth:sanctum'])->apiResource('assets', \App\Http\Controllers\Api\AssetController::class);

// Assignments - Permission-based access
Route::middleware(['auth:sanctum'])->prefix('assignments')->group(function () {
    Route::get('/', [\App\Http\Controllers\Api\AssignmentController::class, 'index']);
    Route::post('/assign', [\App\Http\Controllers\Api\AssignmentController::class, 'assign']);
    Route::post('/return', [\App\Http\Controllers\Api\AssignmentController::class, 'return']);
});

// Users Management (Admin only)
Route::middleware(['auth:sanctum'])->apiResource('users', \App\Http\Controllers\Api\UserController::class);

// Permissions Management (Admin only)
Route::middleware(['auth:sanctum'])->prefix('permissions')->group(function () {
    Route::get('/', [\App\Http\Controllers\Api\PermissionController::class, 'permissions']);
    Route::get('/roles', [\App\Http\Controllers\Api\PermissionController::class, 'roles']);
    Route::get('/users', [\App\Http\Controllers\Api\PermissionController::class, 'users']);
    Route::post('/users/{user}/assign-role', [\App\Http\Controllers\Api\PermissionController::class, 'assignRole']);
    Route::post('/users/{user}/remove-role', [\App\Http\Controllers\Api\PermissionController::class, 'removeRole']);
    Route::post('/roles/{role}/assign-permission', [\App\Http\Controllers\Api\PermissionController::class, 'assignPermissionToRole']);
    Route::post('/roles/{role}/remove-permission', [\App\Http\Controllers\Api\PermissionController::class, 'removePermissionFromRole']);
});

// API routes will be added here
// All routes are prefixed with /api automatically
