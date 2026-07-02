import React from 'react';
import { IoSearchOutline } from 'react-icons/io5';

export function SearchBox() {
  return (
    <div className="relative max-w-xs w-full hidden md:block">
      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400 dark:text-slate-500">
        <IoSearchOutline size={16} />
      </div>
      <input
        type="text"
        placeholder="Quick search (e.g. Students)..."
        className="w-64 pl-10 pr-4 py-1.5 rounded-xl border border-slate-200/60 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/30 text-xs font-medium text-slate-700 dark:text-slate-300 transition-all outline-none focus:border-brand-500 focus:bg-white dark:focus:bg-slate-950 focus:w-72"
      />
    </div>
  );
}
