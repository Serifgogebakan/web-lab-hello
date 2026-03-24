import type { InputHTMLAttributes } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helpText?: string;
  id: string;
}

export default function Input({
  label,
  type = "text",
  error,
  helpText,
  id,
  ...props
}: InputProps) {
  return (
    <div className="space-y-1.5">
      {label && (
        <label
          htmlFor={id}
          className="block text-sm font-medium text-gray-700 dark:text-gray-300"
        >
          {label}
        </label>
      )}
      <input
        id={id}
        type={type}
        className={`w-full px-4 py-2.5 rounded-xl border transition-all duration-200 focus:outline-none focus:ring-2 dark:text-gray-100 ${
          error
            ? "border-red-400 focus:ring-red-500/30 bg-red-50/50 dark:bg-red-950/20"
            : "border-gray-300 dark:border-gray-600 focus:ring-blue-500/30 focus:border-blue-500"
        } ${
          props.disabled
            ? "bg-gray-100 dark:bg-gray-800 cursor-not-allowed opacity-60"
            : "bg-white dark:bg-gray-800/80"
        }`}
        aria-describedby={
          error ? `${id}-error` : helpText ? `${id}-help` : undefined
        }
        {...props}
      />
      {error && (
        <p
          id={`${id}-error`}
          role="alert"
          className="text-sm text-red-500 dark:text-red-400 flex items-center gap-1"
        >
          <span>⚠</span> {error}
        </p>
      )}
      {helpText && !error && (
        <p
          id={`${id}-help`}
          className="text-sm text-gray-400 dark:text-gray-500"
        >
          {helpText}
        </p>
      )}
    </div>
  );
}
