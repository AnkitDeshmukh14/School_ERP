import React from 'react';
import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import { IoChevronBackOutline, IoChevronForwardOutline, IoSchool } from 'react-icons/io5';
import { SIDEBAR_ITEMS } from '../../constants/navigation';
import { cn } from '../../utils/cn';

export function Sidebar({
  isCollapsed,
  onToggleCollapse,
  userRole,
  className
}) {
  // Filter sidebar items by user role
  const allowedItems = SIDEBAR_ITEMS.filter(item => item.roles.includes(userRole));

  return (
    <aside
      className={cn(
        "h-screen flex flex-col border-r border-slate-200/60 dark:border-slate-800/80 bg-white/70 dark:bg-slate-900/60 backdrop-blur-md transition-all duration-300 z-30 select-none",
        isCollapsed ? "w-20" : "w-64",
        className
      )}
    >
      {/* Sidebar Header */}
      <div className="h-16 flex items-center justify-between px-4 border-b border-slate-200/60 dark:border-slate-800/80">
        <div className="flex items-center gap-3 overflow-hidden">
          <div className="h-10 w-10 min-w-10 rounded-xl gradient-card-primary flex items-center justify-center text-white shadow-md shadow-brand-500/20">
            <IoSchool size={20} />
          </div>
          {!isCollapsed && (
            <div className="flex flex-col justify-center animate-fadeIn">
              <span className="font-extrabold text-sm text-slate-800 dark:text-slate-100 tracking-wide font-heading">
                EDU-LINK
              </span>
              <span className="text-[10px] font-bold text-brand-600 dark:text-brand-400 tracking-widest uppercase">
                ERP System
              </span>
            </div>
          )}
        </div>
        
        {/* Toggle Collapse Button (Desktop Only) */}
        <button
          onClick={onToggleCollapse}
          className="hidden md:flex p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
        >
          {isCollapsed ? <IoChevronForwardOutline size={18} /> : <IoChevronBackOutline size={18} />}
        </button>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1.5 scrollbar-thin">
        {allowedItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200",
                isActive 
                  ? "bg-brand-600 text-white shadow-lg shadow-brand-600/20" 
                  : "text-slate-600 dark:text-slate-400 hover:bg-slate-100/60 dark:hover:bg-slate-800/30 hover:text-slate-900 dark:hover:text-slate-200"
              )}
            >
              <Icon size={18} className="min-w-[18px]" />
              {!isCollapsed && (
                <span className="truncate animate-fadeIn">{item.title}</span>
              )}
            </NavLink>
          );
        })}
      </nav>

      {/* Sidebar Footer */}
      {!isCollapsed && (
        <div className="p-4 border-t border-slate-200/60 dark:border-slate-800/80 text-center animate-fadeIn">
          <p className="text-[10px] font-medium text-slate-400 dark:text-slate-500">
            EDU-LINK ERP v1.0.0
          </p>
        </div>
      )}
    </aside>
  );
}
