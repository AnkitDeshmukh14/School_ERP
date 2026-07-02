import React, { useState, useEffect } from 'react';
import { cn } from '../../utils/cn';

const getBadgeStyles = (type) => {
  switch (type) {
    case 'exam': return 'bg-rose-50 dark:bg-rose-950/20 text-rose-600 dark:text-rose-400 border border-rose-100 dark:border-rose-950/50';
    case 'holiday': return 'bg-amber-50 dark:bg-amber-950/20 text-amber-600 dark:text-amber-400 border border-amber-100 dark:border-amber-950/50';
    case 'event': return 'bg-brand-50 dark:bg-brand-950/20 text-brand-600 dark:text-brand-400 border border-brand-100 dark:border-brand-950/50';
    default: return 'bg-sky-50 dark:bg-sky-950/20 text-sky-600 dark:text-sky-400 border border-sky-100 dark:border-sky-950/50';
  }
};

export function UpcomingEvents({ events: propEvents }) {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    if (propEvents && propEvents.length > 0) {
      setEvents(propEvents);
    } else {
      const saved = localStorage.getItem('erp_upcoming_events');
      if (saved) {
        setEvents(JSON.parse(saved));
      } else {
        const defaults = [
          { id: 'ev-1', month: 'Jun', day: '28', title: 'Staff General Meeting', time: '10:00 AM', location: 'Conference Hall B', type: 'event' },
          { id: 'ev-2', month: 'Jul', day: '02', title: 'Grade 12 Mock Examinations', time: '09:00 AM', location: 'Examination Hall 1', type: 'exam' },
          { id: 'ev-3', month: 'Jul', day: '15', title: 'Midterm Summer Vacation', time: 'All Day', location: 'Campus Wide', type: 'holiday' }
        ];
        localStorage.setItem('erp_upcoming_events', JSON.stringify(defaults));
        setEvents(defaults);
      }
    }
  }, [propEvents]);

  return (
    <div className="space-y-4">
      {events.map((event) => (
        <div
          key={event.id}
          className="flex items-center justify-between p-3.5 rounded-xl border border-slate-100 dark:border-slate-800/80 bg-slate-50/30 dark:bg-slate-900/10 hover:bg-slate-50 dark:hover:bg-slate-900/30 transition-colors"
        >
          <div className="flex gap-3.5 items-center min-w-0">
            {/* Date Block */}
            <div className="h-12 w-12 min-w-[48px] rounded-xl bg-brand-50/50 dark:bg-brand-950/20 text-brand-600 dark:text-brand-400 flex flex-col items-center justify-center font-heading border border-brand-100/50 dark:border-brand-950/50">
              <span className="text-[10px] font-black uppercase tracking-wider">{event.month}</span>
              <span className="text-base font-black leading-none">{event.day}</span>
            </div>

            {/* Event Info */}
            <div className="min-w-0 flex flex-col gap-0.5">
              <span className="text-xs font-bold text-slate-700 dark:text-slate-200 truncate">
                {event.title}
              </span>
              <span className="text-[10px] text-slate-500 dark:text-slate-400 font-semibold truncate">
                {event.time} • {event.location}
              </span>
            </div>
          </div>

          {/* Type Badge */}
          <span className={cn(
            "text-[9px] font-black tracking-wide uppercase px-2 py-0.5 rounded-full select-none",
            getBadgeStyles(event.type)
          )}>
            {event.type}
          </span>
        </div>
      ))}
    </div>
  );
}
