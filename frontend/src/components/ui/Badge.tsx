/**
 * Badge Component
 * Status badge for displaying employee status
 */

interface BadgeProps {
  status: 'active' | 'inactive';
  className?: string;
}

export function Badge({ status, className = '' }: BadgeProps) {
  const styles = {
    active: 'bg-emerald-100 text-emerald-800 border-2 border-emerald-300 font-semibold shadow-sm',
    inactive: 'bg-slate-200 text-slate-700 border-2 border-slate-300 font-semibold shadow-sm',
  };

  return (
    <span
      className={`inline-flex items-center px-3 py-1 rounded-lg text-xs font-bold ${styles[status]} ${className}`}
    >
      {status === 'active' ? (
        <>
          <span className="w-2 h-2 mr-1.5 bg-emerald-600 rounded-full"></span>
          Active
        </>
      ) : (
        <>
          <span className="w-2 h-2 mr-1.5 bg-slate-500 rounded-full"></span>
          Inactive
        </>
      )}
    </span>
  );
}

