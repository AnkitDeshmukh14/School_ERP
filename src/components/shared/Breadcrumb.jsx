import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { IoChevronForwardOutline, IoHomeOutline } from 'react-icons/io5';

export function Breadcrumb() {
  const location = useLocation();
  const pathnames = location.pathname.split('/').filter((x) => x);

  return (
    <nav className="flex items-center gap-1.5 text-xs font-semibold text-slate-400 dark:text-slate-500 select-none">
      <Link
        to="/dashboard"
        className="flex items-center hover:text-brand-600 dark:hover:text-brand-400 transition-colors"
      >
        <IoHomeOutline size={14} />
      </Link>
      
      {pathnames.length > 0 && <IoChevronForwardOutline size={10} />}

      {pathnames.map((value, index) => {
        const to = `/${pathnames.slice(0, index + 1).join('/')}`;
        const isLast = index === pathnames.length - 1;
        const displayName = value.charAt(0).toUpperCase() + value.slice(1).replace(/-/g, ' ');

        return (
          <React.Fragment key={to}>
            {isLast ? (
              <span className="text-slate-600 dark:text-slate-300 font-bold max-w-[120px] truncate">
                {displayName}
              </span>
            ) : (
              <Link
                to={to}
                className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors capitalize"
              >
                {displayName}
              </Link>
            )}
            {!isLast && <IoChevronForwardOutline size={10} />}
          </React.Fragment>
        );
      })}
    </nav>
  );
}
