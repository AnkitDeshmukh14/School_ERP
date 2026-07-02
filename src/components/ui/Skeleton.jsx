import React from 'react';
import { cn } from '../../utils/cn';

export function Skeleton({
  className,
  variant = 'text', // text, circle, rect
  ...props
}) {
  return (
    <div
      className={cn(
        "bg-slate-200 dark:bg-slate-800 animate-pulse-slow",
        variant === 'text' && "h-4 w-full rounded-md",
        variant === 'circle' && "h-12 w-12 rounded-full",
        variant === 'rect' && "h-24 w-full rounded-xl",
        className
      )}
      {...props}
    />
  );
}

export function TableSkeleton({ rows = 5, cols = 4 }) {
  return (
    <div className="w-full space-y-4">
      <div className="flex gap-4">
        {[...Array(cols)].map((_, i) => (
          <Skeleton key={i} className="h-6 w-1/4" />
        ))}
      </div>
      <hr className="border-slate-100 dark:border-slate-800" />
      {[...Array(rows)].map((_, rowIndex) => (
        <div key={rowIndex} className="flex gap-4 items-center">
          {[...Array(cols)].map((_, colIndex) => (
            <Skeleton key={colIndex} className="h-5 w-1/4" />
          ))}
        </div>
      ))}
    </div>
  );
}
