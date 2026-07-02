import React, { useState } from 'react';
import { StatCard } from '../../components/dashboard/StatCard';
import { 
  FeeCollectionChart, 
  AdmissionsGrowthChart, 
  GenderDistributionChart 
} from '../../components/dashboard/DashboardCharts';
import { ActivityFeed } from '../../components/dashboard/ActivityFeed';
import { UpcomingEvents } from '../../components/dashboard/UpcomingEvents';
import { IoPeopleOutline, IoSchoolOutline, IoCardOutline, IoPersonAddOutline, IoTrashOutline } from 'react-icons/io5';
import toast from 'react-hot-toast';

// Mock data specific to admin view
const MOCK_FEES = [
  { month: 'Jan', target: 40000, collected: 38000 },
  { month: 'Feb', target: 45000, collected: 42000 },
  { month: 'Mar', target: 50000, collected: 49000 },
  { month: 'Apr', target: 48000, collected: 47000 },
  { month: 'May', target: 52000, collected: 51000 },
  { month: 'Jun', target: 60000, collected: 58000 }
];

const MOCK_ADMISSIONS = [
  { year: '2021', admissions: 280 },
  { year: '2022', admissions: 340 },
  { year: '2023', admissions: 390 },
  { year: '2024', admissions: 420 },
  { year: '2025', admissions: 490 },
  { year: '2026', admissions: 520 }
];

const MOCK_GENDER = [
  { name: 'Boys', value: 54 },
  { name: 'Girls', value: 46 }
];

const MOCK_ACTIVITIES = [
  { id: 1, type: 'admission', title: 'New Student Admission', desc: 'Registered Aryan Sharma to Grade 10-A.', user: 'by Receptionist (Elena)', time: '10 mins ago' },
  { id: 2, type: 'fee', title: 'Fee Collection approved', desc: 'Cleared invoice #INV-9028 for Rajesh Sharma.', user: 'by Accountant (Sarah)', time: '1 hour ago' },
  { id: 3, type: 'library', title: 'Book issued successfully', desc: '"Introduction to Physics" issued to Rolland G.', user: 'by Librarian (James)', time: '3 hours ago' },
  { id: 4, type: 'settings', title: 'SMTP configuration updated', desc: 'Updated school mail server settings.', user: 'by Admin (Dr. Ankit)', time: '5 hours ago' }
];

const MOCK_EVENTS = [
  { id: 1, month: 'Jun', day: '28', title: 'Staff General Meeting', time: '10:00 AM', location: 'Conference Hall B', type: 'event' },
  { id: 2, month: 'Jul', day: '02', title: 'Grade 12 Mock Examinations', time: '09:00 AM', location: 'Examination Hall 1', type: 'exam' },
  { id: 3, month: 'Jul', day: '15', title: 'Midterm Summer Vacation', time: 'All Day', location: 'Campus Wide', type: 'holiday' }
];

