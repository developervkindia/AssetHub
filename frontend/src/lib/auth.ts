/**
 * Authentication API functions
 * Centralized auth API calls
 */

import { api, type ApiError } from './api';

export interface Permission {
  id: number;
  name: string;
  guard_name: string;
}

export interface Role {
  id: number;
  name: string;
  guard_name: string;
  permissions?: Permission[];
}

export interface User {
  id: number;
  name: string;
  email: string;
  roles?: Role[];
  permissions?: Permission[];
  email_verified_at?: string;
  created_at?: string;
  updated_at?: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
  remember?: boolean;
}

export interface RegisterData {
  name: string;
  email: string;
  password: string;
  password_confirmation: string;
}

export interface ForgotPasswordData {
  email: string;
}

export interface ResetPasswordData {
  email: string;
  password: string;
  password_confirmation: string;
  token: string;
}

export interface AuthResponse {
  user: User;
}

export interface StatusResponse {
  status: string;
  message?: string;
}

export const authApi = {
  /**
   * Get current authenticated user
   */
  async getUser(): Promise<User> {
    const response = await api.get<{ data?: User; user?: User }>('/user');
    return (response as any).user || (response as any).data || response;
  },

  /**
   * Login user
   */
  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    return api.post<AuthResponse>('/login', credentials);
  },

  /**
   * Register new user
   */
  async register(data: RegisterData): Promise<AuthResponse> {
    return api.post<AuthResponse>('/register', data);
  },

  /**
   * Logout user
   */
  async logout(): Promise<StatusResponse> {
    return api.post<StatusResponse>('/logout');
  },

  /**
   * Request password reset
   */
  async forgotPassword(data: ForgotPasswordData): Promise<StatusResponse> {
    return api.post<StatusResponse>('/forgot-password', data);
  },

  /**
   * Reset password
   */
  async resetPassword(data: ResetPasswordData): Promise<StatusResponse> {
    return api.post<StatusResponse>('/reset-password', data);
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

