import React from 'react';
import { cn } from '../../utils/cn';

export function Loader({
  size = 'md',
  className,
  variant = 'primary',
  fullscreen = false
}) {
  const sizes = {
    xs: 'w-4 h-4 border-2',
    sm: 'w-6 h-6 border-2',
    md: 'w-10 h-10 border-3',
    lg: 'w-16 h-16 border-4'
  };

  const variants = {
    primary: 'border-slate-200 border-t-brand-600',
    secondary: 'border-slate-200 border-t-slate-800 dark:border-slate-700 dark:border-t-slate-200',
    white: 'border-white/20 border-t-white'
  };

  const spinner = (
    <div
      className={cn(
        "rounded-full animate-spin border-solid",
        sizes[size],
        variants[variant],
        className
      )}
    />
  );

  if (fullscreen) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-50/80 dark:bg-slate-950/80 backdrop-blur-sm">
        {spinner}
      </div>
    );
  }

  return spinner;
}
