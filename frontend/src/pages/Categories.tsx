/**
 * Categories Page
 * List and manage asset categories with dark theme
 */

import { useState, useEffect, type FormEvent } from 'react';
import { AppLayout } from '../components/layouts/AppLayout';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Alert } from '../components/ui/Alert';
import { Modal } from '../components/ui/Modal';
import { DataTable } from '../components/ui/DataTable';
import { categoriesApi, type AssetCategory, type CreateCategoryData, isApiError } from '../lib/categories';
import { useAuth } from '../contexts/AuthContext';
import { hasPermission } from '../lib/permissions';

export function Categories() {
  const { user } = useAuth();
  const [categories, setCategories] = useState<AssetCategory[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<AssetCategory | null>(null);
  
  const canDelete = hasPermission(user, 'delete categories');
  const canManage = hasPermission(user, 'create categories') || hasPermission(user, 'edit categories');
  const [formData, setFormData] = useState({ name: '', description: '' });
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    loadCategories();
  }, []);

  const loadCategories = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await categoriesApi.getAll();
      setCategories(data);
    } catch (err) {
      if (isApiError(err)) {
        setError(err.message || 'Failed to load categories');
      } else {
        setError('An unexpected error occurred');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = () => {
    setFormData({ name: '', description: '' });
    setFormErrors({});
    setSelectedCategory(null);
    setIsCreateModalOpen(true);
  };

  const handleEdit = (category: AssetCategory) => {
    setFormData({
      name: category.name,
      description: category.description || '',
    });
    setFormErrors({});
    setSelectedCategory(category);
    setIsEditModalOpen(true);
  };

  const handleView = (category: AssetCategory) => {
    setSelectedCategory(category);
    setIsViewModalOpen(true);
  };

  const handleDelete = (category: AssetCategory) => {
    setSelectedCategory(category);
    setIsDeleteModalOpen(true);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFormErrors({});
    setIsSubmitting(true);

    try {
      const data: CreateCategoryData = {
        name: formData.name.trim(),
        description: formData.description.trim() || null,
      };

      if (selectedCategory) {
        await categoriesApi.update(selectedCategory.id, data);
      } else {
        await categoriesApi.create(data);
      }

      setIsCreateModalOpen(false);
      setIsEditModalOpen(false);
      setSelectedCategory(null);
      setFormData({ name: '', description: '' });
      await loadCategories();
    } catch (err) {
      if (isApiError(err)) {
        if (err.errors) {
          const errors: Record<string, string> = {};
          Object.keys(err.errors).forEach((key) => {
            errors[key] = Array.isArray(err.errors![key])
              ? err.errors![key][0]
              : String(err.errors![key]);
          });
          setFormErrors(errors);
        } else {
          setFormErrors({ general: err.message || 'Failed to save category' });
        }
      } else {
        setFormErrors({ general: 'An unexpected error occurred' });
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteConfirm = async () => {
    if (!selectedCategory) return;

    try {
      setDeleteLoading(true);
      await categoriesApi.delete(selectedCategory.id);
      setIsDeleteModalOpen(false);
      setSelectedCategory(null);
      await loadCategories();
    } catch (err) {
      if (isApiError(err)) {
        setError(err.message || 'Failed to delete category');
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
      accessor: 'name' as keyof AssetCategory,
    },
    {
      header: 'Description',
      accessor: (row: AssetCategory) => (
        <span className="text-gray-700">
          {row.description || <span className="text-gray-600 italic font-medium">No description</span>}
        </span>
      ),
    },
    {
      header: 'Created',
      accessor: (row: AssetCategory) => (
        <span className="text-gray-600">
          {row.created_at ? new Date(row.created_at).toLocaleDateString() : 'N/A'}
        </span>
      ),
    },
    {
      header: 'Actions',
      accessor: (row: AssetCategory) => (
        <div className="flex items-center gap-2">
          <button
            onClick={() => handleView(row)}
            className="text-blue-600 hover:text-blue-700 transition-all duration-200 p-2 hover:bg-blue-50 rounded-lg border-2 border-transparent hover:border-blue-300 shadow-sm hover:shadow-md font-semibold"
            title="View"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
          </button>
          <button
            onClick={() => handleEdit(row)}
            className="text-air-primary-600 hover:text-air-primary-700 transition-all duration-200 p-2 hover:bg-air-primary-50 rounded-lg border-2 border-transparent hover:border-air-primary-300 shadow-sm hover:shadow-md font-semibold"
            title="Edit"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
          </button>
          {canDelete && (
            <button
              onClick={() => handleDelete(row)}
              className="text-red-600 hover:text-red-700 transition-all duration-200 p-2 hover:bg-red-50 rounded-lg border-2 border-transparent hover:border-red-300 shadow-sm hover:shadow-md font-semibold"
              title="Delete"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            </button>
          )}
        </div>
      ),
    },
  ];

  return (
    <AppLayout
      title=""
      breadcrumbs={[
        { label: 'Dashboard', href: '/dashboard' },
        { label: 'Categories' },
      ]}
    >
      <div className="space-y-6">
        {/* Header with Add Button */}
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-900">Categories</h2>
          {canManage && (
            <Button
              onClick={handleCreate}
              className="text-white hover:opacity-90 hover:shadow-xl px-6 py-3 border-2 border-transparent font-bold"
              style={{ backgroundColor: '#334155' }}
            >
              <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
              </svg>
              Add Category
            </Button>
          )}
        </div>

        {/* Error Alert */}
        {error && (
          <div className="animate-slide-down">
            <Alert type="error" message={error} />
          </div>
        )}

        {/* Search */}
        <div className="bg-white rounded-2xl shadow-lg p-4 border-2 border-gray-200">
          <Input
            type="text"
            placeholder="Search categories..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="bg-white text-gray-900 placeholder-gray-500 border-2 border-gray-300 focus:border-air-primary-500"
          />
        </div>

        {/* Loading State */}
        {loading && (
          <div className="bg-white rounded-2xl shadow-lg border-2 border-gray-200 p-12 text-center">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-air-primary-600"></div>
            <p className="mt-4 text-gray-700 font-semibold">Loading categories...</p>
          </div>
        )}

        {/* Categories Table */}
        {!loading && (() => {
          const filteredCategories = categories.filter((category) => {
            if (!searchQuery.trim()) return true;
            const query = searchQuery.toLowerCase();
            return (
              category.name?.toLowerCase().includes(query) ||
              category.description?.toLowerCase().includes(query)
            );
          });
          return (
            <DataTable
              columns={columns}
              data={filteredCategories}
              emptyMessage={searchQuery ? "No categories found matching your search." : "No categories found. Create your first category to get started."}
            />
          );
        })()}

        {/* Create Modal */}
        <Modal
          isOpen={isCreateModalOpen}
          onClose={() => {
            setIsCreateModalOpen(false);
            setFormData({ name: '', description: '' });
            setFormErrors({});
          }}
          title="Create Category"
        >
          <form onSubmit={handleSubmit} className="space-y-4">
            {formErrors.general && (
              <Alert type="error" message={formErrors.general} />
            )}
            <Input
              label="Category Name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              error={formErrors.name}
              placeholder="e.g., Laptop, Monitor, Mobile Device"
              required
              disabled={isSubmitting}
            />
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Description (optional)
              </label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                rows={3}
                className="w-full px-4 py-3 rounded-xl border-2 border-gray-300 focus:outline-none focus:ring-2 focus:ring-air-primary-500/50 focus:border-air-primary-500 bg-white text-gray-900 placeholder-gray-500 resize-none font-medium"
                placeholder="Brief description of this category"
                disabled={isSubmitting}
              />
              {formErrors.description && (
                <p className="mt-1.5 text-sm text-red-500" role="alert">
                  {formErrors.description}
                </p>
              )}
            </div>
            <div className="flex gap-3 pt-4">
              <Button
                type="submit"
                isLoading={isSubmitting}
                className="flex-1 text-white hover:opacity-90 border-2 border-transparent font-bold"
                style={{ backgroundColor: '#334155' }}
                disabled={isSubmitting}
              >
                Create Category
              </Button>
              <Button
                type="button"
                variant="ghost"
                onClick={() => {
                  setIsCreateModalOpen(false);
                  setFormData({ name: '', description: '' });
                  setFormErrors({});
                }}
                disabled={isSubmitting}
                className="flex-1"
              >
                Cancel
              </Button>
            </div>
          </form>
        </Modal>

        {/* Edit Modal */}
        <Modal
          isOpen={isEditModalOpen}
          onClose={() => {
            setIsEditModalOpen(false);
            setFormData({ name: '', description: '' });
            setFormErrors({});
            setSelectedCategory(null);
          }}
          title="Edit Category"
        >
          <form onSubmit={handleSubmit} className="space-y-4">
            {formErrors.general && (
              <Alert type="error" message={formErrors.general} />
            )}
            <Input
              label="Category Name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              error={formErrors.name}
              placeholder="e.g., Laptop, Monitor, Mobile Device"
              required
              disabled={isSubmitting}
            />
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Description (optional)
              </label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                rows={3}
                className="w-full px-4 py-3 rounded-xl border-2 border-gray-300 focus:outline-none focus:ring-2 focus:ring-air-primary-500/50 focus:border-air-primary-500 bg-white text-gray-900 placeholder-gray-500 resize-none font-medium"
                placeholder="Brief description of this category"
                disabled={isSubmitting}
              />
              {formErrors.description && (
                <p className="mt-1.5 text-sm text-red-500" role="alert">
                  {formErrors.description}
                </p>
              )}
            </div>
            <div className="flex gap-3 pt-4">
              <Button
                type="submit"
                isLoading={isSubmitting}
                className="flex-1 text-white hover:opacity-90 border-2 border-transparent font-bold"
                style={{ backgroundColor: '#334155' }}
                disabled={isSubmitting}
              >
                Update Category
              </Button>
              <Button
                type="button"
                variant="ghost"
                onClick={() => {
                  setIsEditModalOpen(false);
                  setFormData({ name: '', description: '' });
                  setFormErrors({});
                  setSelectedCategory(null);
                }}
                disabled={isSubmitting}
                className="flex-1"
              >
                Cancel
              </Button>
            </div>
          </form>
        </Modal>

        {/* View Modal */}
        <Modal
          isOpen={isViewModalOpen}
          onClose={() => {
            setIsViewModalOpen(false);
            setSelectedCategory(null);
          }}
          title="View Category Details"
          size="lg"
        >
          {selectedCategory && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-500 mb-1.5">Name</label>
                  <p className="text-gray-900 font-medium">{selectedCategory.name}</p>
                </div>
                {selectedCategory.description && (
                  <div className="col-span-2">
                    <label className="block text-sm font-semibold text-gray-500 mb-1.5">Description</label>
                    <p className="text-gray-900 font-medium whitespace-pre-wrap">{selectedCategory.description}</p>
                  </div>
                )}
                <div>
                  <label className="block text-sm font-semibold text-gray-500 mb-1.5">Created At</label>
                  <p className="text-gray-900 font-medium">
                    {new Date(selectedCategory.created_at).toLocaleString()}
                  </p>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-500 mb-1.5">Updated At</label>
                  <p className="text-gray-900 font-medium">
                    {new Date(selectedCategory.updated_at).toLocaleString()}
                  </p>
                </div>
              </div>
              <div className="flex justify-end pt-4 border-t border-gray-200">
                <Button
                  variant="ghost"
                  onClick={() => {
                    setIsViewModalOpen(false);
                    setSelectedCategory(null);
                  }}
                  className="px-6"
                >
                  Close
                </Button>
              </div>
            </div>
          )}
        </Modal>

        {/* Delete Confirmation Modal */}
        <Modal
          isOpen={isDeleteModalOpen}
          onClose={() => {
            setIsDeleteModalOpen(false);
            setSelectedCategory(null);
          }}
          title="Delete Category"
          size="sm"
        >
          <div className="space-y-4">
            <p className="text-gray-700">
              Are you sure you want to delete <strong className="text-gray-900">{selectedCategory?.name}</strong>?
              This action cannot be undone.
            </p>
            <div className="flex gap-3 pt-4">
              <Button
                onClick={handleDeleteConfirm}
                isLoading={deleteLoading}
                className="flex-1 bg-gradient-to-r from-red-600 to-red-700 text-white hover:from-red-700 hover:to-red-800 hover:shadow-xl border-2 border-transparent hover:border-red-500"
                disabled={deleteLoading}
              >
                Delete
              </Button>
              <Button
                variant="ghost"
                onClick={() => {
                  setIsDeleteModalOpen(false);
                  setSelectedCategory(null);
                }}
                disabled={deleteLoading}
                className="flex-1"
              >
                Cancel
              </Button>
            </div>
          </div>
        </Modal>
      </div>
    </AppLayout>
  );
}
