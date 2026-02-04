/**
 * Assets API functions
 * Centralized API calls for assets
 */

import { api, type ApiError } from './api';
import type { Asset, AssetCondition, AssetStatus, PurchaseType } from '../types';

export interface CreateAssetData {
  asset_name: string;
  serial_number: string;
  category_id: number;
  purchase_type?: PurchaseType;
  purchase_date?: string | null;
  price?: number | null;
  condition?: AssetCondition;
  status?: AssetStatus;
  notes?: string | null;
  vendor_name?: string | null;
  vendor_contact?: string | null;
  vendor_address?: string | null;
}

export interface UpdateAssetData {
  asset_name: string;
  serial_number: string;
  category_id: number;
  purchase_type?: PurchaseType;
  purchase_date?: string | null;
  price?: number | null;
  condition?: AssetCondition;
  status?: AssetStatus;
  notes?: string | null;
  vendor_name?: string | null;
  vendor_contact?: string | null;
  vendor_address?: string | null;
}

export const assetsApi = {
  /**
   * Get all assets
   */
  async getAll(): Promise<Asset[]> {
    return api.get<Asset[]>('/assets');
  },

  /**
   * Get single asset
   */
  async getOne(id: number): Promise<Asset> {
    return api.get<Asset>(`/assets/${id}`);
  },

  /**
   * Create asset
   */
  async create(data: CreateAssetData): Promise<Asset> {
    return api.post<Asset>('/assets', data);
  },

  /**
   * Update asset
   */
  async update(id: number, data: UpdateAssetData): Promise<Asset> {
    return api.put<Asset>(`/assets/${id}`, data);
  },

  /**
   * Delete asset
   */
  async delete(id: number): Promise<void> {
    return api.delete<void>(`/assets/${id}`);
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

