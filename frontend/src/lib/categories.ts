/**
 * Categories API functions
 * Centralized API calls for asset categories
 */

import { api, type ApiError } from './api';

export interface AssetCategory {
  id: number;
  name: string;
  description: string | null;
  created_at?: string;
  updated_at?: string;
}

export interface CreateCategoryData {
  name: string;
  description?: string | null;
}

export interface UpdateCategoryData {
  name: string;
  description?: string | null;
}

export const categoriesApi = {
  /**
   * Get all categories
   */
  async getAll(): Promise<AssetCategory[]> {
    return api.get<AssetCategory[]>('/categories');
  },

  /**
   * Get single category
   */
  async getOne(id: number): Promise<AssetCategory> {
    return api.get<AssetCategory>(`/categories/${id}`);
  },

  /**
   * Create category
   */
  async create(data: CreateCategoryData): Promise<AssetCategory> {
    return api.post<AssetCategory>('/categories', data);
  },

  /**
   * Update category
   */
  async update(id: number, data: UpdateCategoryData): Promise<AssetCategory> {
    return api.put<AssetCategory>(`/categories/${id}`, data);
  },

  /**
   * Delete category
   */
  async delete(id: number): Promise<void> {
    return api.delete<void>(`/categories/${id}`);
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

