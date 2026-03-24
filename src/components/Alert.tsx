import type { ReactNode } from 'react';

interface AlertProps {
  children: ReactNode;
  variant?: 'info' | 'success' | 'warning' | 'error';
  title?: string;
  dismissible?: boolean;
  onDismiss?: () => void;
}

const icons = {
  info: (
    <svg className="w-5 h-5 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  success: (
    <svg className="w-5 h-5 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  warning: (
    <svg className="w-5 h-5 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
    </svg>
  ),
  error: (
    <svg className="w-5 h-5 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  )
};

export default function Alert({
  children,
  variant = "info",
  title,
  dismissible = false,
  onDismiss,
}: AlertProps) {
  const variants = {
    info: "bg-blue-50/80 border-blue-500 text-blue-900 dark:bg-blue-950/50 dark:border-blue-700 dark:text-blue-100",
    success: "bg-emerald-50/80 border-emerald-500 text-emerald-900 dark:bg-emerald-950/50 dark:border-emerald-700 dark:text-emerald-100",
    warning: "bg-amber-50/80 border-amber-500 text-amber-900 dark:bg-amber-950/50 dark:border-amber-700 dark:text-amber-100",
    error: "bg-rose-50/80 border-rose-500 text-rose-900 dark:bg-rose-950/50 dark:border-rose-700 dark:text-rose-100",
  };

  const closeButtonColors = {
    info: "text-blue-600 hover:text-blue-900 dark:text-blue-400 dark:hover:text-blue-100",
    success: "text-emerald-600 hover:text-emerald-900 dark:text-emerald-400 dark:hover:text-emerald-100",
    warning: "text-amber-600 hover:text-amber-900 dark:text-amber-400 dark:hover:text-amber-100",
    error: "text-rose-600 hover:text-rose-900 dark:text-rose-400 dark:hover:text-rose-100",
  }

  return (
    <div
      role="alert"
      className={`border-l-4 rounded-xl p-5 shadow-sm backdrop-blur-sm transition-all duration-300 transform hover:-translate-y-0.5 ${variants[variant]}`}
    >
      <div className="flex justify-between items-start gap-3">
        <div className="flex gap-3 items-start flex-grow">
          {icons[variant]}
          <div className="flex-1">
            {title && <h4 className="font-bold mb-1 leading-none tracking-tight">{title}</h4>}
            <div className="text-sm font-medium leading-relaxed opacity-90">{children}</div>
          </div>
        </div>
        
        {dismissible && (
          <button
            onClick={onDismiss}
            className={`p-1 rounded-lg transition-colors hover:bg-black/5 dark:hover:bg-white/10 ${closeButtonColors[variant]}`}
            aria-label="Kapat"
          >
            <svg className="w-5 h-5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        )}
      </div>
    </div>
  );
}
