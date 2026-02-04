/**
 * Input Component
 * Modern, accessible input with error state
 */

import { type InputHTMLAttributes } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
}

export function Input({
  label,
  error,
  helperText,
  className = '',
  id,
  ...props
}: InputProps) {
  const inputId = id || `input-${Math.random().toString(36).substr(2, 9)}`;

  return (
    <div className="w-full">
      {label && (
        <label
          htmlFor={inputId}
          className="block text-sm font-bold text-gray-800 mb-1.5"
        >
          {label}
        </label>
      )}
      <input
        id={inputId}
        className={`
          w-full px-4 py-3 rounded-xl border-2 transition-all duration-200
          focus:outline-none focus:ring-2 focus:ring-offset-0
          ${error
            ? 'border-red-400 focus:border-red-500 focus:ring-red-500 bg-red-50 text-red-900 font-semibold'
            : 'border-gray-300 focus:ring-air-primary-500/50 bg-white text-gray-900 placeholder-gray-500 focus:border-air-primary-500 focus:bg-white font-medium'
          }
          ${className}
        `}
        {...props}
      />
      {error && (
        <p className="mt-1.5 text-sm text-red-700 font-bold" role="alert">
          {error}
        </p>
      )}
      {helperText && !error && (
        <p className="mt-1.5 text-sm text-gray-600 font-medium">{helperText}</p>
      )}
    </div>
  );
}

