/**
 * Sidebar Component
 * Navigation sidebar with nested menu structure (like Vision UI)
 */

import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { Logo } from '../ui/Logo';
import { hasPermission } from '../../lib/permissions';

interface NavItem {
  name: string;
  href?: string;
  icon: React.ReactNode;
  permission?: string; // Permission required to see this item
}

export const navigation: NavItem[] = [
  {
    name: 'Dashboard',
    href: '/dashboard',
    permission: 'view dashboard',
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
      </svg>
    ),
  },
  {
    name: 'Assets',
    href: '/assets',
    permission: 'view assets',
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
      </svg>
    ),
  },
  {
    name: 'Employees',
    href: '/employees',
    permission: 'view employees',
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
      </svg>
    ),
  },
  {
    name: 'Assignments',
    href: '/assignments',
    permission: 'view assignments',
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
      </svg>
    ),
  },
  {
    name: 'Categories',
    href: '/categories',
    permission: 'view categories',
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
      </svg>
    ),
  },
  // Hidden for now
  // {
  //   name: 'Users',
  //   href: '/users',
  //   permission: 'manage permissions',
  //   icon: (
  //     <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
  //       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
  //     </svg>
  //   ),
  // },
  // {
  //   name: 'Roles & Permissions',
  //   href: '/permissions',
  //   permission: 'manage permissions',
  //   icon: (
  //     <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
  //       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
  //     </svg>
  //   ),
  // },
];

function NavItemComponent({ item, user }: { item: NavItem; user: any }) {
  const location = useLocation();
  
  // Check if user is admin
  const isAdmin = user?.roles?.some((role: any) => 
    role.name?.toLowerCase() === 'admin' || 
    role.name?.toLowerCase() === 'administrator'
  ) || false;
  
  // Hide item if it requires permission and user doesn't have it (unless admin)
  if (item.permission && !isAdmin && !hasPermission(user, item.permission)) {
    return null;
  }
  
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

export function Sidebar() {
  const location = useLocation();
  const { user } = useAuth();

  return (
    <div className="hidden lg:flex lg:flex-shrink-0 lg:fixed lg:inset-y-0 lg:left-0 lg:z-30">
      <div className="flex flex-col w-64 h-full">
        <div className="flex flex-col flex-grow bg-gradient-to-b from-air-purple-900 to-air-blue-900 backdrop-blur-sm shadow-2xl border-r border-gray-200/20 pt-5 pb-4 overflow-y-auto">
          {/* Logo */}
          <div className="flex items-center flex-shrink-0 px-6 mb-8">
            <Logo to="/dashboard" size="md" />
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-3 space-y-1">
            {navigation.map((item) => (
              <NavItemComponent key={item.name} item={item} user={user} />
            ))}
          </nav>

          {/* User Info */}
          <div className="flex-shrink-0 flex bg-gradient-to-r from-air-purple-900/50 to-air-blue-900/50 p-4">
            <div className="flex items-center w-full">
              <div className="flex-shrink-0">
                <div className="h-10 w-10 rounded-full bg-air-purple-800/50 flex items-center justify-center border border-air-purple-700/50">
                  <span className="text-air-purple-300 font-semibold text-sm">
                    {user?.name?.charAt(0).toUpperCase() || 'U'}
                  </span>
                </div>
              </div>
              <div className="ml-3 flex-1 min-w-0">
                <p className="text-sm font-medium text-white truncate">{user?.name || 'User'}</p>
                <p className="text-xs text-air-gray-400 truncate">{user?.email || ''}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
