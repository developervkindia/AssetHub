/**
 * Alert Component
 * Displays success, error, or info messages
 */

interface AlertProps {
  type?: 'success' | 'error' | 'info';
  message: string;
  className?: string;
}

export function Alert({ type = 'info', message, className = '' }: AlertProps) {
  const styles = {
    success: 'bg-emerald-50 border-2 border-emerald-300 text-emerald-900',
    error: 'bg-red-50 border-2 border-red-300 text-red-900',
    info: 'bg-blue-50 border-2 border-blue-300 text-blue-900',
  };

  return (
    <div
      className={`rounded-xl border-2 p-4 shadow-sm ${styles[type]} ${className}`}
      role="alert"
    >
      <p className="text-sm font-bold">{message}</p>
    </div>
  );
}

