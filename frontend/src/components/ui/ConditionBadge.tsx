/**
 * Condition Badge Component
 * Status badge for displaying asset condition
 */

import type { AssetCondition } from '../../types';

interface ConditionBadgeProps {
  condition: AssetCondition;
  className?: string;
}

export function ConditionBadge({ condition, className = '' }: ConditionBadgeProps) {
  const styles = {
    new: 'bg-emerald-100 text-emerald-800 border-2 border-emerald-400 font-bold shadow-sm',
    good: 'bg-blue-100 text-blue-800 border-2 border-blue-400 font-bold shadow-sm',
    repair: 'bg-amber-100 text-amber-800 border-2 border-amber-400 font-bold shadow-sm',
    damaged: 'bg-red-100 text-red-800 border-2 border-red-400 font-bold shadow-sm',
  };

  const labels = {
    new: 'New',
    good: 'Good',
    repair: 'Repair',
    damaged: 'Damaged',
  };

  const dotColors = {
    new: 'bg-emerald-600',
    good: 'bg-blue-600',
    repair: 'bg-amber-600',
    damaged: 'bg-red-600',
  };

  return (
    <span
      className={`inline-flex items-center px-3 py-1 rounded-lg text-xs font-bold ${styles[condition]} ${className}`}
    >
      <span className={`w-2 h-2 mr-1.5 ${dotColors[condition]} rounded-full`}></span>
      {labels[condition]}
    </span>
  );
}

