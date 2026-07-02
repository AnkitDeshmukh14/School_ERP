import React, { useState } from 'react';
import { StatCard } from '../../components/dashboard/StatCard';
import { UpcomingEvents } from '../../components/dashboard/UpcomingEvents';
import { 
  IoCalendarOutline, IoReaderOutline, IoLibraryOutline, 
  IoCardOutline, IoTimeOutline, IoLocationOutline, IoCheckmarkCircle, IoCheckmarkCircleOutline 
} from 'react-icons/io5';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useTheme } from '../../contexts/ThemeContext';
import toast from 'react-hot-toast';

// Mock data specific to student
const MOCK_GRADES = [
  { term: 'Term 1 (Sept)', math: 78, science: 82, english: 85 },
  { term: 'Term 2 (Nov)', math: 82, science: 80, english: 88 },
  { term: 'Midterm (Dec)', math: 85, science: 84, english: 90 },
  { term: 'Term 3 (Feb)', math: 89, science: 88, english: 92 },
  { term: 'Term 4 (Apr)', math: 92, science: 91, english: 89 },
  { term: 'Finals (Jun)', math: 95, science: 94, english: 95 }
];

const MOCK_LECTURES = [
  { id: 1, subject: 'Advanced Calculus', time: '09:00 AM - 09:55 AM', teacher: 'Mr. James Carter', room: 'Room 302, Block B' },
  { id: 2, subject: 'Chemistry Lab', time: '10:00 AM - 10:55 AM', teacher: 'Dr. Sarah Jenkins', room: 'Lab 2, Science Wing' },
  { id: 3, subject: 'English Literature', time: '11:15 AM - 12:10 PM', teacher: 'Mrs. Claire Vance', room: 'Room 105, Block A' },
  { id: 4, subject: 'Computer Science', time: '01:30 PM - 02:25 PM', teacher: 'Mr. Ryan Gosling', room: 'Computer Lab 1' }
];

const MOCK_HOMEWORK = [
  { id: 1, subject: 'Mathematics', title: 'Exercise 12B - Integration Limits', due: 'Due Tomorrow', done: false },
  { id: 2, subject: 'Chemistry', title: 'Lab report - Acid-Base titration curves', due: 'Due Friday', done: false },
  { id: 3, subject: 'English', title: 'Essay - Shakespeare character analysis', due: 'Due next Monday', done: true }
];

const MOCK_EVENTS = [
  { id: 1, month: 'Jun', day: '29', title: 'Physics project submission', time: '12:00 PM', location: 'Lab 1', type: 'event' },
  { id: 2, month: 'Jul', day: '02', title: 'Mathematics Final Exam', time: '09:00 AM', location: 'Exam Hall A', type: 'exam' },
  { id: 3, month: 'Jul', day: '15', title: 'Summer Vacations start', time: 'All Day', location: 'Campus Wide', type: 'holiday' }
];

