import React, { useState } from 'react';
import { StatCard } from '../../components/dashboard/StatCard';
import { UpcomingEvents } from '../../components/dashboard/UpcomingEvents';
import { 
  IoCalendarOutline, IoCardOutline, IoReaderOutline, IoChatbubblesOutline, 
  IoDocumentTextOutline, IoCashOutline, IoCheckmarkCircleOutline 
} from 'react-icons/io5';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useTheme } from '../../contexts/ThemeContext';
import toast from 'react-hot-toast';

// Mock data specific to parents
const MOCK_GRADES_PARENTS = [
  { term: 'Term 1', childGrade: 81, classAvg: 75 },
  { term: 'Term 2', childGrade: 83, classAvg: 76 },
  { term: 'Midterm', childGrade: 86, classAvg: 78 },
  { term: 'Term 3', childGrade: 90, classAvg: 80 },
  { term: 'Term 4', childGrade: 90, classAvg: 79 },
  { term: 'Finals', childGrade: 94, classAvg: 81 }
];

const MOCK_INVOICES = [
  { id: 1, title: 'Grade 10 Q3 Tuition Fee', amount: 12000, due: 'Due in 5 days', paid: false },
  { id: 2, title: 'Quarterly School Bus Fee', amount: 1500, due: 'Paid', paid: true }
];

const MOCK_TEACHER_NOTES = [
  { id: 1, teacher: 'Mr. James Carter (Maths)', note: 'Aryan did exceptionally well in algebra tests today. Excellent improvement.', date: 'Today' },
  { id: 2, teacher: 'Dr. Sarah Jenkins (Principal)', note: 'Please review the science project guidelines before submission next week.', date: '2 days ago' }
];

const MOCK_EVENTS = [
  { id: 1, month: 'Jun', day: '30', title: 'Parent-Teacher Meeting (PTM)', time: '02:00 PM', location: 'Classroom 10-A', type: 'event' },
  { id: 2, month: 'Jul', day: '15', title: 'Summer Vacations start', time: 'All Day', location: 'Campus Wide', type: 'holiday' }
];

