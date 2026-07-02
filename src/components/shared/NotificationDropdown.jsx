import React, { useState, useRef, useEffect } from 'react';
import { IoNotificationsOutline, IoChatbubbleEllipsesOutline, IoCalendarOutline, IoCheckmarkCircleOutline } from 'react-icons/io5';
import { cn } from '../../utils/cn';

const MOCK_NOTIFICATIONS = [
  {
    id: 1,
    title: 'New Announcement',
    desc: 'Notice regarding upcoming midterm holidays.',
    time: '5 mins ago',
    type: 'notice',
    icon: IoNotificationsOutline,
    color: 'text-indigo-500 bg-indigo-50 dark:bg-indigo-950/30'
  },
  {
    id: 2,
    title: 'Salary Disbursed',
    desc: 'June salary slip has been generated.',
    time: '2 hours ago',
    type: 'finance',
    icon: IoCheckmarkCircleOutline,
    color: 'text-emerald-500 bg-emerald-50 dark:bg-emerald-950/30'
  },
  {
    id: 3,
    title: 'Timetable Updated',
    desc: 'Grade 10-A maths period rescheduled.',
    time: '1 day ago',
    type: 'timetable',
    icon: IoCalendarOutline,
    color: 'text-amber-500 bg-amber-50 dark:bg-amber-950/30'
  }
];

export function NotificationDropdown() {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close when clicking outside
  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-2 rounded-xl text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
      >
        <IoNotificationsOutline size={20} />
        <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-rose-500 ring-2 ring-white dark:ring-slate-900" />
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2.5 w-80 rounded-2xl glass-dropdown z-50 overflow-hidden py-1 animate-scaleIn origin-top-right">
          <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100 dark:border-slate-800">
            <span className="text-xs font-bold text-slate-800 dark:text-slate-100 uppercase tracking-wide">
              Notifications
            </span>
            <button className="text-[10px] font-bold text-brand-600 dark:text-brand-400 hover:underline cursor-pointer">
              Mark all as read
            </button>
          </div>

          <div className="max-h-72 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800/60 scrollbar-thin">
            {MOCK_NOTIFICATIONS.map((notif) => {
              const Icon = notif.icon;
              return (
                <div
                  key={notif.id}
                  className="flex gap-3 p-4 hover:bg-slate-50/50 dark:hover:bg-slate-800/20 transition-colors cursor-pointer"
                >
                  <div className={cn("h-8 w-8 min-w-[32px] rounded-lg flex items-center justify-center", notif.color)}>
                    <Icon size={16} />
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <span className="text-xs font-bold text-slate-800 dark:text-slate-200">
                      {notif.title}
                    </span>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-normal">
                      {notif.desc}
                    </p>
                    <span className="text-[9px] text-slate-400 font-medium mt-1">
                      {notif.time}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="border-t border-slate-100 dark:border-slate-800 text-center py-2.5 bg-slate-50/30 dark:bg-slate-900/10">
            <button className="text-xs font-bold text-slate-600 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 cursor-pointer">
              View all notifications
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