export default function StudentDashboard() {
  const { isDark } = useTheme();
  const [homework, setHomework] = useState(MOCK_HOMEWORK);
  
  const [invoices, setInvoices] = useState(() => {
    const saved = localStorage.getItem('erp_student_invoices');
    if (saved) return JSON.parse(saved);
    const defaults = [
      { id: 1, title: 'Grade 10 Q3 Tuition Fee', amount: 12000, due: 'Due in 5 days', paid: false },
      { id: 2, title: 'Quarterly School Bus Fee', amount: 1500, due: 'Paid', paid: true }
    ];
    localStorage.setItem('erp_student_invoices', JSON.stringify(defaults));
    return defaults;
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
    toast.success('Fee Paid Successfully! Receipt sent.');
  };

  const outstandingAmt = invoices.filter(inv => !inv.paid).reduce((sum, inv) => sum + inv.amount, 0);

  const toggleHomework = (id) => {
    setHomework(prev => prev.map(hw => {
      if (hw.id === id) {
        const nextState = !hw.done;
        if (nextState) {
          toast.success(`Completed assignment: ${hw.title}`);
        }
        return { ...hw, done: nextState };
      }
      return hw;
    }));
  };

  return (
    <div className="space-y-6">
      {/* Metric Cards Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <StatCard
          title="Attendance Rate"
          value="96.4%"
          icon={IoCalendarOutline}
          trend="+0.5%"
          trendType="up"
          description="vs last term"
          variant="success"
        />
        <StatCard
          title="Pending Homework"
          value={`${homework.filter(h => !h.done).length} Tasks`}
          icon={IoReaderOutline}
          trend="Action required"
          trendType="down"
          description="due this week"
          variant="warning"
        />
        <StatCard
          title="Library Books"
          value="2 Issued"
          icon={IoLibraryOutline}
          trend="No overdues"
          trendType="neutral"
          description="return in 4 days"
        />
        <StatCard
          title="Outstanding Fees"
          value={`₹${outstandingAmt.toLocaleString()}`}
          icon={IoCardOutline}
          trend={outstandingAmt > 0 ? "Action required" : "Fully Paid"}
          trendType={outstandingAmt > 0 ? "down" : "neutral"}
          description="term outstanding balance"
          variant={outstandingAmt > 0 ? "warning" : "glass"}
        />
      </div>

      {/* Lectures and Homework */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Today's Lectures */}
        <div className="lg:col-span-2 glass-card rounded-2xl p-6">
          <div className="flex items-center gap-2 mb-6">
            <IoTimeOutline className="text-brand-600 dark:text-brand-400" size={20} />
            <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100 uppercase tracking-wide font-heading">
              Today's Classes
            </h3>
          </div>

          <div className="space-y-4">
            {MOCK_LECTURES.map((lec) => (
              <div
                key={lec.id}
                className="flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-xl border border-slate-100 dark:border-slate-800/80 bg-slate-50/40 dark:bg-slate-900/10 gap-3"
              >
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-xl bg-indigo-50 dark:bg-indigo-950/20 text-indigo-500 flex items-center justify-center font-bold text-xs uppercase">
                    {lec.subject.substring(0, 2)}
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <span className="text-xs font-bold text-slate-800 dark:text-slate-100">
                      {lec.subject}
                    </span>
                    <span className="text-[10px] text-slate-400 dark:text-slate-500 font-semibold">
                      {lec.teacher}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-4 text-[11px] text-slate-500 dark:text-slate-400 font-semibold">
                  <span className="flex items-center gap-1"><IoTimeOutline size={13} /> {lec.time}</span>
                  <span className="flex items-center gap-1"><IoLocationOutline size={13} /> {lec.room}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Homework tasks checklist */}
        <div className="glass-card rounded-2xl p-6 flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100 uppercase tracking-wide font-heading mb-4">
              Homework Tracker
            </h3>
            
            <div className="space-y-3.5">
              {homework.map((item) => (
                <div
                  key={item.id}
                  onClick={() => toggleHomework(item.id)}
                  className="flex items-start gap-3 p-3 rounded-xl border border-slate-100 dark:border-slate-800/50 bg-slate-50/30 dark:bg-slate-900/5 hover:bg-slate-50/60 transition-colors cursor-pointer select-none"
                >
                  <button className="text-brand-600 dark:text-brand-400 shrink-0 mt-0.5">
                    {item.done ? <IoCheckmarkCircle size={18} /> : <IoCheckmarkCircleOutline size={18} />}
                  </button>
                  <div className="flex flex-col min-w-0">
                    <span className={`text-xs font-bold truncate ${item.done ? 'line-through text-slate-400' : 'text-slate-700 dark:text-slate-300'}`}>
                      {item.title}
                    </span>
                    <span className="text-[9px] font-bold text-slate-400 mt-1 uppercase tracking-wide">
                      {item.subject} • {item.due}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <p className="text-[10px] text-slate-400 dark:text-slate-500 font-semibold text-center mt-4">
            Click tasks above to mark them as completed.
          </p>
        </div>
      </div>

      {/* Recharts Grades Over Terms Line Graph */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Grades Line Chart */}
        <div className="lg:col-span-2 glass-card rounded-2xl p-6">
          <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100 uppercase tracking-wide font-heading mb-4">
            Academic Performance Progress
          </h3>
          <div className="w-full h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={MOCK_GRADES} margin={{ top: 10, right: 15, left: -25, bottom: 0 }}>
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
                <Line type="monotone" name="Math (%)" dataKey="math" stroke="#10b981" strokeWidth={2.5} />
                <Line type="monotone" name="Science (%)" dataKey="science" stroke="#0ea5e9" strokeWidth={2.5} />
                <Line type="monotone" name="English (%)" dataKey="english" stroke="#10b981" strokeWidth={2.5} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Calendar notices */}
        <div className="glass-card rounded-2xl p-6">
          <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100 uppercase tracking-wide font-heading mb-6">
            Key Deadlines
          </h3>
          <UpcomingEvents events={MOCK_EVENTS} />
        </div>
      </div>

      {/* Fees & Results Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* School Fees Payment Cards */}
        <div className="glass-card rounded-2xl p-6">
          <div className="flex items-center gap-2 mb-4">
            <IoCardOutline className="text-brand-600 dark:text-brand-400" size={20} />
            <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100 uppercase tracking-wide font-heading">
              My Fees Payment Ledger
            </h3>
          </div>

          <div className="space-y-3">
            {invoices.map((inv) => (
              <div
                key={inv.id}
                className="flex items-center justify-between p-3.5 rounded-xl border border-slate-100 dark:border-slate-800/80 bg-slate-50/20 dark:bg-slate-900/10"
              >
                <div className="min-w-0">
                  <div className="text-xs font-bold text-slate-800 dark:text-slate-200 truncate">
                    {inv.title}
                  </div>
                  <div className="text-[10px] text-slate-500 dark:text-slate-400 font-bold mt-0.5">
                    Amount: ₹{inv.amount.toLocaleString()}
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className={`text-[9px] font-black uppercase px-2 py-0.5 rounded-full ${
                    inv.paid 
                      ? "bg-emerald-50 text-emerald-600 dark:bg-emerald-950/20" 
                      : "bg-rose-50 text-rose-600 dark:bg-rose-950/20"
                  }`}>
                    {inv.due}
                  </span>
                  {!inv.paid && (
                    <button
                      onClick={() => handlePayFee(inv.id)}
                      className="px-2.5 py-1 rounded bg-brand-600 text-white hover:bg-brand-700 text-[10px] font-bold transition-colors cursor-pointer"
                    >
                      Pay Now
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Academic Results Transcript */}
        <div className="glass-card rounded-2xl p-6">
          <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100 uppercase tracking-wide font-heading mb-4">
            My Exam Results Transcript
          </h3>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-400 dark:text-slate-500 uppercase font-black text-[9px] tracking-wider">
                  <th className="pb-2">Subject</th>
                  <th className="pb-2 text-center">Marks</th>
                  <th className="pb-2 text-center">Grade</th>
                  <th className="pb-2">Remarks</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-850 font-medium text-slate-700 dark:text-slate-300">
                {[
                  { subject: 'Mathematics', marks: '95/100', grade: 'A+', remarks: 'Excellent calculus logic' },
                  { subject: 'Science & Physics', marks: '91/100', grade: 'A', remarks: 'Good lab project score' },
                  { subject: 'English Literature', marks: '89/100', grade: 'B+', remarks: 'Creative writing is strong' },
                  { subject: 'Computer Programming', marks: '96/100', grade: 'A+', remarks: 'Perfect coding structures' }
                ].map((res, i) => (
                  <tr key={i} className="hover:bg-slate-50/50 dark:hover:bg-slate-900/10">
                    <td className="py-2.5 font-bold text-slate-800 dark:text-slate-200">{res.subject}</td>
                    <td className="py-2.5 text-center font-semibold">{res.marks}</td>
                    <td className="py-2.5 text-center font-black text-brand-650 dark:text-brand-400">{res.grade}</td>
                    <td className="py-2.5 text-slate-500 dark:text-slate-400 truncate max-w-[120px]">{res.remarks}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-3.5 pt-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-[10px] font-bold text-slate-500">
            <span>Cumulative GPA: <strong className="text-slate-800 dark:text-slate-100 font-extrabold text-sm ml-1">9.4 / 10.0</strong></span>
            <span className="bg-emerald-50 text-emerald-600 px-2 py-0.5 rounded-md dark:bg-emerald-950/20 dark:text-emerald-400">PASSED EXAMS</span>
          </div>
        </div>
      </div>
    </div>
  );
}
