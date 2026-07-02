import React from 'react';
import { cn } from '../../utils/cn';

export const Switch = React.forwardRef(({
  className,
  label,
  checked,
  onChange,
  id,
  ...props
}, ref) => {
  const switchId = id || `switch-${Math.random().toString(36).substr(2, 9)}`;

  return (
    <label htmlFor={switchId} className="inline-flex items-center gap-3 cursor-pointer select-none">
      <div className="relative">
        <input
          id={switchId}
          type="checkbox"
          ref={ref}
          checked={checked}
          onChange={onChange}
          className="sr-only peer"
          {...props}
        />
        <div className={cn(
          "w-10 h-6 bg-slate-200 dark:bg-slate-800 peer-focus:outline-none rounded-full transition-colors duration-200",
          "peer-checked:bg-brand-600"
        )}></div>
        <div className={cn(
          "absolute left-0.5 top-0.5 bg-white dark:bg-slate-200 w-5 h-5 rounded-full shadow-md transition-transform duration-200",
          "peer-checked:translate-x-4"
        )}></div>
      </div>
      {label && (
        <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
          {label}
        </span>
      )}
    </label>
  );
});

Switch.displayName = 'Switch';
