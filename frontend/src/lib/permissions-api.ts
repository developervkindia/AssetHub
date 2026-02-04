/**
 * Permissions API functions
 * Centralized API calls for roles and permissions management
 */

import { api, type ApiError } from './api';

export interface Permission {
  id: number;
  name: string;
  guard_name: string;
  created_at?: string;
  updated_at?: string;
}

export interface Role {
  id: number;
  name: string;
  guard_name: string;
  permissions?: Permission[];
  created_at?: string;
  updated_at?: string;
}

export interface UserWithRoles {
  id: number;
  name: string;
  email: string;
  roles?: Role[];
  permissions?: Permission[];
  created_at?: string;
  updated_at?: string;
}

export const permissionsApi = {
  /**
   * Get all permissions
   */
  async getPermissions(): Promise<Permission[]> {
    return api.get<Permission[]>('/permissions');
  },

  /**
   * Get all roles with their permissions
   */
  async getRoles(): Promise<Role[]> {
    return api.get<Role[]>('/permissions/roles');
  },

  /**
   * Get all users with their roles and permissions
   */
  async getUsers(): Promise<UserWithRoles[]> {
    return api.get<UserWithRoles[]>('/permissions/users');
  },

  /**
   * Assign role to user
   */
  async assignRoleToUser(userId: number, roleName: string): Promise<UserWithRoles> {
    return api.post<UserWithRoles>(`/permissions/users/${userId}/assign-role`, { role: roleName });
  },

  /**
   * Remove role from user
   */
  async removeRoleFromUser(userId: number, roleName: string): Promise<UserWithRoles> {
    return api.post<UserWithRoles>(`/permissions/users/${userId}/remove-role`, { role: roleName });
  },

  /**
   * Assign permission to role
   */
  async assignPermissionToRole(roleId: number, permissionName: string): Promise<Role> {
    return api.post<Role>(`/permissions/roles/${roleId}/assign-permission`, { permission: permissionName });
  },

  /**
   * Remove permission from role
   */
  async removePermissionFromRole(roleId: number, permissionName: string): Promise<Role> {
    return api.post<Role>(`/permissions/roles/${roleId}/remove-permission`, { permission: permissionName });
  },
};

export function isApiError(error: unknown): error is ApiError {
  return (
    typeof error === 'object' &&
    error !== null &&
    'message' in error &&
    typeof (error as ApiError).message === 'string'
  );
}

