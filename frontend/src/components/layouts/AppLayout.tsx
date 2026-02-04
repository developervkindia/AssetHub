/**
 * App Layout
 * Layout for protected app pages with sidebar, header, and breadcrumbs
 * Softer contrast for internal pages
 */

import { useState, type ReactNode } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { Sidebar, navigation } from './Sidebar';
import { Breadcrumbs } from '../ui/Breadcrumbs';
import { Logo } from '../ui/Logo';

interface AppLayoutProps {
  children: ReactNode;
  breadcrumbs?: Array<{ label: string; href?: string }>;
  title?: string;
  actions?: ReactNode;
}

export function AppLayout({ children, breadcrumbs, title, actions }: AppLayoutProps) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  // Auto-generate breadcrumbs from path if not provided
  const defaultBreadcrumbs = breadcrumbs || [
    { label: 'Dashboard', href: '/dashboard' },
    ...location.pathname
      .split('/')
      .filter(Boolean)
      .slice(1)
      .map((segment, index, array) => ({
        label: segment.charAt(0).toUpperCase() + segment.slice(1),
        href: index === array.length - 1 ? undefined : `/${array.slice(0, index + 1).join('/')}`,
      })),
  ];

  return (
    <div className="min-h-screen bg-air-blue-900 flex app-layout">
      {/* Sidebar */}
      <Sidebar />

      {/* Mobile sidebar overlay */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 z-40 bg-air-blue-900/80 backdrop-blur-sm lg:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden lg:ml-64">
        {/* Top Header */}
        <header className="fixed top-0 right-0 left-0 lg:left-64 z-20 shadow-lg" style={{ backgroundColor: '#141a34' }}>
          <div className="px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              {/* Mobile menu button */}
              <button
                className="lg:hidden p-2 text-air-gray-400 hover:text-air-gray-300 transition-colors"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              >
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  {isMobileMenuOpen ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </button>

              {/* Breadcrumbs */}
              <div className="flex-1 lg:ml-0">
                <Breadcrumbs items={defaultBreadcrumbs} />
              </div>

              {/* Right side actions */}
              <div className="flex items-center gap-3">
                {/* Search */}
                <div className="hidden md:flex items-center">
                  <div className="relative">
                    <input
                      type="text"
                      placeholder="Type here..."
                      className="w-64 px-4 py-2 pl-10 text-sm bg-white rounded-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-air-purple-500/50 shadow-sm"
                    />
                    <svg
                      className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-500"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  </div>
                </div>

                {actions}
                
                {/* Notifications */}
                <button className="p-2 text-air-gray-400 hover:text-air-gray-300 hover:bg-air-blue-800/30 rounded-lg transition-all duration-200 relative">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                  </svg>
                  <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
                </button>

                {/* Settings */}
                <button className="p-2 text-air-gray-400 hover:text-air-gray-300 hover:bg-air-blue-800/30 rounded-lg transition-all duration-200">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </button>

                {/* User Menu */}
                <div className="hidden sm:flex items-center gap-3 pl-3">
                  <div className="flex items-center gap-3">
                    <div className="h-8 w-8 rounded-full bg-white/20 flex items-center justify-center border border-white/30">
                      <span className="text-white font-semibold text-xs">
                        {user?.name?.charAt(0).toUpperCase() || 'U'}
                      </span>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-white">{user?.name}</p>
                      <p className="text-xs text-air-gray-400">{user?.email}</p>
                    </div>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="p-2 text-air-gray-400 hover:text-air-gray-300 hover:bg-air-blue-800/30 rounded-lg transition-all duration-200"
                    title="Logout"
                  >
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Main content area */}
        <main className="flex-1 overflow-y-auto bg-gradient-to-br from-gray-50 to-blue-50/30 pt-16">
          <div className="px-4 sm:px-6 lg:px-8 py-6">
            {/* Page Title (optional) */}
            {title && (
              <div className="mb-6">
                <h1 className="text-3xl font-semibold text-gray-800">{title}</h1>
              </div>
            )}
            {children}
          </div>
        </main>
      </div>

      {/* Mobile Sidebar */}
      {isMobileMenuOpen && (
        <div className="fixed inset-y-0 left-0 z-50 w-64 bg-gradient-to-b from-air-purple-900 to-air-blue-900 backdrop-blur-md shadow-2xl lg:hidden overflow-y-auto">
          <div className="flex flex-col h-full">
            <div className="flex items-center justify-between p-4 bg-gradient-to-r from-air-purple-900/50 to-air-blue-900/50">
              <Logo to="/dashboard" size="md" />
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-air-gray-300 hover:text-white"
              >
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <nav className="flex-1 px-3 py-4 space-y-1">
              {navigation.map((item) => (
                <NavItemComponent key={item.name} item={item} />
              ))}
            </nav>
            <div className="p-4 bg-gradient-to-r from-air-purple-900/50 to-air-blue-900/50">
              <div className="flex items-center">
                <div className="h-10 w-10 rounded-full bg-air-purple-800/50 flex items-center justify-center border border-air-purple-700/50">
                  <span className="text-air-purple-300 font-semibold text-sm">
                    {user?.name?.charAt(0).toUpperCase() || 'U'}
                  </span>
                </div>
                <div className="ml-3 flex-1 min-w-0">
                  <p className="text-sm font-medium text-white truncate">{user?.name || 'User'}</p>
                  <p className="text-xs text-air-gray-400 truncate">{user?.email || ''}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// Mobile navigation component (reused from Sidebar)
function NavItemComponent({ item }: { item: any }) {
  const location = useLocation();
  const isActive = item.href 
    ? (location.pathname === item.href || location.pathname.startsWith(item.href + '/'))
    : false;

  return (
    <Link
      to={item.href || '#'}
      className={`
        flex items-center px-3 py-2.5 text-sm font-medium rounded-lg transition-all duration-200
        ${
          isActive
            ? 'bg-air-purple-600 text-white'
            : 'text-air-gray-300 hover:bg-air-purple-800/50 hover:text-white'
        }
      `}
    >
      <span className={`mr-3 ${isActive ? 'text-white' : 'text-air-gray-400'}`}>
        {item.icon}
      </span>
      {item.name}
    </Link>
  );
}
