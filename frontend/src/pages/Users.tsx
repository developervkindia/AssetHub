/**
 * Users Management Page
 * Admin-only page for managing system users and their roles
 */

import { useState, useEffect, type FormEvent } from 'react';
import { AppLayout } from '../components/layouts/AppLayout';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Alert } from '../components/ui/Alert';
import { Modal } from '../components/ui/Modal';
import { DataTable } from '../components/ui/DataTable';
import { Badge } from '../components/ui/Badge';
import { usersApi, type CreateUserData, type UpdateUserData, isApiError, type UserWithRoles } from '../lib/users';
import { permissionsApi, type Role } from '../lib/permissions-api';
import { useAuth } from '../contexts/AuthContext';
import { hasPermission } from '../lib/permissions';

export function Users() {
  const { user: currentUser } = useAuth();
  const [users, setUsers] = useState<UserWithRoles[]>([]);
  const [roles, setRoles] = useState<Role[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<UserWithRoles | null>(null);
  
  const canManage = hasPermission(currentUser, 'manage permissions');
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    password_confirmation: '',
    role: '',
  });
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [deleteLoading, setDeleteLoading] = useState(false);

  useEffect(() => {
    if (canManage) {
      loadData();
    }
  }, [canManage]);

  const loadData = async () => {
    try {
      setLoading(true);
      setError(null);
      const [usersData, rolesData] = await Promise.all([
        usersApi.getAll(),
        permissionsApi.getRoles(),
      ]);
      setUsers(usersData);
      setRoles(rolesData);
    } catch (err) {
      if (isApiError(err)) {
        setError(err.message || 'Failed to load users');
      } else {
        setError('An unexpected error occurred');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = () => {
    setFormData({
      name: '',
      email: '',
      password: '',
      password_confirmation: '',
      role: '',
    });
    setFormErrors({});
    setSelectedUser(null);
    setIsCreateModalOpen(true);
  };

  const handleEdit = (user: UserWithRoles) => {
    const userRole = user.roles?.[0]?.name || '';
    setFormData({
      name: user.name,
      email: user.email,
      password: '',
      password_confirmation: '',
      role: userRole,
    });
    setFormErrors({});
    setSelectedUser(user);
    setIsEditModalOpen(true);
  };

  const handleDelete = (user: UserWithRoles) => {
    setSelectedUser(user);
    setIsDeleteModalOpen(true);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFormErrors({});
    setIsSubmitting(true);

    try {
      if (selectedUser) {
        // Update
        const updateData: UpdateUserData = {
          name: formData.name,
          email: formData.email,
          role: formData.role || undefined,
        };
        
        // Only include password if provided
        if (formData.password) {
          updateData.password = formData.password;
          updateData.password_confirmation = formData.password_confirmation;
        }

        await usersApi.update(selectedUser.id, updateData);
      } else {
        // Create
        const createData: CreateUserData = {
          name: formData.name,
          email: formData.email,
          password: formData.password,
          password_confirmation: formData.password_confirmation,
          role: formData.role || undefined,
        };
        await usersApi.create(createData);
      }

      await loadData();
      setIsCreateModalOpen(false);
      setIsEditModalOpen(false);
      setSelectedUser(null);
    } catch (err) {
      if (isApiError(err)) {
        if (err.errors) {
          setFormErrors(err.errors);
        } else {
          setError(err.message || 'Failed to save user');
        }
      } else {
        setError('An unexpected error occurred');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteConfirm = async () => {
    if (!selectedUser) return;

    try {
      setDeleteLoading(true);
      await usersApi.delete(selectedUser.id);
      await loadData();
      setIsDeleteModalOpen(false);
      setSelectedUser(null);
    } catch (err) {
      if (isApiError(err)) {
        setError(err.message || 'Failed to delete user');
      } else {
        setError('An unexpected error occurred');
      }
    } finally {
      setDeleteLoading(false);
    }
  };

  const columns = [
    {
      header: 'Name',
      accessor: 'name',
    },
    {
      header: 'Email',
      accessor: 'email',
    },
    {
      header: 'Roles',
      accessor: (row: UserWithRoles) => {
        const userRoles = row.roles || [];
        if (userRoles.length === 0) {
          return <span className="text-gray-500 text-sm">No roles</span>;
        }
        return (
          <div className="flex flex-wrap gap-1">
            {userRoles.map((role) => (
              <Badge key={role.id} variant="blue" className="capitalize">
                {role.name}
              </Badge>
            ))}
          </div>
        );
      },
    },
    {
      header: 'Actions',
      accessor: (row: UserWithRoles) => (
        <div className="flex gap-2">
          <button
            onClick={() => handleEdit(row)}
            className="text-blue-600 hover:text-blue-800 font-medium text-sm"
          >
            Edit
          </button>
          {row.id !== currentUser?.id && (
            <button
              onClick={() => handleDelete(row)}
              className="text-red-600 hover:text-red-800 font-medium text-sm"
            >
              Delete
            </button>
          )}
        </div>
      ),
    },
  ];

  if (!canManage) {
    return (
      <AppLayout title="Users" breadcrumbs={[{ label: 'Users' }]}>
        <div className="bg-red-50 border-2 border-red-300 rounded-xl p-6">
          <p className="text-red-900 font-semibold">You do not have permission to access this page.</p>
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout
      title="Users"
      breadcrumbs={[{ label: 'Users' }]}
      actions={
        canManage && (
          <Button onClick={handleCreate} variant="primary">
            Add User
          </Button>
        )
      }
    >
      <div className="space-y-6">
        {error && (
          <Alert type="error" message={error} onClose={() => setError(null)} />
        )}

        <DataTable
          data={users}
          columns={columns}
          loading={loading}
          emptyMessage="No users found"
        />

        {/* Create Modal */}
        <Modal
          isOpen={isCreateModalOpen}
          onClose={() => setIsCreateModalOpen(false)}
          title="Add User"
        >
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              error={formErrors.name}
              required
              disabled={isSubmitting}
            />

            <Input
              type="email"
              label="Email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              error={formErrors.email}
              required
              disabled={isSubmitting}
            />

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Role
              </label>
              <select
                value={formData.role}
                onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                disabled={isSubmitting}
              >
                <option value="">Select a role</option>
                {roles.map((role) => (
                  <option key={role.id} value={role.name}>
                    {role.name.charAt(0).toUpperCase() + role.name.slice(1).replace('_', ' ')}
                  </option>
                ))}
              </select>
              {formErrors.role && (
                <p className="mt-1 text-sm text-red-600">{formErrors.role}</p>
              )}
            </div>

            <Input
              type="password"
              label="Password"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              error={formErrors.password}
              required
              disabled={isSubmitting}
            />

            <Input
              type="password"
              label="Confirm Password"
              value={formData.password_confirmation}
              onChange={(e) => setFormData({ ...formData, password_confirmation: e.target.value })}
              error={formErrors.password_confirmation}
              required
              disabled={isSubmitting}
            />

            <div className="flex justify-end gap-3 pt-4">
              <Button
                type="button"
                variant="secondary"
                onClick={() => setIsCreateModalOpen(false)}
                disabled={isSubmitting}
              >
                Cancel
              </Button>
              <Button type="submit" variant="primary" disabled={isSubmitting}>
                {isSubmitting ? 'Creating...' : 'Create User'}
              </Button>
            </div>
          </form>
        </Modal>

        {/* Edit Modal */}
        <Modal
          isOpen={isEditModalOpen}
          onClose={() => setIsEditModalOpen(false)}
          title="Edit User"
        >
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              error={formErrors.name}
              required
              disabled={isSubmitting}
            />

            <Input
              type="email"
              label="Email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              error={formErrors.email}
              required
              disabled={isSubmitting}
            />

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Role
              </label>
              <select
                value={formData.role}
                onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                disabled={isSubmitting}
              >
                <option value="">No role</option>
                {roles.map((role) => (
                  <option key={role.id} value={role.name}>
                    {role.name.charAt(0).toUpperCase() + role.name.slice(1).replace('_', ' ')}
                  </option>
                ))}
              </select>
              {formErrors.role && (
                <p className="mt-1 text-sm text-red-600">{formErrors.role}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                New Password (leave blank to keep current)
              </label>
              <Input
                type="password"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                error={formErrors.password}
                disabled={isSubmitting}
                placeholder="Leave blank to keep current password"
              />
            </div>

            {formData.password && (
              <Input
                type="password"
                label="Confirm New Password"
                value={formData.password_confirmation}
                onChange={(e) => setFormData({ ...formData, password_confirmation: e.target.value })}
                error={formErrors.password_confirmation}
                disabled={isSubmitting}
              />
            )}

            <div className="flex justify-end gap-3 pt-4">
              <Button
                type="button"
                variant="secondary"
                onClick={() => setIsEditModalOpen(false)}
                disabled={isSubmitting}
              >
                Cancel
              </Button>
              <Button type="submit" variant="primary" disabled={isSubmitting}>
                {isSubmitting ? 'Updating...' : 'Update User'}
              </Button>
            </div>
          </form>
        </Modal>

        {/* Delete Modal */}
        <Modal
          isOpen={isDeleteModalOpen}
          onClose={() => setIsDeleteModalOpen(false)}
          title="Delete User"
        >
          <div className="space-y-4">
            <p className="text-gray-700">
              Are you sure you want to delete <strong>{selectedUser?.name}</strong> ({selectedUser?.email})?
              This action cannot be undone.
            </p>
            <div className="flex justify-end gap-3 pt-4">
              <Button
                type="button"
                variant="secondary"
                onClick={() => setIsDeleteModalOpen(false)}
                disabled={deleteLoading}
              >
                Cancel
              </Button>
              <Button
                type="button"
                variant="danger"
                onClick={handleDeleteConfirm}
                disabled={deleteLoading}
              >
                {deleteLoading ? 'Deleting...' : 'Delete'}
              </Button>
            </div>
          </div>
        </Modal>
      </div>
    </AppLayout>
  );
}

