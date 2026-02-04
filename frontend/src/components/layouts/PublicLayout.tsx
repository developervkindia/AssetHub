/**
 * Public Layout
 * Layout for public pages (landing, auth)
 */

import { type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { Button } from '../ui/Button';
import { Logo } from '../ui/Logo';

interface PublicLayoutProps {
  children: ReactNode;
  showNav?: boolean;
}

export function PublicLayout({ children, showNav = true }: PublicLayoutProps) {
  const { authenticated } = useAuth();

  return (
    <div className="min-h-screen bg-gray-50">
      {showNav && (
        <nav className="bg-white/80 backdrop-blur-md border-b border-gray-200 sticky top-0 z-50">
          <div className="container mx-auto px-4 py-4">
            <div className="flex justify-between items-center">
              <Logo to="/" size="lg" className="text-gray-900" />
              <div className="flex gap-3">
                {authenticated ? (
                  <Link to="/dashboard">
                    <Button variant="primary">Go to Dashboard</Button>
                  </Link>
                ) : (
                  <>
                    <Link to="/login">
                      <Button variant="ghost">Sign in</Button>
                    </Link>
                    <Link to="/register">
                      <Button variant="primary">Get started</Button>
                    </Link>
                  </>
                )}
              </div>
            </div>
          </div>
        </nav>
      )}
      <main>{children}</main>
    </div>
  );
}

