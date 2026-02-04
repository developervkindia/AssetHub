/**
 * Logo Component
 * Modern, beautiful logo for AssetHub
 */

import { Link } from 'react-router-dom';

interface LogoProps {
  className?: string;
  showText?: boolean;
  size?: 'sm' | 'md' | 'lg';
  to?: string;
}

export function Logo({ 
  className = '', 
  showText = true, 
  size = 'md',
  to = '/'
}: LogoProps) {
  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-12 h-12'
  };

  const textSizeClasses = {
    sm: 'text-lg',
    md: 'text-xl',
    lg: 'text-2xl'
  };

  const logoContent = (
    <div className={`flex items-center gap-3 ${className}`}>
      {/* Modern Hub Logo */}
      <svg
        className={`${sizeClasses[size]} flex-shrink-0`}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#6366f1" />
            <stop offset="50%" stopColor="#8b5cf6" />
            <stop offset="100%" stopColor="#a855f7" />
          </linearGradient>
          <linearGradient id="logoGradient2" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#818cf8" />
            <stop offset="100%" stopColor="#6366f1" />
          </linearGradient>
        </defs>
        
        {/* Central Hub Circle */}
        <circle cx="50" cy="50" r="20" fill="url(#logoGradient)" />
        <circle cx="50" cy="50" r="15" fill="url(#logoGradient2)" opacity="0.8" />
        
        {/* Connecting Nodes */}
        <circle cx="20" cy="30" r="8" fill="url(#logoGradient)" />
        <circle cx="80" cy="30" r="8" fill="url(#logoGradient)" />
        <circle cx="20" cy="70" r="8" fill="url(#logoGradient)" />
        <circle cx="80" cy="70" r="8" fill="url(#logoGradient)" />
        
        {/* Connection Lines */}
        <line x1="50" y1="50" x2="20" y2="30" stroke="url(#logoGradient)" strokeWidth="2" opacity="0.6" />
        <line x1="50" y1="50" x2="80" y2="30" stroke="url(#logoGradient)" strokeWidth="2" opacity="0.6" />
        <line x1="50" y1="50" x2="20" y2="70" stroke="url(#logoGradient)" strokeWidth="2" opacity="0.6" />
        <line x1="50" y1="50" x2="80" y2="70" stroke="url(#logoGradient)" strokeWidth="2" opacity="0.6" />
        
        {/* Inner accent */}
        <circle cx="50" cy="50" r="6" fill="white" opacity="0.9" />
      </svg>
      
      {showText && (
        <span className={`font-bold text-white ${textSizeClasses[size]} tracking-tight`}>
          AssetHub
        </span>
      )}
    </div>
  );

  if (to) {
    return (
      <Link to={to} className="hover:opacity-80 transition-opacity duration-300">
        {logoContent}
      </Link>
    );
  }

  return logoContent;
}

