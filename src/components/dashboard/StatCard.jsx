import React from 'react';
import { motion } from 'framer-motion';
import { IoTrendingUpOutline, IoTrendingDownOutline } from 'react-icons/io5';
import { cn } from '../../utils/cn';

export function StatCard({
  title,
  value,
  icon: Icon,
  trend,
  trendType = 'up', // up | down | neutral
  description,
  variant = 'glass', // glass | primary | success | info | warning
  className
}) {
  const variants = {
    glass: 'glass-card border border-slate-200/50 dark:border-slate-800/80 text-slate-800 dark:text-slate-100',
    primary: 'gradient-card-primary text-white',
    success: 'gradient-card-success text-white',
    info: 'gradient-card-info text-white',
    warning: 'gradient-card-warning text-white'
  };

  const isUp = trendType === 'up';
  const isDown = trendType === 'down';

  return (
    <motion.div
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className={cn(
        "p-6 rounded-2xl flex items-center justify-between gap-4 select-none relative overflow-hidden",
        variants[variant],
        className
      )}
    >
      {/* Dynamic background shapes for premium look */}
      {variant !== 'glass' && (
        <div className="absolute right-0 bottom-0 w-24 h-24 bg-white/5 rounded-full blur-xl translate-x-4 translate-y-4" />
      )}

      {/* Metric Labels */}
      <div className="flex flex-col gap-1 relative z-10">
        <span className={cn(
          "text-xs font-bold uppercase tracking-wider",
          variant === 'glass' ? "text-slate-500 dark:text-slate-400" : "text-white/70"
        )}>
          {title}
        </span>
        <span className="text-2xl font-black font-heading leading-tight tracking-tight">
          {value}
        </span>
        
        {/* Trend Indicator */}
        {(trend || description) && (
          <div className="flex items-center gap-1.5 mt-1.5">
            {trend && (
              <span className={cn(
                "inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full text-[10px] font-bold",
                variant === 'glass'
                  ? isUp 
                    ? "bg-emerald-50 text-emerald-600 dark:bg-emerald-950/20 dark:text-emerald-400" 
                    : isDown 
                      ? "bg-rose-50 text-rose-600 dark:bg-rose-950/20 dark:text-rose-400"
                      : "bg-slate-50 text-slate-600 dark:bg-slate-800 dark:text-slate-300"
                  : "bg-white/20 text-white"
              )}>
                {isUp && <IoTrendingUpOutline size={12} />}
                {isDown && <IoTrendingDownOutline size={12} />}
                {trend}
              </span>
            )}
            {description && (
              <span className={cn(
                "text-[10px] font-semibold",
                variant === 'glass' ? "text-slate-500 dark:text-slate-400" : "text-white/60"
              )}>
                {description}
              </span>
            )}
          </div>
        )}
      </div>

      {/* Icon Area */}
      {Icon && (
        <div className={cn(
          "h-12 w-12 rounded-xl flex items-center justify-center shadow-sm relative z-10",
          variant === 'glass' 
            ? "bg-brand-50 text-brand-600 dark:bg-brand-950/30 dark:text-brand-400" 
            : "bg-white/10 text-white"
        )}>
          <Icon size={24} />
        </div>
      )}
    </motion.div>
  );
}