export default function AdminDashboard() {
  const [events, setEvents] = useState(() => {
    const saved = localStorage.getItem('erp_upcoming_events');
    if (saved) return JSON.parse(saved);
    const defaults = [
      { id: 'ev-1', month: 'Jun', day: '28', title: 'Staff General Meeting', time: '10:00 AM', location: 'Conference Hall B', type: 'event' },
      { id: 'ev-2', month: 'Jul', day: '02', title: 'Grade 12 Mock Examinations', time: '09:00 AM', location: 'Examination Hall 1', type: 'exam' },
      { id: 'ev-3', month: 'Jul', day: '15', title: 'Midterm Summer Vacation', time: 'All Day', location: 'Campus Wide', type: 'holiday' }
    ];
    localStorage.setItem('erp_upcoming_events', JSON.stringify(defaults));
    return defaults;
  });

  const [showAddForm, setShowAddForm] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newDay, setNewDay] = useState('');
  const [newMonth, setNewMonth] = useState('');
  const [newType, setNewType] = useState('holiday');

  const handleAddEvent = (e) => {
    e.preventDefault();
    if (!newTitle || !newDay || !newMonth) {
      toast.error('Please fill in all fields.');
      return;
    }
    const newEvent = {
      id: `ev-${Date.now()}`,
      month: newMonth,
      day: newDay,
      title: newTitle,
      time: newType === 'holiday' ? 'All Day' : '09:00 AM',
      location: newType === 'holiday' ? 'Campus Wide' : 'School Hall',
      type: newType
    };
    const updated = [...events, newEvent];
    setEvents(updated);
    localStorage.setItem('erp_upcoming_events', JSON.stringify(updated));
    toast.success('Calendar event/holiday added successfully!');
    setNewTitle('');
    setNewDay('');
    setNewMonth('');
    setShowAddForm(false);
  };

  const handleDeleteEvent = (id) => {
    const updated = events.filter(ev => ev.id !== id);
    setEvents(updated);
    localStorage.setItem('erp_upcoming_events', JSON.stringify(updated));
    toast.success('Calendar event/holiday removed.');
  };

  return (
    <div className="space-y-6">
      {/* Metric Cards Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <StatCard
          title="Total Students"
          value="1,420"
          icon={IoPeopleOutline}
          trend="+5.2%"
          trendType="up"
          description="vs last semester"
        />
        <StatCard
          title="Total Teachers"
          value="98"
          icon={IoSchoolOutline}
          trend="+2.1%"
          trendType="up"
          description="faculty strength"
        />
        <StatCard
          title="Total Revenue"
          value="₹4,52,000"
          icon={IoCardOutline}
          trend="+12.4%"
          trendType="up"
          description="yearly growth"
          variant="primary"
        />
        <StatCard
          title="Active Admissions"
          value="128"
          icon={IoPersonAddOutline}
          trend="+8.5%"
          trendType="up"
          description="this academic week"
        />
      </div>

      {/* Main Analytics Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Fee Collection Area Chart */}
        <div className="lg:col-span-2 glass-card rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100 uppercase tracking-wide font-heading">
              Fee Collections vs Targets
            </h3>
            <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400">
              96.6% target hit
            </span>
          </div>
          <FeeCollectionChart data={MOCK_FEES} />
        </div>

        {/* Gender Distribution Pie Chart */}
        <div className="glass-card rounded-2xl p-6 flex flex-col justify-between">
          <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100 uppercase tracking-wide font-heading mb-4">
            Gender Distribution
          </h3>
          <GenderDistributionChart data={MOCK_GENDER} />
          <p className="text-[11px] text-slate-400 dark:text-slate-500 font-semibold text-center leading-normal mt-2">
            Institutional ratio is balanced. Target set is 50% for parity.
          </p>
        </div>
      </div>

      {/* Admissions and Feeds Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Admissions Line Chart */}
        <div className="glass-card rounded-2xl p-6">
          <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100 uppercase tracking-wide font-heading mb-4">
            Admissions Growth (5yr)
          </h3>
          <AdmissionsGrowthChart data={MOCK_ADMISSIONS} />
        </div>

        {/* Recent Activity Logs */}
        <div className="glass-card rounded-2xl p-6">
          <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100 uppercase tracking-wide font-heading mb-6">
            System Activity logs
          </h3>
          <ActivityFeed activities={MOCK_ACTIVITIES} />
        </div>

        {/* Upcoming events calendar with Admin Edit Panel */}
        <div className="glass-card rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100 uppercase tracking-wide font-heading">
              School Calendar
            </h3>
            <button
              onClick={() => setShowAddForm(!showAddForm)}
              className="px-2 py-1 rounded bg-brand-600 text-white text-[10px] font-bold uppercase tracking-wider hover:bg-brand-700 transition-colors cursor-pointer"
            >
              {showAddForm ? 'Cancel' : '+ Add Event'}
            </button>
          </div>

          {showAddForm && (
            <form onSubmit={handleAddEvent} className="space-y-3 p-3 bg-slate-50/50 dark:bg-slate-900/50 rounded-xl border border-slate-100 dark:border-slate-800/80 mb-4 animate-fadeIn">
              <input
                type="text"
                placeholder="Event/Holiday Title"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                className="w-full px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-xs text-slate-800 dark:text-slate-100 outline-none focus:border-brand-500"
                required
              />
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  placeholder="Day (e.g. 15)"
                  value={newDay}
                  onChange={(e) => setNewDay(e.target.value)}
                  className="w-full px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-xs text-slate-800 dark:text-slate-100 outline-none focus:border-brand-500"
                  required
                />
                <input
                  type="text"
                  placeholder="Month (e.g. Aug)"
                  value={newMonth}
                  onChange={(e) => setNewMonth(e.target.value)}
                  className="w-full px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-xs text-slate-800 dark:text-slate-100 outline-none focus:border-brand-500"
                  required
                />
              </div>
              <select
                value={newType}
                onChange={(e) => setNewType(e.target.value)}
                className="w-full px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-xs text-slate-800 dark:text-slate-100 outline-none focus:border-brand-500"
              >
                <option value="holiday">Holiday</option>
                <option value="exam">Exam</option>
                <option value="event">Event</option>
              </select>
              <button
                type="submit"
                className="w-full py-1.5 rounded-lg bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs transition-colors cursor-pointer"
              >
                Save to Calendar
              </button>
            </form>
          )}

          {/* List with Delete button */}
          <div className="space-y-3">
            {events.map((event) => (
              <div
                key={event.id}
                className="flex items-center justify-between p-3 rounded-xl border border-slate-100 dark:border-slate-800/80 bg-slate-50/30 dark:bg-slate-900/10 hover:bg-slate-50 dark:hover:bg-slate-900/30 transition-colors"
              >
                <div className="flex gap-3 items-center min-w-0">
                  <div className="h-10 w-10 min-w-[40px] rounded-lg bg-brand-50/50 dark:bg-brand-950/20 text-brand-600 dark:text-brand-400 flex flex-col items-center justify-center font-heading border border-brand-100/50 dark:border-brand-950/50">
                    <span className="text-[9px] font-black uppercase">{event.month}</span>
                    <span className="text-sm font-black leading-none">{event.day}</span>
                  </div>

                  <div className="min-w-0 flex flex-col gap-0.5">
                    <span className="text-xs font-bold text-slate-700 dark:text-slate-200 truncate">
                      {event.title}
                    </span>
                    <span className="text-[9px] text-slate-500 dark:text-slate-400 font-semibold truncate">
                      {event.time} • {event.location} • <strong className="uppercase text-brand-600">{event.type}</strong>
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => handleDeleteEvent(event.id)}
                  className="p-1.5 rounded bg-rose-50 hover:bg-rose-100 text-rose-600 dark:bg-rose-950/20 dark:hover:bg-rose-950/50 dark:text-rose-400 transition-colors cursor-pointer"
                  title="Remove Event"
                >
                  <IoTrashOutline size={14} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
