/**
 * Users API functions
 * Centralized API calls for user management
 */

import { api, type ApiError } from './api';
import type { User, Role, Permission } from './auth';

export interface CreateUserData {
  name: string;
  email: string;
  password: string;
  password_confirmation: string;
  role?: string;
}

export interface UpdateUserData {
  name?: string;
  email?: string;
  password?: string;
  password_confirmation?: string;
  role?: string;
}

export interface UserWithRoles extends User {
  roles?: Role[];
  permissions?: Permission[];
}

export const usersApi = {
  /**
   * Get all users
   */
  async getAll(): Promise<UserWithRoles[]> {
    return api.get<UserWithRoles[]>('/users');
  },

  /**
   * Get a single user
   */
  async get(id: number): Promise<UserWithRoles> {
    return api.get<UserWithRoles>(`/users/${id}`);
  },

  /**
   * Create a new user
   */
  async create(data: CreateUserData): Promise<UserWithRoles> {
    return api.post<UserWithRoles>('/users', data);
  },

  /**
   * Update a user
   */
  async update(id: number, data: UpdateUserData): Promise<UserWithRoles> {
    return api.put<UserWithRoles>(`/users/${id}`, data);
  },

  /**
   * Delete a user
   */
  async delete(id: number): Promise<void> {
    return api.delete(`/users/${id}`);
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

