import React from 'react';
import { IoMenuOutline, IoSunnyOutline, IoMoonOutline } from 'react-icons/io5';
import { Breadcrumb } from './Breadcrumb';
import { SearchBox } from './SearchBox';
import { NotificationDropdown } from './NotificationDropdown';
import { UserMenu } from './UserMenu';
import { useTheme } from '../../contexts/ThemeContext';

export function Navbar({
  onMenuClick, // Triggered on mobile menu click
  onToggleSidebar // Triggered on desktop menu toggle
}) {
  const { isDark, toggleTheme } = useTheme();

  return (
    <header className="h-16 flex items-center justify-between px-6 border-b border-slate-200/60 dark:border-slate-800/80 bg-white/70 dark:bg-slate-900/60 backdrop-blur-md sticky top-0 z-20">
      {/* Left side: Navigation Toggle & Breadcrumbs */}
      <div className="flex items-center gap-4">
        {/* Toggle Button for Mobile Screen */}
        <button
          onClick={onMenuClick}
          className="md:hidden p-2 rounded-xl text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
        >
          <IoMenuOutline size={20} />
        </button>

        {/* Toggle Button for Desktop Screen (collapses sidebar) */}
        <button
          onClick={onToggleSidebar}
          className="hidden md:block p-2 rounded-xl text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
        >
          <IoMenuOutline size={20} />
        </button>

        {/* Breadcrumb path */}
        <div className="hidden sm:block">
          <Breadcrumb />
        </div>
      </div>

      {/* Middle side: School Heading */}
      <div className="hidden md:flex items-center gap-2">
        <span className="font-heading font-extrabold text-slate-800 dark:text-slate-100 text-xs uppercase tracking-wider bg-brand-500/10 dark:bg-brand-500/20 text-brand-700 dark:text-brand-300 px-3.5 py-1.5 rounded-xl border border-brand-500/10">
          🏫 Greenwood International School
        </span>
      </div>

      {/* Right side: Search, Notifications, Theme, User Profile */}
      <div className="flex items-center gap-2">
        <SearchBox />

        {/* Theme Toggle Button */}
        <button
          onClick={toggleTheme}
          className="p-2 rounded-xl text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
          aria-label="Toggle Theme Mode"
        >
          {isDark ? <IoSunnyOutline size={20} /> : <IoMoonOutline size={20} />}
        </button>

        {/* Notification bell */}
        <NotificationDropdown />

        {/* Vertical divider */}
        <div className="h-6 w-[1px] bg-slate-200 dark:bg-slate-800 mx-1" />

        {/* User avatar menu */}
        <UserMenu />
      </div>
    </header>
  );
}
