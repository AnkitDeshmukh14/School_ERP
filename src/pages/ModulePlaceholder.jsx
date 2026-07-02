import React from 'react';
import { useLocation } from 'react-router-dom';
import { IoConstructOutline } from 'react-icons/io5';

export default function ModulePlaceholder() {
  const location = useLocation();
  const moduleName = location.pathname.substring(1).replace(/-/g, ' ');

  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center p-6 animate-fadeIn">
      <div className="h-16 w-16 rounded-2xl bg-brand-50 dark:bg-brand-950/20 text-brand-600 dark:text-brand-400 flex items-center justify-center mb-6">
        <IoConstructOutline size={30} />
      </div>
      
      <h1 className="text-xl font-extrabold text-slate-800 dark:text-slate-100 capitalize font-heading tracking-wide">
        {moduleName} Module
      </h1>
      
      <p className="text-xs text-slate-400 dark:text-slate-500 max-w-sm mt-2 leading-relaxed font-semibold">
        This section is scaffolded in the routing table and layout. It will be fully developed in the upcoming project phases.
      </p>
    </div>
  );
}
