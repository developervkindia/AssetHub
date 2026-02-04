/**
 * Permissions Management Page
 * Admin-only page for managing roles and permissions
 */

import { useState, useEffect } from 'react';
import { AppLayout } from '../components/layouts/AppLayout';
import { permissionsApi, isApiError, type Permission, type Role, type UserWithRoles } from '../lib/permissions-api';
import { useAuth } from '../contexts/AuthContext';
import { hasPermission } from '../lib/permissions';

type TabType = 'roles' | 'users';

export function Permissions() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<TabType>('roles');
  const [roles, setRoles] = useState<Role[]>([]);
  const [permissions, setPermissions] = useState<Permission[]>([]);
  const [users, setUsers] = useState<UserWithRoles[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedRole, setSelectedRole] = useState<Role | null>(null);
  const [selectedUser, setSelectedUser] = useState<UserWithRoles | null>(null);
  const [isRoleModalOpen, setIsRoleModalOpen] = useState(false);
  const [isUserModalOpen, setIsUserModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Check if user has permission to manage permissions
  const canManage = hasPermission(user, 'manage permissions') || hasPermission(user, 'manage roles');

  useEffect(() => {
    if (!canManage) {
      setError('You do not have permission to access this page.');
      return;
    }
    loadData();
  }, [canManage]);

  const loadData = async () => {
    try {
      setLoading(true);
      setError(null);
      const [rolesData, permissionsData, usersData] = await Promise.all([
        permissionsApi.getRoles(),
        permissionsApi.getPermissions(),
        permissionsApi.getUsers(),
      ]);
      setRoles(rolesData);
      setPermissions(permissionsData);
      setUsers(usersData);
    } catch (err) {
      if (isApiError(err)) {
        setError(err.message || 'Failed to load permissions data');
      } else {
        setError('Failed to load permissions data');
      }
      console.error('Permissions error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleAssignPermissionToRole = async (roleId: number, permissionName: string) => {
    try {
      setIsSubmitting(true);
      const updatedRole = await permissionsApi.assignPermissionToRole(roleId, permissionName);
      setRoles(roles.map(r => r.id === roleId ? updatedRole : r));
      if (selectedRole?.id === roleId) {
        setSelectedRole(updatedRole);
      }
    } catch (err) {
      if (isApiError(err)) {
        alert(err.message || 'Failed to assign permission');
      } else {
        alert('Failed to assign permission');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleRemovePermissionFromRole = async (roleId: number, permissionName: string) => {
    try {
      setIsSubmitting(true);
      const updatedRole = await permissionsApi.removePermissionFromRole(roleId, permissionName);
      setRoles(roles.map(r => r.id === roleId ? updatedRole : r));
      if (selectedRole?.id === roleId) {
        setSelectedRole(updatedRole);
      }
    } catch (err) {
      if (isApiError(err)) {
        alert(err.message || 'Failed to remove permission');
      } else {
        alert('Failed to remove permission');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleAssignRoleToUser = async (userId: number, roleName: string) => {
    try {
      setIsSubmitting(true);
      const updatedUser = await permissionsApi.assignRoleToUser(userId, roleName);
      setUsers(users.map(u => u.id === userId ? updatedUser : u));
      if (selectedUser?.id === userId) {
        setSelectedUser(updatedUser);
      }
    } catch (err) {
      if (isApiError(err)) {
        alert(err.message || 'Failed to assign role');
      } else {
        alert('Failed to assign role');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleRemoveRoleFromUser = async (userId: number, roleName: string) => {
    try {
      setIsSubmitting(true);
      const updatedUser = await permissionsApi.removeRoleFromUser(userId, roleName);
      setUsers(users.map(u => u.id === userId ? updatedUser : u));
      if (selectedUser?.id === userId) {
        setSelectedUser(updatedUser);
      }
    } catch (err) {
      if (isApiError(err)) {
        alert(err.message || 'Failed to remove role');
      } else {
        alert('Failed to remove role');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!canManage) {
    return (
      <AppLayout title="Permissions" breadcrumbs={[{ label: 'Permissions' }]}>
        <div className="bg-red-50 border-2 border-red-300 rounded-xl p-6">
          <p className="text-red-900 font-semibold">You do not have permission to access this page.</p>
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout
      title="Roles & Permissions"
      breadcrumbs={[{ label: 'Permissions' }]}
    >
      <div className="space-y-6">
        {/* Error State */}
        {error && (
          <div className="bg-red-50 border-2 border-red-300 rounded-xl p-4 shadow-sm">
            <p className="text-red-900 text-sm font-semibold">{error}</p>
          </div>
        )}

        {/* Tabs */}
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8">
            <button
              onClick={() => setActiveTab('roles')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'roles'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Roles & Permissions
            </button>
            <button
              onClick={() => setActiveTab('users')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'users'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              User Roles
            </button>
          </nav>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-white rounded-xl p-6 shadow-lg border border-gray-200 animate-pulse">
                <div className="h-6 bg-gray-200 rounded w-1/4 mb-4"></div>
                <div className="h-4 bg-gray-200 rounded w-full mb-2"></div>
                <div className="h-4 bg-gray-200 rounded w-3/4"></div>
              </div>
            ))}
          </div>
        )}

        {/* Roles Tab */}
        {!loading && activeTab === 'roles' && (
          <div className="space-y-4">
            {roles.map((role) => {
              const rolePermissions = role.permissions || [];
              const availablePermissions = permissions.filter(
                p => !rolePermissions.some(rp => rp.id === p.id)
              );

              return (
                <div key={role.id} className="bg-white rounded-xl p-6 shadow-lg border-2 border-gray-200">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-bold text-gray-900 capitalize">{role.name}</h3>
                    <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-semibold">
                      {rolePermissions.length} permission{rolePermissions.length !== 1 ? 's' : ''}
                    </span>
                  </div>

                  {/* Current Permissions */}
                  {rolePermissions.length > 0 && (
                    <div className="mb-4">
                      <h4 className="text-sm font-semibold text-gray-700 mb-2">Current Permissions:</h4>
                      <div className="flex flex-wrap gap-2">
                        {rolePermissions.map((permission) => (
                          <span
                            key={permission.id}
                            className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800"
                          >
                            {permission.name}
                            <button
                              onClick={() => handleRemovePermissionFromRole(role.id, permission.name)}
                              disabled={isSubmitting}
                              className="ml-2 text-green-600 hover:text-green-800 disabled:opacity-50"
                              title="Remove permission"
                            >
                              ×
                            </button>
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Add Permission */}
                  {availablePermissions.length > 0 && (
                    <div>
                      <h4 className="text-sm font-semibold text-gray-700 mb-2">Add Permission:</h4>
                      <div className="flex flex-wrap gap-2">
                        {availablePermissions.map((permission) => (
                          <button
                            key={permission.id}
                            onClick={() => handleAssignPermissionToRole(role.id, permission.name)}
                            disabled={isSubmitting}
                            className="px-3 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-700 hover:bg-gray-200 disabled:opacity-50"
                          >
                            + {permission.name}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* Users Tab */}
        {!loading && activeTab === 'users' && (
          <div className="space-y-4">
            {users.map((userItem) => {
              const userRoles = userItem.roles || [];
              const availableRoles = roles.filter(
                r => !userRoles.some(ur => ur.id === r.id)
              );

              return (
                <div key={userItem.id} className="bg-white rounded-xl p-6 shadow-lg border-2 border-gray-200">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="text-lg font-bold text-gray-900">{userItem.name}</h3>
                      <p className="text-sm text-gray-600">{userItem.email}</p>
                    </div>
                    <span className="px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-xs font-semibold">
                      {userRoles.length} role{userRoles.length !== 1 ? 's' : ''}
                    </span>
                  </div>

                  {/* Current Roles */}
                  {userRoles.length > 0 && (
                    <div className="mb-4">
                      <h4 className="text-sm font-semibold text-gray-700 mb-2">Current Roles:</h4>
                      <div className="flex flex-wrap gap-2">
                        {userRoles.map((role) => (
                          <span
                            key={role.id}
                            className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800 capitalize"
                          >
                            {role.name}
                            <button
                              onClick={() => handleRemoveRoleFromUser(userItem.id, role.name)}
                              disabled={isSubmitting}
                              className="ml-2 text-blue-600 hover:text-blue-800 disabled:opacity-50"
                              title="Remove role"
                            >
                              ×
                            </button>
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Add Role */}
                  {availableRoles.length > 0 && (
                    <div>
                      <h4 className="text-sm font-semibold text-gray-700 mb-2">Add Role:</h4>
                      <div className="flex flex-wrap gap-2">
                        {availableRoles.map((role) => (
                          <button
                            key={role.id}
                            onClick={() => handleAssignRoleToUser(userItem.id, role.name)}
                            disabled={isSubmitting}
                            className="px-3 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-700 hover:bg-gray-200 disabled:opacity-50 capitalize"
                          >
                            + {role.name}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </AppLayout>
  );
}

