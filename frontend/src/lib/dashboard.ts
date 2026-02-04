/**
 * Dashboard API functions
 * Centralized API calls for dashboard data
 */

import { api } from './api';
import type { Assignment } from '../types';

export interface DashboardData {
  total_assets: number;
  available_assets: number;
  assigned_assets: number;
  maintenance_assets: number;
  total_employees: number;
  active_assignments: number;
  recent_assignments: Assignment[];
}

export const dashboardApi = {
  /**
   * Get dashboard statistics and recent activity
   */
  async getDashboard(): Promise<DashboardData> {
    return api.get<DashboardData>('/dashboard');
  },
};

