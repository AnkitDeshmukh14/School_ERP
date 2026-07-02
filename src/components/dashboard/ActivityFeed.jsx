import React from 'react';
import { IoPersonAddOutline, IoCardOutline, IoBookOutline, IoSettingsOutline, IoMailOutline } from 'react-icons/io5';
import { cn } from '../../utils/cn';

// Helper to resolve activity type icons
const getIcon = (type) => {
  switch (type) {
    case 'admission': return IoPersonAddOutline;
    case 'fee': return IoCardOutline;
    case 'library': return IoBookOutline;
    case 'settings': return IoSettingsOutline;
    default: return IoMailOutline;
  }
};

const getColors = (type) => {
  switch (type) {
    case 'admission': return 'text-brand-500 bg-brand-50 dark:bg-brand-950/20';
    case 'fee': return 'text-emerald-500 bg-emerald-50 dark:bg-emerald-950/20';
    case 'library': return 'text-sky-500 bg-sky-50 dark:bg-sky-950/20';
    case 'settings': return 'text-rose-500 bg-rose-50 dark:bg-rose-950/20';
    default: return 'text-slate-500 bg-slate-50 dark:bg-slate-950/20';
  }
};

export function ActivityFeed({ activities = [] }) {
  return (
    <div className="flow-root">
      <ul className="-mb-8">
        {activities.map((activity, index) => {
          const Icon = getIcon(activity.type);
          const colors = getColors(activity.type);
          const isLast = index === activities.length - 1;

          return (
            <li key={activity.id}>
              <div className="relative pb-8">
                {/* Connector Line */}
                {!isLast && (
                  <span
                    className="absolute top-4 left-4 -ml-px h-full w-[2px] bg-slate-100 dark:bg-slate-800/80"
                    aria-hidden="true"
                  />
                )}
                
                <div className="relative flex space-x-3 items-start">
                  {/* Icon Circle */}
                  <div>
                    <span className={cn(
                      "h-8.5 w-8.5 rounded-lg flex items-center justify-center ring-4 ring-white dark:ring-slate-900",
                      colors
                    )}>
                      <Icon size={16} />
                    </span>
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0 pt-0.5">
                    <p className="text-xs font-bold text-slate-700 dark:text-slate-200">
                      {activity.title}{' '}
                      <span className="font-semibold text-slate-500 dark:text-slate-400">
                        {activity.desc}
                      </span>
                    </p>
                    <div className="text-[10px] font-bold text-slate-500 dark:text-slate-400 mt-1 flex items-center gap-2">
                      <span>{activity.user}</span>
                      <span className="h-1.5 w-1.5 rounded-full bg-slate-200 dark:bg-slate-800" />
                      <span>{activity.time}</span>
                    </div>
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
