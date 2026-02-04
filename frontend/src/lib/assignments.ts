/**
 * Assignments API functions
 * Centralized API calls for assignments
 */

import { api, type ApiError } from './api';
import type { Assignment } from '../types';

export interface AssignAssetData {
  asset_id: number;
  employee_id: number;
  remarks?: string | null;
}

export interface ReturnAssetData {
  assignment_id: number;
  remarks?: string | null;
}

export const assignmentsApi = {
  /**
   * Get all assignments (history)
   */
  async getAll(): Promise<Assignment[]> {
    return api.get<Assignment[]>('/assignments');
  },

  /**
   * Assign an asset to an employee
   */
  async assign(data: AssignAssetData): Promise<Assignment> {
    return api.post<Assignment>('/assignments/assign', data);
  },

  /**
   * Return an assigned asset
   */
  async return(data: ReturnAssetData): Promise<Assignment> {
    return api.post<Assignment>('/assignments/return', data);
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

