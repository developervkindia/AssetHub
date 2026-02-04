/**
 * Permission utilities
 * Helper functions for checking user permissions
 */

import type { User, Permission } from './auth';

/**
 * Check if user has a specific permission
 */
export function hasPermission(user: User | null, permission: string): boolean {
  if (!user) return false;
  
  // Check direct permissions
  if (user.permissions?.some(p => p.name === permission)) {
    return true;
  }
  
  // Check permissions through roles
  // First check if role.permissions exists (nested)
  if (user.roles?.some(role => 
    role.permissions?.some(p => p.name === permission)
  )) {
    return true;
  }
  
  // Fallback: if user has roles but permissions aren't nested, 
  // we need to check by role name (this is a temporary workaround)
  // In a real scenario, the API should return roles with permissions loaded
  const roleNames = user.roles?.map(r => r.name?.toLowerCase()) || [];
  
  // Admin has all permissions (case-insensitive check)
  if (roleNames.includes('admin') || roleNames.includes('administrator')) {
    return true;
  }
  
  // IT Staff has specific permissions
  if (roleNames.includes('it_staff')) {
    const itStaffPermissions = [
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
    ];
    return itStaffPermissions.includes(permission);
  }
  
  // Employee has view-only permissions
  if (roleNames.includes('employee')) {
    const employeePermissions = [
      'view dashboard',
      'view employees',
      'view assets',
      'view assignments',
    ];
    return employeePermissions.includes(permission);
  }
  
  return false;
}

/**
 * Check if user has any of the given permissions
 */
export function hasAnyPermission(user: User | null, permissions: string[]): boolean {
  return permissions.some(permission => hasPermission(user, permission));
}

/**
 * Check if user has all of the given permissions
 */
export function hasAllPermissions(user: User | null, permissions: string[]): boolean {
  return permissions.every(permission => hasPermission(user, permission));
}

/**
 * Get all user permissions (direct + from roles)
 */
export function getAllPermissions(user: User | null): string[] {
  if (!user) return [];
  
  const permissions = new Set<string>();
  
  // Add direct permissions
  user.permissions?.forEach(p => permissions.add(p.name));
  
  // Add permissions from roles
  user.roles?.forEach(role => {
    role.permissions?.forEach(p => permissions.add(p.name));
  });
  
  return Array.from(permissions);
}