export default function ParentDashboard() {
  const { isDark } = useTheme();
  const [invoices, setInvoices] = useState(() => {
    const saved = localStorage.getItem('erp_student_invoices');
    if (saved) return JSON.parse(saved);
    localStorage.setItem('erp_student_invoices', JSON.stringify(MOCK_INVOICES));
    return MOCK_INVOICES;
  });

  const handlePayFee = async (id) => {
    toast.loading('Processing payment gateway simulation...');
    await new Promise((resolve) => setTimeout(resolve, 1500));
    const nextInvoices = invoices.map(inv => {
      if (inv.id === id) {
        return { ...inv, paid: true, due: 'Paid' };
      }
      return inv;
    });
    setInvoices(nextInvoices);
    localStorage.setItem('erp_student_invoices', JSON.stringify(nextInvoices));
    toast.dismiss();
    toast.success('Fee Paid Successfully! Receipt sent to your email.');
  };

  const outstandingAmt = invoices.filter(inv => !inv.paid).reduce((sum, inv) => sum + inv.amount, 0);

  return (
    <div className="space-y-6">
      {/* Metric Cards Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <StatCard
          title="Child Attendance"
          value="96.4%"
          icon={IoCalendarOutline}
          trend="+0.5%"
          trendType="up"
          description="vs last month"
          variant="success"
        />
        <StatCard
          title="Unpaid Fees"
          value={`₹${outstandingAmt.toLocaleString()}`}
          icon={IoCardOutline}
          trend={outstandingAmt > 0 ? "Action required" : "Clear"}
          trendType={outstandingAmt > 0 ? "down" : "neutral"}
          description="due shortly"
          variant={outstandingAmt > 0 ? "warning" : "glass"}
        />
        <StatCard
          title="Child Avg Grade"
          value="91.3%"
          icon={IoReaderOutline}
          trend="+3.2%"
          trendType="up"
          description="term projection"
          variant="primary"
        />
        <StatCard
          title="Teacher Notes"
          value={`${MOCK_TEACHER_NOTES.length} Updates`}
          icon={IoChatbubblesOutline}
          trend="Read recent"
          trendType="neutral"
          description="recent communications"
        />
      </div>

      {/* Fee Collections and Teacher Notes */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Fee Invoices */}
        <div className="lg:col-span-2 glass-card rounded-2xl p-6">
          <div className="flex items-center gap-2 mb-6">
            <IoCashOutline className="text-brand-600 dark:text-brand-400" size={20} />
            <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100 uppercase tracking-wide font-heading">
              School Fee Invoices
            </h3>
          </div>

          <div className="space-y-4">
            {invoices.map((inv) => (
              <div
                key={inv.id}
                className="flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-xl border border-slate-100 dark:border-slate-800/80 bg-slate-50/40 dark:bg-slate-900/10 gap-3"
              >
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/20 text-emerald-500 flex items-center justify-center">
                    <IoDocumentTextOutline size={20} />
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <span className="text-xs font-bold text-slate-800 dark:text-slate-100">
                      {inv.title}
                    </span>
                    <span className="text-[11px] text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wider">
                      Amount: ₹{inv.amount.toLocaleString()}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <span className={`text-[10px] font-black uppercase px-2 py-0.5 rounded-full ${
                    inv.paid 
                      ? "bg-emerald-50 text-emerald-600 dark:bg-emerald-950/20" 
                      : "bg-rose-50 text-rose-600 dark:bg-rose-950/20"
                  }`}>
                    {inv.due}
                  </span>
                  {!inv.paid && (
                    <button
                      onClick={() => handlePayFee(inv.id)}
                      className="px-3.5 py-1.5 rounded-lg bg-brand-600 text-white hover:bg-brand-700 text-xs font-bold transition-colors cursor-pointer"
                    >
                      Pay Now
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Calendar notices */}
        <div className="glass-card rounded-2xl p-6">
          <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100 uppercase tracking-wide font-heading mb-6">
            School Schedule
          </h3>
          <UpcomingEvents events={MOCK_EVENTS} />
        </div>
      </div>

      {/* Child Grades Chart and teacher reviews */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Child Performance Graph */}
        <div className="lg:col-span-2 glass-card rounded-2xl p-6">
          <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100 uppercase tracking-wide font-heading mb-4">
            Child Performance vs Class Average
          </h3>
          <div className="w-full h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={MOCK_GRADES_PARENTS} margin={{ top: 10, right: 15, left: -25, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorChild" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.25}/>
                    <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke={isDark ? '#1e293b' : '#e2e8f0'} vertical={false} />
                <XAxis dataKey="term" stroke={isDark ? '#94a3b8' : '#64748b'} fontSize={10} tickLine={false} />
                <YAxis domain={[50, 100]} stroke={isDark ? '#94a3b8' : '#64748b'} fontSize={10} tickLine={false} axisLine={false} />
                <Tooltip
                  contentStyle={{
                    background: isDark ? '#0f172a' : '#ffffff',
                    borderColor: isDark ? '#334155' : '#e2e8f0',
                    borderRadius: '12px',
                    fontSize: '11px'
                  }}
                />
                <Area type="monotone" name="Aryan's Grade (%)" dataKey="childGrade" stroke="#8b5cf6" strokeWidth={2.5} fillOpacity={1} fill="url(#colorChild)" />
                <Area type="monotone" name="Class Avg (%)" dataKey="classAvg" stroke="#0ea5e9" strokeWidth={1.5} fillOpacity={0} strokeDasharray="4 4" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Teacher Notes List */}
        <div className="glass-card rounded-2xl p-6">
          <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100 uppercase tracking-wide font-heading mb-6">
            Teacher Communications
          </h3>

          <div className="space-y-4">
            {MOCK_TEACHER_NOTES.map((note) => (
              <div
                key={note.id}
                className="p-3.5 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50/30 dark:bg-slate-900/10 flex flex-col gap-1.5"
              >
                <div className="flex justify-between items-center">
                  <span className="text-[10px] font-bold text-brand-600 dark:text-brand-400">
                    {note.teacher}
                  </span>
                  <span className="text-[9px] font-semibold text-slate-400 dark:text-slate-500">
                    {note.date}
                  </span>
                </div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-normal font-semibold">
                  "{note.note}"
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
