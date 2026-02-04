<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\Models\Role;
use App\Models\User;

class PermissionController extends Controller
{
    /**
     * Get all permissions (admin only)
     */
    public function permissions(): JsonResponse
    {
        $this->authorize('manage permissions');

        $permissions = Permission::orderBy('name')->get();

        return response()->json($permissions);
    }

    /**
     * Get all roles (admin only)
     */
    public function roles(): JsonResponse
    {
        $this->authorize('manage roles');

        $roles = Role::with('permissions')->orderBy('name')->get();

        return response()->json($roles);
    }

    /**
     * Get all users with their roles and permissions (admin only)
     */
    public function users(): JsonResponse
    {
        $this->authorize('manage permissions');

        $users = User::with(['roles.permissions', 'permissions'])->get();

        return response()->json($users);
    }

    /**
     * Assign role to user (admin only)
     */
    public function assignRole(Request $request, User $user): JsonResponse
    {
        $this->authorize('manage roles');

        $request->validate([
            'role' => ['required', 'string', 'exists:roles,name'],
        ]);

        $user->assignRole($request->role);

        $user->load(['roles', 'permissions']);

        return response()->json($user);
    }

    /**
     * Remove role from user (admin only)
     */
    public function removeRole(Request $request, User $user): JsonResponse
    {
        $this->authorize('manage roles');

        $request->validate([
            'role' => ['required', 'string', 'exists:roles,name'],
        ]);

        $user->removeRole($request->role);

        $user->load(['roles', 'permissions']);

        return response()->json($user);
    }

    /**
     * Assign permission to role (admin only)
     */
    public function assignPermissionToRole(Request $request, Role $role): JsonResponse
    {
        $this->authorize('manage permissions');

        $request->validate([
            'permission' => ['required', 'string', 'exists:permissions,name'],
        ]);

        $role->givePermissionTo($request->permission);

        $role->load('permissions');

        return response()->json($role);
    }

    /**
     * Remove permission from role (admin only)
     */
    public function removePermissionFromRole(Request $request, Role $role): JsonResponse
    {
        $this->authorize('manage permissions');

        $request->validate([
            'permission' => ['required', 'string', 'exists:permissions,name'],
        ]);

        $role->revokePermissionTo($request->permission);

        $role->load('permissions');

        return response()->json($role);
    }
}
