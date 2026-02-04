/**
 * Assignment Status Badge Component
 * Status badge for displaying assignment status (Active/Returned)
 */

interface AssignmentStatusBadgeProps {
  isActive: boolean;
  className?: string;
}

export function AssignmentStatusBadge({ isActive, className = '' }: AssignmentStatusBadgeProps) {
  if (isActive) {
    return (
      <span
        className={`inline-flex items-center px-3 py-1 rounded-lg text-xs font-bold bg-indigo-100 text-indigo-800 border-2 border-indigo-400 shadow-sm ${className}`}
      >
        <span className="w-2 h-2 mr-1.5 bg-indigo-600 rounded-full"></span>
        Active
      </span>
    );
  }

  return (
    <span
      className={`inline-flex items-center px-3 py-1 rounded-lg text-xs font-bold bg-slate-200 text-slate-700 border-2 border-slate-400 shadow-sm ${className}`}
    >
      <span className="w-2 h-2 mr-1.5 bg-slate-500 rounded-full"></span>
      Returned
    </span>
  );
}

