/**
 * Shared TypeScript types for AssetHub
 * These types should match the Laravel backend models
 */

// Employee Types
export interface Employee {
  id: number;
  name: string;
  email: string;
  department: string;
  designation: string;
  status: 'active' | 'inactive';
  created_at?: string;
  updated_at?: string;
}

// Asset Category Types
export interface AssetCategory {
  id: number;
  name: string;
  description: string | null;
  created_at?: string;
  updated_at?: string;
}

// Asset Types
export type AssetCondition = 'new' | 'good' | 'repair' | 'damaged';
export type AssetStatus = 'available' | 'assigned' | 'maintenance';
export type PurchaseType = 'purchase' | 'rent';

export interface Asset {
  id: number;
  asset_name: string;
  serial_number: string;
  category_id: number;
  category?: AssetCategory;
  purchase_type: PurchaseType;
  purchase_date: string | null;
  price: number | null;
  condition: AssetCondition;
  status: AssetStatus;
  notes: string | null;
  vendor_name: string | null;
  vendor_contact: string | null;
  vendor_address: string | null;
  created_at?: string;
  updated_at?: string;
}

// Assignment Types
export interface Assignment {
  id: number;
  asset_id: number;
  asset?: Asset;
  employee_id: number;
  employee?: Employee;
  assigned_at: string;
  returned_at: string | null;
  remarks: string | null;
  created_at?: string;
  updated_at?: string;
}

// API Response Types
export interface PaginatedResponse<T> {
  data: T[];
  current_page: number;
  last_page: number;
  per_page: number;
  total: number;
  from: number;
  to: number;
}

export interface ApiResponse<T> {
  data: T;
  message?: string;
}

