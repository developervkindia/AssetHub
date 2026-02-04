/**
 * Status Badge Component
 * Status badge for displaying asset status
 */

import type { AssetStatus } from '../../types';

interface StatusBadgeProps {
  status: AssetStatus;
  className?: string;
}

export function StatusBadge({ status, className = '' }: StatusBadgeProps) {
  const styles = {
    available: 'bg-emerald-100 text-emerald-800 border-2 border-emerald-400 font-bold shadow-sm',
    assigned: 'bg-indigo-100 text-indigo-800 border-2 border-indigo-400 font-bold shadow-sm',
    maintenance: 'bg-amber-100 text-amber-800 border-2 border-amber-400 font-bold shadow-sm',
  };

  const labels = {
    available: 'Available',
    assigned: 'Assigned',
    maintenance: 'Maintenance',
  };

  const dotColors = {
    available: 'bg-emerald-600',
    assigned: 'bg-indigo-600',
    maintenance: 'bg-amber-600',
  };

  return (
    <span
      className={`inline-flex items-center px-3 py-1 rounded-lg text-xs font-bold ${styles[status]} ${className}`}
    >
      <span className={`w-2 h-2 mr-1.5 ${dotColors[status]} rounded-full`}></span>
      {labels[status]}
    </span>
  );
}

