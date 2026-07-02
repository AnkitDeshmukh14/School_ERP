import React, { useState } from 'react';
import { cn } from '../../utils/cn';
import { IoEyeOffOutline, IoEyeOutline, IoCalendarOutline } from 'react-icons/io5';

export const Input = React.forwardRef(({
  className,
  type = 'text',
  label,
  error,
  leftIcon,
  rightIcon,
  helperText,
  id,
  ...props
}, ref) => {
  const [showPassword, setShowPassword] = useState(false);
  const inputId = id || `input-${Math.random().toString(36).substr(2, 9)}`;
  const isPassword = type === 'password';
  const isDate = type === 'date';
  const resolvedType = isPassword && showPassword ? 'text' : type;
  
  const resolvedRightIcon = rightIcon || (isDate ? <IoCalendarOutline size={18} /> : null);

  return (
    <div className="w-full flex flex-col gap-1.5">
      {label && (
        <label htmlFor={inputId} className="text-xs font-semibold text-slate-700 dark:text-slate-300 tracking-wide uppercase">
          {label}
        </label>
      )}
      
      <div className="relative flex items-center">
        {leftIcon && (
          <div className="absolute left-3.5 text-slate-400 dark:text-slate-500 pointer-events-none flex items-center justify-center">
            {leftIcon}
          </div>
        )}
        
        <input
          id={inputId}
          ref={ref}
          type={resolvedType}
          className={cn(
            "w-full px-4 py-2.5 rounded-xl border bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm transition-all duration-200 outline-none text-sm text-slate-800 dark:text-slate-100",
            "border-slate-200 dark:border-slate-800 focus:border-brand-500 dark:focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20",
            leftIcon ? "pl-11" : "",
            isPassword || resolvedRightIcon ? "pr-11" : "",
            error ? "border-rose-500 focus:border-rose-500 focus:ring-rose-500/20" : "",
            isDate ? "cursor-pointer" : "",
            className
          )}
          onClick={(e) => {
            if (isDate && typeof e.target.showPicker === 'function') {
              try {
                e.target.showPicker();
              } catch (err) {
                console.error("showPicker failed:", err);
              }
            }
            if (props.onClick) props.onClick(e);
          }}
          {...props}
        />

        {isPassword ? (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors flex items-center justify-center cursor-pointer"
          >
            {showPassword ? <IoEyeOffOutline size={18} /> : <IoEyeOutline size={18} />}
          </button>
        ) : resolvedRightIcon ? (
          <div className="absolute right-3.5 text-slate-400 dark:text-slate-500 flex items-center justify-center pointer-events-none">
            {resolvedRightIcon}
          </div>
        ) : null}
      </div>

      {error && (
        <span className="text-xs text-rose-500 font-medium mt-0.5 animate-fadeIn">
          {error}
        </span>
      )}
      
      {!error && helperText && (
        <span className="text-xs text-slate-400 dark:text-slate-500">
          {helperText}
        </span>
      )}
    </div>
  );
});

Input.displayName = 'Input';
