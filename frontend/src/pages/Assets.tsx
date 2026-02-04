/**
 * Assets Page
 * List and manage assets with same design as Categories and Employees
 */

import { useState, useEffect, type FormEvent } from 'react';
import { AppLayout } from '../components/layouts/AppLayout';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Alert } from '../components/ui/Alert';
import { Modal } from '../components/ui/Modal';
import { DataTable } from '../components/ui/DataTable';
import { ConditionBadge } from '../components/ui/ConditionBadge';
import { StatusBadge } from '../components/ui/StatusBadge';
import { assetsApi, type CreateAssetData, isApiError } from '../lib/assets';
import { categoriesApi, type AssetCategory } from '../lib/categories';
import { useAuth } from '../contexts/AuthContext';
import { hasPermission } from '../lib/permissions';
import type { Asset, AssetCondition, AssetStatus, PurchaseType } from '../types';

export function Assets() {
  const { user } = useAuth();
  const [assets, setAssets] = useState<Asset[]>([]);
  const [categories, setCategories] = useState<AssetCategory[]>([]);
  const [loading, setLoading] = useState(true);
  const [categoriesLoading, setCategoriesLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [selectedAsset, setSelectedAsset] = useState<Asset | null>(null);
  
  const canDelete = hasPermission(user, 'delete assets');
  const canManage = hasPermission(user, 'create assets') || hasPermission(user, 'edit assets');
  const [formData, setFormData] = useState({
    asset_name: '',
    serial_number: '',
    category_id: '',
    purchase_type: 'purchase' as PurchaseType,
    purchase_date: '',
    price: '',
    condition: 'new' as AssetCondition,
    status: 'available' as AssetStatus,
    notes: '',
    vendor_name: '',
    vendor_contact: '',
    vendor_address: '',
  });
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    loadAssets();
    loadCategories();
  }, []);

  const loadAssets = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await assetsApi.getAll();
      setAssets(data);
    } catch (err) {
      if (isApiError(err)) {
        setError(err.message || 'Failed to load assets');
      } else {
        setError('An unexpected error occurred');
      }
    } finally {
      setLoading(false);
    }
  };

  const loadCategories = async () => {
    try {
      setCategoriesLoading(true);
      const data = await categoriesApi.getAll();
      setCategories(data);
    } catch (err) {
      console.error('Failed to load categories:', err);
    } finally {
      setCategoriesLoading(false);
    }
  };

  const handleCreate = () => {
    setFormData({
      asset_name: '',
      serial_number: '',
      category_id: '',
      purchase_type: 'purchase',
      purchase_date: '',
      price: '',
      condition: 'new',
      status: 'available',
      notes: '',
      vendor_name: '',
      vendor_contact: '',
      vendor_address: '',
    });
    setFormErrors({});
    setSelectedAsset(null);
    setIsCreateModalOpen(true);
  };

  const handleEdit = (asset: Asset) => {
    setFormData({
      asset_name: asset.asset_name,
      serial_number: asset.serial_number,
      category_id: String(asset.category_id),
      purchase_type: asset.purchase_type || 'purchase',
      purchase_date: asset.purchase_date ? asset.purchase_date.split('T')[0] : '',
      price: asset.price ? String(asset.price) : '',
      condition: asset.condition,
      status: asset.status,
      notes: asset.notes || '',
      vendor_name: asset.vendor_name || '',
      vendor_contact: asset.vendor_contact || '',
      vendor_address: asset.vendor_address || '',
    });
    setFormErrors({});
    setSelectedAsset(asset);
    setIsEditModalOpen(true);
  };

  const handleView = (asset: Asset) => {
    setSelectedAsset(asset);
    setIsViewModalOpen(true);
  };

  const handleDelete = (asset: Asset) => {
    setSelectedAsset(asset);
    setIsDeleteModalOpen(true);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFormErrors({});
    setIsSubmitting(true);

    try {
      const data: CreateAssetData = {
        asset_name: formData.asset_name.trim(),
        serial_number: formData.serial_number.trim(),
        category_id: Number(formData.category_id),
        purchase_type: formData.purchase_type,
        purchase_date: formData.purchase_date || null,
        price: formData.price ? Number(formData.price) : null,
        condition: formData.condition,
        status: formData.status,
        notes: formData.notes.trim() || null,
        vendor_name: formData.purchase_type === 'rent' ? formData.vendor_name.trim() || null : null,
        vendor_contact: formData.purchase_type === 'rent' ? formData.vendor_contact.trim() || null : null,
        vendor_address: formData.purchase_type === 'rent' ? formData.vendor_address.trim() || null : null,
      };

      if (selectedAsset) {
        await assetsApi.update(selectedAsset.id, data);
      } else {
        await assetsApi.create(data);
      }

      setIsCreateModalOpen(false);
      setIsEditModalOpen(false);
      setSelectedAsset(null);
      setFormData({
        asset_name: '',
        serial_number: '',
        category_id: '',
        purchase_type: 'purchase',
        purchase_date: '',
        price: '',
        condition: 'new',
        status: 'available',
        notes: '',
        vendor_name: '',
        vendor_contact: '',
        vendor_address: '',
      });
      await loadAssets();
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
          setFormErrors({ general: err.message || 'Failed to save asset' });
        }
      } else {
        setFormErrors({ general: 'An unexpected error occurred' });
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteConfirm = async () => {
    if (!selectedAsset) return;

    try {
      setDeleteLoading(true);
      await assetsApi.delete(selectedAsset.id);
      setIsDeleteModalOpen(false);
      setSelectedAsset(null);
      await loadAssets();
    } catch (err) {
      if (isApiError(err)) {
        setError(err.message || 'Failed to delete asset');
      } else {
        setError('An unexpected error occurred');
      }
    } finally {
      setDeleteLoading(false);
    }
  };

  const columns = [
    {
      header: 'Asset Name',
      accessor: 'asset_name' as keyof Asset,
    },
    {
      header: 'Serial Number',
      accessor: 'serial_number' as keyof Asset,
    },
    {
      header: 'Category',
      accessor: (row: Asset) => (
        <span className="text-gray-700">
          {row.category?.name || <span className="text-gray-600 italic font-medium">No category</span>}
        </span>
      ),
    },
    {
      header: 'Condition',
      accessor: (row: Asset) => <ConditionBadge condition={row.condition} />,
    },
    {
      header: 'Status',
      accessor: (row: Asset) => <StatusBadge status={row.status} />,
    },
    {
      header: 'Actions',
      accessor: (row: Asset) => (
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
        { label: 'Assets' },
      ]}
    >
      <div className="space-y-6">
        {/* Header with Add Button */}
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-900">Assets</h2>
          {canManage && (
            <Button
              onClick={handleCreate}
              className="text-white hover:opacity-90 hover:shadow-xl px-6 py-3 border-2 border-transparent font-bold"
              style={{ backgroundColor: '#334155' }}
            >
              <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
              </svg>
              Add Asset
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
            placeholder="Search assets..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="bg-white text-gray-900 placeholder-gray-500 border-2 border-gray-300 focus:border-air-primary-500"
          />
        </div>

        {/* Loading State */}
        {loading && (
          <div className="bg-white rounded-2xl shadow-lg border-2 border-gray-200 p-12 text-center">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-air-primary-600"></div>
            <p className="mt-4 text-gray-700 font-semibold">Loading assets...</p>
          </div>
        )}

        {/* Assets Table */}
        {!loading && (() => {
          const filteredAssets = assets.filter((asset) => {
            if (!searchQuery.trim()) return true;
            const query = searchQuery.toLowerCase();
            return (
              asset.asset_name?.toLowerCase().includes(query) ||
              asset.serial_number?.toLowerCase().includes(query) ||
              asset.category?.name?.toLowerCase().includes(query) ||
              asset.condition?.toLowerCase().includes(query) ||
              asset.status?.toLowerCase().includes(query)
            );
          });
          return (
            <DataTable
              columns={columns}
              data={filteredAssets}
              emptyMessage={searchQuery ? "No assets found matching your search." : "No assets found. Create your first asset to get started."}
            />
          );
        })()}

        {/* Create Modal */}
        <Modal
          isOpen={isCreateModalOpen}
          onClose={() => {
            setIsCreateModalOpen(false);
            setFormData({
              asset_name: '',
              serial_number: '',
              category_id: '',
              purchase_type: 'purchase',
              purchase_date: '',
              price: '',
              condition: 'new',
              status: 'available',
              notes: '',
              vendor_name: '',
              vendor_contact: '',
              vendor_address: '',
            });
            setFormErrors({});
          }}
          title="Create Asset"
          size="lg"
        >
          <form onSubmit={handleSubmit} className="space-y-4">
            {formErrors.general && (
              <Alert type="error" message={formErrors.general} />
            )}
            <Input
              label="Asset Name"
              type="text"
              value={formData.asset_name}
              onChange={(e) => setFormData({ ...formData, asset_name: e.target.value })}
              error={formErrors.asset_name}
              placeholder="e.g., MacBook Pro 16"
              required
              disabled={isSubmitting}
            />
            <Input
              label="Serial Number"
              type="text"
              value={formData.serial_number}
              onChange={(e) => setFormData({ ...formData, serial_number: e.target.value })}
              error={formErrors.serial_number}
              placeholder="Unique serial number"
              required
              disabled={isSubmitting}
            />
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Category <span className="text-red-500">*</span>
              </label>
              <select
                value={formData.category_id}
                onChange={(e) => setFormData({ ...formData, category_id: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border-2 border-gray-300 focus:outline-none focus:ring-2 focus:ring-air-primary-500/50 focus:border-air-primary-500 bg-white text-gray-900 font-medium"
                required
                disabled={isSubmitting || categoriesLoading}
              >
                <option value="">Select a category</option>
                {categories.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                ))}
              </select>
              {formErrors.category_id && (
                <p className="mt-1.5 text-sm text-red-500" role="alert">
                  {formErrors.category_id}
                </p>
              )}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Purchase Type
              </label>
              <select
                value={formData.purchase_type}
                onChange={(e) => {
                  const newPurchaseType = e.target.value as PurchaseType;
                  setFormData({
                    ...formData,
                    purchase_type: newPurchaseType,
                    // Clear vendor fields when switching to purchase
                    vendor_name: newPurchaseType === 'purchase' ? '' : formData.vendor_name,
                    vendor_contact: newPurchaseType === 'purchase' ? '' : formData.vendor_contact,
                    vendor_address: newPurchaseType === 'purchase' ? '' : formData.vendor_address,
                  });
                }}
                className="w-full px-4 py-3 rounded-xl border-2 border-gray-300 focus:outline-none focus:ring-2 focus:ring-air-primary-500/50 focus:border-air-primary-500 bg-white text-gray-900 font-medium"
                disabled={isSubmitting}
              >
                <option value="purchase">Purchase</option>
                <option value="rent">Rent</option>
              </select>
              {formErrors.purchase_type && (
                <p className="mt-1.5 text-sm text-red-500" role="alert">
                  {formErrors.purchase_type}
                </p>
              )}
            </div>
            {formData.purchase_type === 'rent' && (
              <div className="space-y-4 p-4 bg-blue-50 rounded-xl border-2 border-blue-200">
                <h3 className="text-sm font-semibold text-gray-700 mb-2">Vendor Information</h3>
                <Input
                  label="Vendor Name"
                  type="text"
                  value={formData.vendor_name}
                  onChange={(e) => setFormData({ ...formData, vendor_name: e.target.value })}
                  error={formErrors.vendor_name}
                  placeholder="Enter vendor name"
                  required
                  disabled={isSubmitting}
                />
                <Input
                  label="Vendor Contact"
                  type="text"
                  value={formData.vendor_contact}
                  onChange={(e) => setFormData({ ...formData, vendor_contact: e.target.value })}
                  error={formErrors.vendor_contact}
                  placeholder="Enter contact number"
                  required
                  disabled={isSubmitting}
                />
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Vendor Address <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    value={formData.vendor_address}
                    onChange={(e) => setFormData({ ...formData, vendor_address: e.target.value })}
                    rows={3}
                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-300 focus:outline-none focus:ring-2 focus:ring-air-primary-500/50 focus:border-air-primary-500 bg-white text-gray-900 placeholder-gray-500 resize-none font-medium"
                    placeholder="Enter vendor address"
                    required
                    disabled={isSubmitting}
                  />
                  {formErrors.vendor_address && (
                    <p className="mt-1.5 text-sm text-red-500" role="alert">
                      {formErrors.vendor_address}
                    </p>
                  )}
                </div>
              </div>
            )}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Condition
                </label>
                <select
                  value={formData.condition}
                  onChange={(e) => setFormData({ ...formData, condition: e.target.value as AssetCondition })}
                  className="w-full px-4 py-3 rounded-xl border-2 border-gray-300 focus:outline-none focus:ring-2 focus:ring-air-primary-500/50 focus:border-air-primary-500 bg-white text-gray-900 font-medium"
                  disabled={isSubmitting}
                >
                  <option value="new">New</option>
                  <option value="good">Good</option>
                  <option value="repair">Repair</option>
                  <option value="damaged">Damaged</option>
                </select>
                {formErrors.condition && (
                  <p className="mt-1.5 text-sm text-red-500" role="alert">
                    {formErrors.condition}
                  </p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Status
                </label>
                <select
                  value={formData.status}
                  onChange={(e) => setFormData({ ...formData, status: e.target.value as AssetStatus })}
                  className="w-full px-4 py-3 rounded-xl border-2 border-gray-300 focus:outline-none focus:ring-2 focus:ring-air-primary-500/50 focus:border-air-primary-500 bg-white text-gray-900 font-medium"
                  disabled={isSubmitting}
                >
                  <option value="available">Available</option>
                  <option value="assigned">Assigned</option>
                  <option value="maintenance">Maintenance</option>
                </select>
                {formErrors.status && (
                  <p className="mt-1.5 text-sm text-red-500" role="alert">
                    {formErrors.status}
                  </p>
                )}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Input
                label="Purchase Date"
                type="date"
                value={formData.purchase_date}
                onChange={(e) => setFormData({ ...formData, purchase_date: e.target.value })}
                error={formErrors.purchase_date}
                disabled={isSubmitting}
              />
              <Input
                label="Price"
                type="number"
                step="0.01"
                min="0"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                error={formErrors.price}
                placeholder="0.00"
                disabled={isSubmitting}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Notes (optional)
              </label>
              <textarea
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                rows={3}
                className="w-full px-4 py-3 rounded-xl border-2 border-gray-300 focus:outline-none focus:ring-2 focus:ring-air-primary-500/50 focus:border-air-primary-500 bg-white text-gray-900 placeholder-gray-500 resize-none font-medium"
                placeholder="Additional notes about this asset"
                disabled={isSubmitting}
              />
              {formErrors.notes && (
                <p className="mt-1.5 text-sm text-red-500" role="alert">
                  {formErrors.notes}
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
                Create Asset
              </Button>
              <Button
                type="button"
                variant="ghost"
                onClick={() => {
                  setIsCreateModalOpen(false);
                  setFormData({
                    asset_name: '',
                    serial_number: '',
                    category_id: '',
                    purchase_date: '',
                    price: '',
                    condition: 'new',
                    status: 'available',
                    notes: '',
                  });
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
            setFormData({
              asset_name: '',
              serial_number: '',
              category_id: '',
              purchase_type: 'purchase',
              purchase_date: '',
              price: '',
              condition: 'new',
              status: 'available',
              notes: '',
              vendor_name: '',
              vendor_contact: '',
              vendor_address: '',
            });
            setFormErrors({});
            setSelectedAsset(null);
          }}
          title="Edit Asset"
          size="lg"
        >
          <form onSubmit={handleSubmit} className="space-y-4">
            {formErrors.general && (
              <Alert type="error" message={formErrors.general} />
            )}
            <Input
              label="Asset Name"
              type="text"
              value={formData.asset_name}
              onChange={(e) => setFormData({ ...formData, asset_name: e.target.value })}
              error={formErrors.asset_name}
              placeholder="e.g., MacBook Pro 16"
              required
              disabled={isSubmitting}
            />
            <Input
              label="Serial Number"
              type="text"
              value={formData.serial_number}
              onChange={(e) => setFormData({ ...formData, serial_number: e.target.value })}
              error={formErrors.serial_number}
              placeholder="Unique serial number"
              required
              disabled={isSubmitting}
            />
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Category <span className="text-red-500">*</span>
              </label>
              <select
                value={formData.category_id}
                onChange={(e) => setFormData({ ...formData, category_id: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border-2 border-gray-300 focus:outline-none focus:ring-2 focus:ring-air-primary-500/50 focus:border-air-primary-500 bg-white text-gray-900 font-medium"
                required
                disabled={isSubmitting || categoriesLoading}
              >
                <option value="">Select a category</option>
                {categories.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                ))}
              </select>
              {formErrors.category_id && (
                <p className="mt-1.5 text-sm text-red-500" role="alert">
                  {formErrors.category_id}
                </p>
              )}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Purchase Type
              </label>
              <select
                value={formData.purchase_type}
                onChange={(e) => {
                  const newPurchaseType = e.target.value as PurchaseType;
                  setFormData({
                    ...formData,
                    purchase_type: newPurchaseType,
                    // Clear vendor fields when switching to purchase
                    vendor_name: newPurchaseType === 'purchase' ? '' : formData.vendor_name,
                    vendor_contact: newPurchaseType === 'purchase' ? '' : formData.vendor_contact,
                    vendor_address: newPurchaseType === 'purchase' ? '' : formData.vendor_address,
                  });
                }}
                className="w-full px-4 py-3 rounded-xl border-2 border-gray-300 focus:outline-none focus:ring-2 focus:ring-air-primary-500/50 focus:border-air-primary-500 bg-white text-gray-900 font-medium"
                disabled={isSubmitting}
              >
                <option value="purchase">Purchase</option>
                <option value="rent">Rent</option>
              </select>
              {formErrors.purchase_type && (
                <p className="mt-1.5 text-sm text-red-500" role="alert">
                  {formErrors.purchase_type}
                </p>
              )}
            </div>
            {formData.purchase_type === 'rent' && (
              <div className="space-y-4 p-4 bg-blue-50 rounded-xl border-2 border-blue-200">
                <h3 className="text-sm font-semibold text-gray-700 mb-2">Vendor Information</h3>
                <Input
                  label="Vendor Name"
                  type="text"
                  value={formData.vendor_name}
                  onChange={(e) => setFormData({ ...formData, vendor_name: e.target.value })}
                  error={formErrors.vendor_name}
                  placeholder="Enter vendor name"
                  required
                  disabled={isSubmitting}
                />
                <Input
                  label="Vendor Contact"
                  type="text"
                  value={formData.vendor_contact}
                  onChange={(e) => setFormData({ ...formData, vendor_contact: e.target.value })}
                  error={formErrors.vendor_contact}
                  placeholder="Enter contact number"
                  required
                  disabled={isSubmitting}
                />
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Vendor Address <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    value={formData.vendor_address}
                    onChange={(e) => setFormData({ ...formData, vendor_address: e.target.value })}
                    rows={3}
                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-300 focus:outline-none focus:ring-2 focus:ring-air-primary-500/50 focus:border-air-primary-500 bg-white text-gray-900 placeholder-gray-500 resize-none font-medium"
                    placeholder="Enter vendor address"
                    required
                    disabled={isSubmitting}
                  />
                  {formErrors.vendor_address && (
                    <p className="mt-1.5 text-sm text-red-500" role="alert">
                      {formErrors.vendor_address}
                    </p>
                  )}
                </div>
              </div>
            )}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Condition
                </label>
                <select
                  value={formData.condition}
                  onChange={(e) => setFormData({ ...formData, condition: e.target.value as AssetCondition })}
                  className="w-full px-4 py-3 rounded-xl border-2 border-gray-300 focus:outline-none focus:ring-2 focus:ring-air-primary-500/50 focus:border-air-primary-500 bg-white text-gray-900 font-medium"
                  disabled={isSubmitting}
                >
                  <option value="new">New</option>
                  <option value="good">Good</option>
                  <option value="repair">Repair</option>
                  <option value="damaged">Damaged</option>
                </select>
                {formErrors.condition && (
                  <p className="mt-1.5 text-sm text-red-500" role="alert">
                    {formErrors.condition}
                  </p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Status
                </label>
                <select
                  value={formData.status}
                  onChange={(e) => setFormData({ ...formData, status: e.target.value as AssetStatus })}
                  className="w-full px-4 py-3 rounded-xl border-2 border-gray-300 focus:outline-none focus:ring-2 focus:ring-air-primary-500/50 focus:border-air-primary-500 bg-white text-gray-900 font-medium"
                  disabled={isSubmitting}
                >
                  <option value="available">Available</option>
                  <option value="assigned">Assigned</option>
                  <option value="maintenance">Maintenance</option>
                </select>
                {formErrors.status && (
                  <p className="mt-1.5 text-sm text-red-500" role="alert">
                    {formErrors.status}
                  </p>
                )}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Input
                label="Purchase Date"
                type="date"
                value={formData.purchase_date}
                onChange={(e) => setFormData({ ...formData, purchase_date: e.target.value })}
                error={formErrors.purchase_date}
                disabled={isSubmitting}
              />
              <Input
                label="Price"
                type="number"
                step="0.01"
                min="0"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                error={formErrors.price}
                placeholder="0.00"
                disabled={isSubmitting}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Notes (optional)
              </label>
              <textarea
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                rows={3}
                className="w-full px-4 py-3 rounded-xl border-2 border-gray-300 focus:outline-none focus:ring-2 focus:ring-air-primary-500/50 focus:border-air-primary-500 bg-white text-gray-900 placeholder-gray-500 resize-none font-medium"
                placeholder="Additional notes about this asset"
                disabled={isSubmitting}
              />
              {formErrors.notes && (
                <p className="mt-1.5 text-sm text-red-500" role="alert">
                  {formErrors.notes}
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
                Update Asset
              </Button>
              <Button
                type="button"
                variant="ghost"
                onClick={() => {
                  setIsEditModalOpen(false);
                  setFormData({
                    asset_name: '',
                    serial_number: '',
                    category_id: '',
                    purchase_date: '',
                    price: '',
                    condition: 'new',
                    status: 'available',
                    notes: '',
                  });
                  setFormErrors({});
                  setSelectedAsset(null);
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
            setSelectedAsset(null);
          }}
          title="View Asset Details"
          size="lg"
        >
          {selectedAsset && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-500 mb-1.5">Asset Name</label>
                  <p className="text-gray-900 font-medium">{selectedAsset.asset_name}</p>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-500 mb-1.5">Serial Number</label>
                  <p className="text-gray-900 font-medium">{selectedAsset.serial_number}</p>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-500 mb-1.5">Category</label>
                  <p className="text-gray-900 font-medium">{selectedAsset.category?.name || 'No category'}</p>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-500 mb-1.5">Condition</label>
                  <div className="mt-1">
                    <ConditionBadge condition={selectedAsset.condition} />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-500 mb-1.5">Status</label>
                  <div className="mt-1">
                    <StatusBadge status={selectedAsset.status} />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-500 mb-1.5">Purchase Type</label>
                  <p className="text-gray-900 font-medium capitalize">{selectedAsset.purchase_type || 'N/A'}</p>
                </div>
                {selectedAsset.purchase_date && (
                  <div>
                    <label className="block text-sm font-semibold text-gray-500 mb-1.5">Purchase Date</label>
                    <p className="text-gray-900 font-medium">
                      {new Date(selectedAsset.purchase_date).toLocaleDateString()}
                    </p>
                  </div>
                )}
                {selectedAsset.price && (
                  <div>
                    <label className="block text-sm font-semibold text-gray-500 mb-1.5">Price</label>
                    <p className="text-gray-900 font-medium">${Number(selectedAsset.price).toFixed(2)}</p>
                  </div>
                )}
                {selectedAsset.purchase_type === 'rent' && (
                  <>
                    {selectedAsset.vendor_name && (
                      <div>
                        <label className="block text-sm font-semibold text-gray-500 mb-1.5">Vendor Name</label>
                        <p className="text-gray-900 font-medium">{selectedAsset.vendor_name}</p>
                      </div>
                    )}
                    {selectedAsset.vendor_contact && (
                      <div>
                        <label className="block text-sm font-semibold text-gray-500 mb-1.5">Vendor Contact</label>
                        <p className="text-gray-900 font-medium">{selectedAsset.vendor_contact}</p>
                      </div>
                    )}
                    {selectedAsset.vendor_address && (
                      <div className="col-span-2">
                        <label className="block text-sm font-semibold text-gray-500 mb-1.5">Vendor Address</label>
                        <p className="text-gray-900 font-medium">{selectedAsset.vendor_address}</p>
                      </div>
                    )}
                  </>
                )}
                {selectedAsset.notes && (
                  <div className="col-span-2">
                    <label className="block text-sm font-semibold text-gray-500 mb-1.5">Notes</label>
                    <p className="text-gray-900 font-medium whitespace-pre-wrap">{selectedAsset.notes}</p>
                  </div>
                )}
                <div>
                  <label className="block text-sm font-semibold text-gray-500 mb-1.5">Created At</label>
                  <p className="text-gray-900 font-medium">
                    {new Date(selectedAsset.created_at).toLocaleString()}
                  </p>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-500 mb-1.5">Updated At</label>
                  <p className="text-gray-900 font-medium">
                    {new Date(selectedAsset.updated_at).toLocaleString()}
                  </p>
                </div>
              </div>
              <div className="flex justify-end pt-4 border-t border-gray-200">
                <Button
                  variant="ghost"
                  onClick={() => {
                    setIsViewModalOpen(false);
                    setSelectedAsset(null);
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
            setSelectedAsset(null);
          }}
          title="Delete Asset"
          size="sm"
        >
          <div className="space-y-4">
            <p className="text-gray-700">
              Are you sure you want to delete <strong className="text-gray-900">{selectedAsset?.asset_name}</strong>?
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
                  setSelectedAsset(null);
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

