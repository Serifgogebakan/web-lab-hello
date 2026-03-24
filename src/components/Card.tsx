import type { ReactNode } from 'react';

interface CardProps {
  title?: string;
  children: ReactNode;
  image?: string;
  imageAlt?: string;
  imageWidth?: number;
  imageHeight?: number;
  footer?: ReactNode;
  variant?: 'elevated' | 'outlined' | 'filled';
}

export default function Card({
  title,
  children,
  image,
  imageAlt,
  imageWidth,
  imageHeight,
  footer,
  variant = "elevated",
}: CardProps) {
  const variants = {
    elevated: "bg-white/80 dark:bg-gray-800/80 backdrop-blur-md shadow-xl shadow-gray-200/40 dark:shadow-black/40 border border-transparent hover:shadow-2xl hover:-translate-y-1",
    outlined: "bg-transparent border-2 border-gray-200 dark:border-gray-700 hover:border-blue-400 dark:hover:border-blue-500",
    filled: "bg-gray-50 dark:bg-gray-800 border border-transparent hover:bg-gray-100 dark:hover:bg-gray-700/80",
  };

  return (
    <div
      className={`rounded-3xl overflow-hidden transition-all duration-300 flex flex-col h-full ${variants[variant]}`}
    >
      {image && (
        <div className="relative h-56 overflow-hidden">
          <img
            src={image}
            alt={imageAlt || ""}
            width={imageWidth}
            height={imageHeight}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 transition-opacity duration-300 hover:opacity-100"></div>
        </div>
      )}
      <div className="p-6 md:p-8 flex-grow flex flex-col">
        {title && (
          <h3 className="text-xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 dark:from-white dark:to-gray-300 bg-clip-text text-transparent mb-3">
            {title}
          </h3>
        )}
        <div className="text-gray-600 dark:text-gray-400 leading-relaxed font-medium flex-grow">
          {children}
        </div>
      </div>
      {footer && (
        <div className="px-6 py-4 md:px-8 bg-gray-50/50 dark:bg-gray-900/50 border-t border-gray-100 dark:border-gray-800 mt-auto">
          {footer}
        </div>
      )}
    </div>
  );
}
