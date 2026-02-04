/**
 * Assignments Page
 * Manage asset assignments with same design as other modules
 */

import { useState, useEffect, type FormEvent } from 'react';
import { AppLayout } from '../components/layouts/AppLayout';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Alert } from '../components/ui/Alert';
import { Modal } from '../components/ui/Modal';
import { DataTable } from '../components/ui/DataTable';
import { AssignmentStatusBadge } from '../components/ui/AssignmentStatusBadge';
import { assignmentsApi, type AssignAssetData, type ReturnAssetData, isApiError } from '../lib/assignments';
import { assetsApi } from '../lib/assets';
import { employeesApi } from '../lib/employees';
import type { Assignment, Asset, Employee } from '../types';

export function Assignments() {
  const [assignments, setAssignments] = useState<Assignment[]>([]);
  const [assets, setAssets] = useState<Asset[]>([]);
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [loading, setLoading] = useState(true);
  const [assetsLoading, setAssetsLoading] = useState(true);
  const [employeesLoading, setEmployeesLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isAssignModalOpen, setIsAssignModalOpen] = useState(false);
  const [isReturnModalOpen, setIsReturnModalOpen] = useState(false);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [selectedAssignment, setSelectedAssignment] = useState<Assignment | null>(null);
  const [assignFormData, setAssignFormData] = useState({
    asset_id: '',
    employee_id: '',
    remarks: '',
  });
  const [returnFormData, setReturnFormData] = useState({
    remarks: '',
  });
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    loadAssignments();
    loadAssets();
    loadEmployees();
  }, []);

  const loadAssignments = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await assignmentsApi.getAll();
      setAssignments(data);
    } catch (err) {
      if (isApiError(err)) {
        setError(err.message || 'Failed to load assignments');
      } else {
        setError('An unexpected error occurred');
      }
    } finally {
      setLoading(false);
    }
  };

  const loadAssets = async () => {
    try {
      setAssetsLoading(true);
      const data = await assetsApi.getAll();
      setAssets(data);
    } catch (err) {
      console.error('Failed to load assets:', err);
    } finally {
      setAssetsLoading(false);
    }
  };

  const loadEmployees = async () => {
    try {
      setEmployeesLoading(true);
      const data = await employeesApi.getAll();
      setEmployees(data);
    } catch (err) {
      console.error('Failed to load employees:', err);
    } finally {
      setEmployeesLoading(false);
    }
  };

  // Filter available assets and active employees
  const availableAssets = assets.filter((asset) => asset.status === 'available');
  const activeEmployees = employees.filter((employee) => employee.status === 'active');

  const handleAssign = () => {
    setAssignFormData({
      asset_id: '',
      employee_id: '',
      remarks: '',
    });
    setFormErrors({});
    setIsAssignModalOpen(true);
  };

  const handleView = (assignment: Assignment) => {
    setSelectedAssignment(assignment);
    setIsViewModalOpen(true);
  };

  const handleReturn = (assignment: Assignment) => {
    setSelectedAssignment(assignment);
    setReturnFormData({
      remarks: assignment.remarks || '',
    });
    setFormErrors({});
    setIsReturnModalOpen(true);
  };

  const handleAssignSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFormErrors({});
    setIsSubmitting(true);

    try {
      const data: AssignAssetData = {
        asset_id: Number(assignFormData.asset_id),
        employee_id: Number(assignFormData.employee_id),
        remarks: assignFormData.remarks.trim() || null,
      };

      await assignmentsApi.assign(data);

      setIsAssignModalOpen(false);
      setAssignFormData({
        asset_id: '',
        employee_id: '',
        remarks: '',
      });
      await loadAssignments();
      await loadAssets(); // Refresh assets to update status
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
          setFormErrors({ general: err.message || 'Failed to assign asset' });
        }
      } else {
        setFormErrors({ general: 'An unexpected error occurred' });
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReturnSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!selectedAssignment) return;

    setFormErrors({});
    setIsSubmitting(true);

    try {
      const data: ReturnAssetData = {
        assignment_id: selectedAssignment.id,
        remarks: returnFormData.remarks.trim() || null,
      };

      await assignmentsApi.return(data);

      setIsReturnModalOpen(false);
      setSelectedAssignment(null);
      setReturnFormData({ remarks: '' });
      await loadAssignments();
      await loadAssets(); // Refresh assets to update status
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
          setFormErrors({ general: err.message || 'Failed to return asset' });
        }
      } else {
        setFormErrors({ general: 'An unexpected error occurred' });
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const columns = [
    {
      header: 'Asset',
      accessor: (row: Assignment) => (
        <div>
          <div className="font-medium text-gray-900">{row.asset?.asset_name || 'N/A'}</div>
          <div className="text-sm text-gray-600 font-medium">{row.asset?.serial_number || ''}</div>
        </div>
      ),
    },
    {
      header: 'Employee',
      accessor: (row: Assignment) => (
        <div>
          <div className="font-bold text-gray-900">{row.employee?.name || 'N/A'}</div>
          <div className="text-sm text-gray-600 font-medium">{row.employee?.email || ''}</div>
        </div>
      ),
    },
    {
      header: 'Assigned At',
      accessor: (row: Assignment) => (
        <span className="text-gray-800 font-medium">
          {row.assigned_at ? new Date(row.assigned_at).toLocaleString() : 'N/A'}
        </span>
      ),
    },
    {
      header: 'Returned At',
      accessor: (row: Assignment) => (
        <span className="text-gray-800 font-medium">
          {row.returned_at ? new Date(row.returned_at).toLocaleString() : (
            <span className="text-gray-600 italic font-medium">Not returned</span>
          )}
        </span>
      ),
    },
    {
      header: 'Status',
      accessor: (row: Assignment) => <AssignmentStatusBadge isActive={!row.returned_at} />,
    },
    {
      header: 'Actions',
      accessor: (row: Assignment) => (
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
          {!row.returned_at && (
            <button
              onClick={() => handleReturn(row)}
              className="text-amber-600 hover:text-amber-700 transition-all duration-200 p-2 hover:bg-amber-50 rounded-lg border-2 border-transparent hover:border-amber-300 shadow-sm hover:shadow-md font-semibold"
              title="Return Asset"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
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
        { label: 'Assignments' },
      ]}
    >
      <div className="space-y-6">
        {/* Header with Assign Button */}
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-900">Assignments</h2>
          <Button
            onClick={handleAssign}
            className="text-white hover:opacity-90 hover:shadow-xl px-6 py-3 border-2 border-transparent font-bold"
            style={{ backgroundColor: '#334155' }}
            disabled={availableAssets.length === 0 || activeEmployees.length === 0}
          >
            <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
            </svg>
            Assign Asset
          </Button>
        </div>

        {/* Error Alert */}
        {error && (
          <div className="animate-slide-down">
            <Alert type="error" message={error} />
          </div>
        )}

        {/* Info Alert if no available assets or employees */}
        {(availableAssets.length === 0 || activeEmployees.length === 0) && (
          <div className="animate-slide-down">
            <Alert
              type="info"
              message={
                availableAssets.length === 0
                  ? 'No available assets to assign. Assets must have status "available" to be assigned.'
                  : 'No active employees available. Employees must have status "active" to receive assignments.'
              }
            />
          </div>
        )}

        {/* Search */}
        <div className="bg-white rounded-2xl shadow-lg p-4 border-2 border-gray-200">
          <Input
            type="text"
            placeholder="Search assignments..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="bg-white text-gray-900 placeholder-gray-500 border-2 border-gray-300 focus:border-air-primary-500"
          />
        </div>

        {/* Loading State */}
        {loading && (
          <div className="bg-white rounded-2xl shadow-lg border-2 border-gray-200 p-12 text-center">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-air-primary-600"></div>
            <p className="mt-4 text-gray-700 font-semibold">Loading assignments...</p>
          </div>
        )}

        {/* Assignments Table */}
        {!loading && (() => {
          const filteredAssignments = assignments.filter((assignment) => {
            if (!searchQuery.trim()) return true;
            const query = searchQuery.toLowerCase();
            return (
              assignment.asset?.asset_name?.toLowerCase().includes(query) ||
              assignment.asset?.serial_number?.toLowerCase().includes(query) ||
              assignment.employee?.name?.toLowerCase().includes(query) ||
              assignment.employee?.email?.toLowerCase().includes(query) ||
              assignment.status?.toLowerCase().includes(query) ||
              assignment.remarks?.toLowerCase().includes(query)
            );
          });
          return (
            <DataTable
              columns={columns}
              data={filteredAssignments}
              emptyMessage={searchQuery ? "No assignments found matching your search." : "No assignments found. Assign your first asset to get started."}
            />
          );
        })()}

        {/* Assign Modal */}
        <Modal
          isOpen={isAssignModalOpen}
          onClose={() => {
            setIsAssignModalOpen(false);
            setAssignFormData({
              asset_id: '',
              employee_id: '',
              remarks: '',
            });
            setFormErrors({});
          }}
          title="Assign Asset"
          size="md"
        >
          <form onSubmit={handleAssignSubmit} className="space-y-4">
            {formErrors.general && (
              <Alert type="error" message={formErrors.general} />
            )}
            <div>
              <label className="block text-sm font-bold text-gray-800 mb-1.5">
                Asset <span className="text-red-600">*</span>
              </label>
              <select
                value={assignFormData.asset_id}
                onChange={(e) => setAssignFormData({ ...assignFormData, asset_id: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border-2 border-gray-300 focus:outline-none focus:ring-2 focus:ring-air-primary-500/50 focus:border-air-primary-500 bg-white text-gray-900 font-medium"
                required
                disabled={isSubmitting || assetsLoading}
              >
                <option value="">Select an asset</option>
                {availableAssets.map((asset) => (
                  <option key={asset.id} value={asset.id}>
                    {asset.asset_name} ({asset.serial_number}) - {asset.category?.name || 'No category'}
                  </option>
                ))}
              </select>
              {formErrors.asset_id && (
                <p className="mt-1.5 text-sm text-red-500" role="alert">
                  {formErrors.asset_id}
                </p>
              )}
              {availableAssets.length === 0 && (
                <p className="mt-1.5 text-sm text-gray-700 font-semibold">
                  No available assets. Only assets with status "available" can be assigned.
                </p>
              )}
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-800 mb-1.5">
                Employee <span className="text-red-600">*</span>
              </label>
              <select
                value={assignFormData.employee_id}
                onChange={(e) => setAssignFormData({ ...assignFormData, employee_id: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border-2 border-gray-300 focus:outline-none focus:ring-2 focus:ring-air-primary-500/50 focus:border-air-primary-500 bg-white text-gray-900 font-medium"
                required
                disabled={isSubmitting || employeesLoading}
              >
                <option value="">Select an employee</option>
                {activeEmployees.map((employee) => (
                  <option key={employee.id} value={employee.id}>
                    {employee.name} ({employee.email}) - {employee.department}
                  </option>
                ))}
              </select>
              {formErrors.employee_id && (
                <p className="mt-1.5 text-sm text-red-700 font-bold" role="alert">
                  {formErrors.employee_id}
                </p>
              )}
              {activeEmployees.length === 0 && (
                <p className="mt-1.5 text-sm text-gray-700 font-semibold">
                  No active employees. Only employees with status "active" can receive assignments.
                </p>
              )}
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-800 mb-1.5">
                Remarks (optional)
              </label>
              <textarea
                value={assignFormData.remarks}
                onChange={(e) => setAssignFormData({ ...assignFormData, remarks: e.target.value })}
                rows={3}
                className="w-full px-4 py-3 rounded-xl border-2 border-gray-300 focus:outline-none focus:ring-2 focus:ring-air-primary-500/50 focus:border-air-primary-500 bg-white text-gray-900 placeholder-gray-500 resize-none font-medium"
                placeholder="Additional notes about this assignment"
                disabled={isSubmitting}
              />
              {formErrors.remarks && (
                <p className="mt-1.5 text-sm text-red-500" role="alert">
                  {formErrors.remarks}
                </p>
              )}
            </div>
            <div className="flex gap-3 pt-4">
              <Button
                type="submit"
                isLoading={isSubmitting}
                className="flex-1 text-white hover:opacity-90 border-2 border-transparent font-bold"
                style={{ backgroundColor: '#334155' }}
                disabled={isSubmitting || availableAssets.length === 0 || activeEmployees.length === 0}
              >
                Assign Asset
              </Button>
              <Button
                type="button"
                variant="ghost"
                onClick={() => {
                  setIsAssignModalOpen(false);
                  setAssignFormData({
                    asset_id: '',
                    employee_id: '',
                    remarks: '',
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

        {/* View Modal */}
        <Modal
          isOpen={isViewModalOpen}
          onClose={() => {
            setIsViewModalOpen(false);
            setSelectedAssignment(null);
          }}
          title="View Assignment Details"
          size="lg"
        >
          {selectedAssignment && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-500 mb-1.5">Asset</label>
                  <p className="text-gray-900 font-medium">
                    {selectedAssignment.asset?.asset_name || 'N/A'} 
                    {selectedAssignment.asset?.serial_number && (
                      <span className="text-gray-500 text-sm ml-2">({selectedAssignment.asset.serial_number})</span>
                    )}
                  </p>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-500 mb-1.5">Employee</label>
                  <p className="text-gray-900 font-medium">{selectedAssignment.employee?.name || 'N/A'}</p>
                  {selectedAssignment.employee?.email && (
                    <p className="text-gray-500 text-sm mt-1">{selectedAssignment.employee.email}</p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-500 mb-1.5">Status</label>
                  <div className="mt-1">
                    <AssignmentStatusBadge status={selectedAssignment.status} />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-500 mb-1.5">Assigned Date</label>
                  <p className="text-gray-900 font-medium">
                    {new Date(selectedAssignment.assigned_at).toLocaleString()}
                  </p>
                </div>
                {selectedAssignment.returned_at && (
                  <div>
                    <label className="block text-sm font-semibold text-gray-500 mb-1.5">Returned Date</label>
                    <p className="text-gray-900 font-medium">
                      {new Date(selectedAssignment.returned_at).toLocaleString()}
                    </p>
                  </div>
                )}
                {selectedAssignment.remarks && (
                  <div className="col-span-2">
                    <label className="block text-sm font-semibold text-gray-500 mb-1.5">Remarks</label>
                    <p className="text-gray-900 font-medium whitespace-pre-wrap">{selectedAssignment.remarks}</p>
                  </div>
                )}
                {selectedAssignment.return_remarks && (
                  <div className="col-span-2">
                    <label className="block text-sm font-semibold text-gray-500 mb-1.5">Return Remarks</label>
                    <p className="text-gray-900 font-medium whitespace-pre-wrap">{selectedAssignment.return_remarks}</p>
                  </div>
                )}
                <div>
                  <label className="block text-sm font-semibold text-gray-500 mb-1.5">Created At</label>
                  <p className="text-gray-900 font-medium">
                    {new Date(selectedAssignment.created_at).toLocaleString()}
                  </p>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-500 mb-1.5">Updated At</label>
                  <p className="text-gray-900 font-medium">
                    {new Date(selectedAssignment.updated_at).toLocaleString()}
                  </p>
                </div>
              </div>
              <div className="flex justify-end pt-4 border-t border-gray-200">
                <Button
                  variant="ghost"
                  onClick={() => {
                    setIsViewModalOpen(false);
                    setSelectedAssignment(null);
                  }}
                  className="px-6"
                >
                  Close
                </Button>
              </div>
            </div>
          )}
        </Modal>

        {/* Return Modal */}
        <Modal
          isOpen={isReturnModalOpen}
          onClose={() => {
            setIsReturnModalOpen(false);
            setSelectedAssignment(null);
            setReturnFormData({ remarks: '' });
            setFormErrors({});
          }}
          title="Return Asset"
          size="md"
        >
          {selectedAssignment && (
            <form onSubmit={handleReturnSubmit} className="space-y-4">
              {formErrors.general && (
                <Alert type="error" message={formErrors.general} />
              )}
              <div className="bg-gray-50 rounded-lg p-4 space-y-2">
                <div>
                  <span className="text-sm font-medium text-gray-700">Asset:</span>
                  <span className="ml-2 text-gray-900">
                    {selectedAssignment.asset?.asset_name} ({selectedAssignment.asset?.serial_number})
                  </span>
                </div>
                <div>
                  <span className="text-sm font-medium text-gray-700">Assigned to:</span>
                  <span className="ml-2 text-gray-900">
                    {selectedAssignment.employee?.name} ({selectedAssignment.employee?.email})
                  </span>
                </div>
                <div>
                  <span className="text-sm font-medium text-gray-700">Assigned at:</span>
                  <span className="ml-2 text-gray-900">
                    {selectedAssignment.assigned_at
                      ? new Date(selectedAssignment.assigned_at).toLocaleString()
                      : 'N/A'}
                  </span>
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-800 mb-1.5">
                  Remarks (optional)
                </label>
                <textarea
                  value={returnFormData.remarks}
                  onChange={(e) => setReturnFormData({ remarks: e.target.value })}
                  rows={3}
                  className="w-full px-4 py-3 rounded-xl border-2 border-gray-300 focus:outline-none focus:ring-2 focus:ring-air-primary-500/50 focus:border-air-primary-500 bg-white text-gray-900 placeholder-gray-500 resize-none font-medium"
                  placeholder="Additional notes about the return"
                  disabled={isSubmitting}
                />
                {formErrors.remarks && (
                  <p className="mt-1.5 text-sm text-red-500" role="alert">
                    {formErrors.remarks}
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
                  Return Asset
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  onClick={() => {
                    setIsReturnModalOpen(false);
                    setSelectedAssignment(null);
                    setReturnFormData({ remarks: '' });
                    setFormErrors({});
                  }}
                  disabled={isSubmitting}
                  className="flex-1"
                >
                  Cancel
                </Button>
              </div>
            </form>
          )}
        </Modal>
      </div>
    </AppLayout>
  );
}

