/**
 * Employees API functions
 * Centralized API calls for employees
 */

import { api, type ApiError } from './api';

export interface Employee {
  id: number;
  name: string;
  email: string;
  department: string;
  designation: string | null;
  status: 'active' | 'inactive';
  created_at?: string;
  updated_at?: string;
}

export interface CreateEmployeeData {
  name: string;
  email: string;
  department: string;
  designation?: string | null;
  status: 'active' | 'inactive';
}

export interface UpdateEmployeeData {
  name: string;
  email: string;
  department: string;
  designation?: string | null;
  status: 'active' | 'inactive';
}

export const employeesApi = {
  /**
   * Get all employees
   */
  async getAll(): Promise<Employee[]> {
    return api.get<Employee[]>('/employees');
  },

  /**
   * Get single employee
   */
  async getOne(id: number): Promise<Employee> {
    return api.get<Employee>(`/employees/${id}`);
  },

  /**
   * Create employee
   */
  async create(data: CreateEmployeeData): Promise<Employee> {
    return api.post<Employee>('/employees', data);
  },

  /**
   * Update employee
   */
  async update(id: number, data: UpdateEmployeeData): Promise<Employee> {
    return api.put<Employee>(`/employees/${id}`, data);
  },

  /**
   * Delete employee
   */
  async delete(id: number): Promise<void> {
    return api.delete<void>(`/employees/${id}`);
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

