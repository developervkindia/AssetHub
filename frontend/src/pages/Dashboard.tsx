/**
 * Dashboard Page
 * Main dashboard with statistics and overview
 * Read-only dashboard with real-time data
 */

import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { AppLayout } from '../components/layouts/AppLayout';
import { AssignmentStatusBadge } from '../components/ui/AssignmentStatusBadge';
import { dashboardApi, type DashboardData } from '../lib/dashboard';
import type { Assignment } from '../types';
import { PieChart } from '../components/charts/PieChart';
import { BarChart } from '../components/charts/BarChart';
import { LineChart } from '../components/charts/LineChart';

export function Dashboard() {
  const [dashboardData, setDashboardData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await dashboardApi.getDashboard();
      setDashboardData(data);
    } catch (err) {
      setError('Failed to load dashboard data');
      console.error('Dashboard error:', err);
    } finally {
      setLoading(false);
    }
  };

  const statCards = [
    {
      title: 'Total Assets',
      value: dashboardData?.total_assets ?? 0,
      subtitle: 'All registered assets',
      icon: (
        <svg className="w-6 h-6 text-air-primary-700" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
        </svg>
      ),
      href: '/assets',
    },
    {
      title: 'Available Assets',
      value: dashboardData?.available_assets ?? 0,
      subtitle: 'Ready to assign',
      icon: (
        <svg className="w-6 h-6 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      href: '/assets',
    },
    {
      title: 'Assigned Assets',
      value: dashboardData?.assigned_assets ?? 0,
      subtitle: 'Currently in use',
      icon: (
        <svg className="w-6 h-6 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
        </svg>
      ),
      href: '/assignments',
    },
    {
      title: 'Under Maintenance',
      value: dashboardData?.maintenance_assets ?? 0,
      subtitle: 'Requires attention',
      icon: (
        <svg className="w-6 h-6 text-amber-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
      href: '/assets',
    },
    {
      title: 'Total Employees',
      value: dashboardData?.total_employees ?? 0,
      subtitle: 'All registered employees',
      icon: (
        <svg className="w-6 h-6 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
        </svg>
      ),
      href: '/employees',
    },
  ];

  return (
    <AppLayout
      title="Dashboard"
      breadcrumbs={[{ label: 'Dashboard' }]}
    >
      <div className="space-y-6">
        {/* Error State */}
        {error && (
          <div className="bg-red-50 border-2 border-red-300 rounded-xl p-4 shadow-sm">
            <p className="text-red-900 text-sm font-semibold">{error}</p>
          </div>
        )}

        {/* Loading State */}
        {loading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4, 5].map((i) => (
              <div
                key={i}
                className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 animate-pulse"
              >
                <div className="h-12 bg-gray-200 rounded-lg mb-4"></div>
                <div className="h-8 bg-gray-200 rounded mb-2"></div>
                <div className="h-4 bg-gray-200 rounded w-2/3"></div>
              </div>
            ))}
          </div>
        )}

        {/* Statistics Grid */}
        {!loading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {statCards.map((card, index) => (
              <Link
                key={index}
                to={card.href || '#'}
                className="group rounded-2xl p-6 shadow-xl hover:shadow-2xl hover:scale-[1.02] transition-all duration-300 border border-gray-600/30 relative overflow-hidden"
                style={{ backgroundColor: '#334155' }}
              >
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-3 bg-white/10 rounded-xl group-hover:bg-white/20 transition-all duration-300 shadow-lg">
                      {card.icon}
                    </div>
                  </div>
                  <div className="text-3xl font-bold text-white mb-1">{card.value}</div>
                  <div className="text-sm font-semibold text-gray-300">{card.title}</div>
                  {card.subtitle && (
                    <div className="text-xs text-gray-400 mt-1 font-medium">{card.subtitle}</div>
                  )}
                </div>
              </Link>
            ))}
          </div>
        )}

        {/* Charts Section */}
        {!loading && dashboardData && (
          <div className="grid lg:grid-cols-2 gap-6">
            {/* Asset Distribution Pie Chart */}
            <div className="rounded-2xl shadow-xl p-6 border border-gray-600/30 relative overflow-hidden hover:shadow-2xl transition-all duration-300" style={{ backgroundColor: '#334155' }}>
              <div className="relative z-10">
                <h2 className="text-xl font-bold text-white mb-6">Asset Distribution</h2>
                <PieChart
                  data={[
                    {
                      label: 'Available',
                      value: dashboardData.available_assets,
                      color: '#10b981',
                    },
                    {
                      label: 'Assigned',
                      value: dashboardData.assigned_assets,
                      color: '#6366f1',
                    },
                    {
                      label: 'Maintenance',
                      value: dashboardData.maintenance_assets,
                      color: '#f59e0b',
                    },
                  ].filter((item) => item.value > 0)}
                  size={220}
                  showLegend={true}
                />
              </div>
            </div>

            {/* Assignment Trends */}
            <div className="rounded-2xl shadow-xl p-6 border border-gray-600/30 relative overflow-hidden hover:shadow-2xl transition-all duration-300" style={{ backgroundColor: '#334155' }}>
              <div className="relative z-10">
                <h2 className="text-xl font-bold text-white mb-6">Assignment Overview</h2>
                <BarChart
                  data={[
                    { label: 'Active', value: dashboardData.active_assignments, color: '#6366f1' },
                    { label: 'Total', value: dashboardData.recent_assignments?.length || 0, color: '#8b5cf6' },
                  ]}
                  height={200}
                />
              </div>
            </div>
          </div>
        )}

        {/* Main Content Grid */}
        {!loading && (
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Recent Assignments - Takes 2 columns */}
            <div className="lg:col-span-2 rounded-2xl shadow-xl p-6 border border-gray-600/30" style={{ backgroundColor: '#334155' }}>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-white">Recent Activity</h2>
                <Link
                  to="/assignments"
                  className="text-sm transition-colors font-semibold underline decoration-2 underline-offset-2 hover:opacity-80 text-gray-300"
                >
                  View all
                </Link>
              </div>
              {dashboardData?.recent_assignments && dashboardData.recent_assignments.length > 0 ? (
                <div className="space-y-3">
                  {dashboardData.recent_assignments.slice(0, 5).map((assignment: Assignment) => (
                    <div
                      key={assignment.id}
                      className="flex items-center justify-between p-4 bg-white/5 rounded-xl hover:bg-white/10 transition-all duration-200 border border-gray-600/30 shadow-sm"
                    >
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <div className="font-bold text-white">
                            {assignment.asset?.asset_name || 'Unknown Asset'}
                          </div>
                          <AssignmentStatusBadge isActive={!assignment.returned_at} />
                        </div>
                        <div className="text-sm text-gray-300 font-medium">
                          Assigned to <span className="font-bold text-white">{assignment.employee?.name || 'Unknown Employee'}</span>
                        </div>
                        <div className="text-xs text-gray-400 mt-1 font-medium">
                          {assignment.assigned_at
                            ? new Date(assignment.assigned_at).toLocaleString()
                            : 'N/A'}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 text-gray-300">
                  <svg className="w-12 h-12 mx-auto mb-3 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                  <p className="text-sm font-bold text-gray-400">No recent assignments</p>
                </div>
              )}
            </div>

            {/* Quick Actions - Takes 1 column */}
            <div className="rounded-2xl shadow-xl p-6 border border-gray-600/30" style={{ backgroundColor: '#334155' }}>
              <h2 className="text-xl font-bold text-white mb-6">Quick Actions</h2>
              <div className="space-y-3">
                <Link
                  to="/assets"
                  className="block w-full px-4 py-3 text-white rounded-xl transition-all duration-200 text-center font-bold shadow-md hover:shadow-lg hover:opacity-90"
                  style={{ backgroundColor: '#334155' }}
                >
                  Add New Asset
                </Link>
                <Link
                  to="/assignments"
                  className="block w-full px-4 py-3 text-white rounded-xl transition-all duration-200 text-center font-bold shadow-sm hover:shadow-md hover:opacity-90"
                  style={{ backgroundColor: '#334155' }}
                >
                  Assign Asset
                </Link>
                <Link
                  to="/employees"
                  className="block w-full px-4 py-3 text-white rounded-xl transition-all duration-200 text-center font-bold shadow-sm hover:shadow-md hover:opacity-90"
                  style={{ backgroundColor: '#334155' }}
                >
                  Add Employee
                </Link>
                <Link
                  to="/categories"
                  className="block w-full px-4 py-3 text-white rounded-xl transition-all duration-200 text-center font-bold shadow-sm hover:shadow-md hover:opacity-90"
                  style={{ backgroundColor: '#334155' }}
                >
                  Manage Categories
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* Additional Stats Section */}
        {!loading && dashboardData && (
          <div className="grid md:grid-cols-3 gap-6">
            {/* Utilization Rate */}
            <div className="rounded-2xl shadow-xl p-6 border border-gray-600/30 relative overflow-hidden hover:shadow-2xl transition-all duration-300" style={{ backgroundColor: '#334155' }}>
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-bold text-white">Utilization Rate</h3>
                  <svg className="w-8 h-8 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                </div>
                <div className="text-4xl font-bold text-white mb-2">
                  {dashboardData.total_assets > 0
                    ? Math.round((dashboardData.assigned_assets / dashboardData.total_assets) * 100)
                    : 0}%
                </div>
                <p className="text-sm text-air-gray-300 font-medium">
                  {dashboardData.assigned_assets} of {dashboardData.total_assets} assets in use
                </p>
              </div>
            </div>

            {/* Active Assignments */}
            <div className="rounded-2xl shadow-xl p-6 border border-gray-600/30 relative overflow-hidden hover:shadow-2xl transition-all duration-300" style={{ backgroundColor: '#334155' }}>
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-bold text-white">Active Assignments</h3>
                  <svg className="w-8 h-8 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                </div>
                <div className="text-4xl font-bold text-white mb-2">
                  {dashboardData.active_assignments}
                </div>
                <p className="text-sm text-air-gray-300 font-medium">Currently active</p>
              </div>
            </div>

            {/* Maintenance Alerts */}
            <div className="rounded-2xl shadow-xl p-6 border border-gray-600/30 relative overflow-hidden hover:shadow-2xl transition-all duration-300" style={{ backgroundColor: '#334155' }}>
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-bold text-white">Maintenance</h3>
                  <svg className="w-8 h-8 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                </div>
                <div className="text-4xl font-bold text-white mb-2">
                  {dashboardData.maintenance_assets}
                </div>
                <p className="text-sm text-air-gray-300 font-medium">Requires attention</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
