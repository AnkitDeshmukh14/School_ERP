import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { studentService } from '../../services/studentData';
import { Loader } from '../../components/ui/Loader';
import { Button } from '../../components/ui/Button';
import { 
  IoArrowBackOutline, IoPersonOutline, IoSchoolOutline, IoCalendarOutline, 
  IoMailOutline, IoCallOutline, IoLocationOutline, IoCashOutline, IoBookOutline 
} from 'react-icons/io5';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useTheme } from '../../contexts/ThemeContext';
import { cn } from '../../utils/cn';
import toast from 'react-hot-toast';

// Mock data specific to child details
const MOCK_GRADES = [
  { term: 'Term 1', math: 82, science: 78, english: 88 },
  { term: 'Term 2', math: 85, science: 82, english: 90 },
  { term: 'Midterm', math: 88, science: 85, english: 92 },
  { term: 'Term 3', math: 90, science: 88, english: 89 },
  { term: 'Finals', math: 95, science: 94, english: 95 }
];

const MOCK_FEES = [
  { id: 1, desc: 'Grade 10 Q3 Tuition Fee', amount: 1200, date: '2026-05-10', status: 'Paid' },
  { id: 2, desc: 'Grade 10 Q4 Tuition Fee', amount: 1200, date: '2026-06-15', status: 'Pending' },
  { id: 3, desc: 'Registration & Exam Fee', amount: 200, date: '2026-06-20', status: 'Paid' }
];

const MOCK_BOOKS = [
  { id: 1, title: 'Introduction to Quantum Physics', issueDate: '2026-06-01', dueDate: '2026-06-15', status: 'Returned' },
  { id: 2, title: 'Organic Chemistry Vol II', issueDate: '2026-06-18', dueDate: '2026-07-02', status: 'Issued' }
];

export default function StudentDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isDark } = useTheme();
  
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('academic'); // academic | attendance | finance | library

  useEffect(() => {
    setLoading(true);
    // Simulate API load
    setTimeout(() => {
      const data = studentService.getById(id);
      if (data) {
        setStudent(data);
      } else {
        toast.error('Student profile not found.');
        navigate('/students');
      }
      setLoading(false);
    }, 500);
  }, [id, navigate]);

  if (loading) {
    return (
      <div className="h-[60vh] flex items-center justify-center">
        <Loader size="md" />
      </div>
    );
  }

  if (!student) return null;

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Back Header */}
      <div className="flex items-center justify-between">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => navigate('/students')}
          leftIcon={<IoArrowBackOutline size={16} />}
          className="text-xs font-bold"
        >
          Back to Students
        </Button>
        <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider">
          Student ID: {student.id}
        </span>
      </div>

      {/* Main Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Panel: Profile Summary Card */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          {/* Main Card */}
          <div className="glass-card rounded-2xl p-6 flex flex-col items-center text-center">
            <img
              src={student.avatar}
              alt={student.name}
              className="h-28 w-28 rounded-2xl object-cover ring-4 ring-slate-100 dark:ring-slate-800 shadow-md"
            />
            <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100 mt-4 font-heading">
              {student.name}
            </h2>
            <span className="inline-flex items-center px-3 py-1 rounded-full text-[10px] font-bold bg-brand-50 dark:bg-brand-950/30 text-brand-600 dark:text-brand-400 uppercase tracking-wider mt-2">
              {student.grade}
            </span>
            <p className="text-[11px] text-slate-400 dark:text-slate-500 font-bold mt-1.5 uppercase">
              Roll ID: {student.rollNo}
            </p>

            <div className="w-full border-t border-slate-100 dark:border-slate-800/80 my-5" />

            {/* Info details */}
            <div className="w-full space-y-4 text-left text-xs font-semibold text-slate-500 dark:text-slate-400">
              <div className="flex items-start gap-2.5">
                <IoCalendarOutline className="text-slate-400 mt-0.5" size={16} />
                <div className="flex flex-col">
                  <span className="text-[10px] text-slate-400 uppercase">Date of Birth</span>
                  <span className="text-slate-800 dark:text-slate-200 mt-0.5">{student.dob}</span>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <IoMailOutline className="text-slate-400 mt-0.5" size={16} />
                <div className="flex flex-col">
                  <span className="text-[10px] text-slate-400 uppercase">Email Address</span>
                  <span className="text-slate-800 dark:text-slate-200 mt-0.5 break-all">{student.email}</span>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <IoCallOutline className="text-slate-400 mt-0.5" size={16} />
                <div className="flex flex-col">
                  <span className="text-[10px] text-slate-400 uppercase">Phone Number</span>
                  <span className="text-slate-800 dark:text-slate-200 mt-0.5">{student.phone}</span>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <IoLocationOutline className="text-slate-400 mt-0.5" size={16} />
                <div className="flex flex-col">
                  <span className="text-[10px] text-slate-400 uppercase">Home Address</span>
                  <span className="text-slate-800 dark:text-slate-200 mt-0.5">{student.address}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Parent Info Card */}
          <div className="glass-card rounded-2xl p-6">
            <h3 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-4">
              Parent & Guardian Info
            </h3>
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 bg-slate-100 dark:bg-slate-800 rounded-xl flex items-center justify-center text-slate-500">
                <IoPersonOutline size={20} />
              </div>
              <div className="flex flex-col min-w-0">
                <span className="text-xs font-bold text-slate-800 dark:text-slate-200">
                  {student.parentName}
                </span>
                <span className="text-[10px] text-slate-400 dark:text-slate-500 mt-0.5">
                  Primary Guardian • Mother/Father
                </span>
              </div>
            </div>
            <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-xs font-bold text-brand-600 dark:text-brand-400">
              <span>Contact Phone:</span>
              <span>{student.phone}</span>
            </div>
          </div>
        </div>

        {/* Right Panel: Academic, Attendance, Finance, Library Tabs */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          {/* Tab Selector */}
          <div className="flex border-b border-slate-200 dark:border-slate-800 gap-6 overflow-x-auto scrollbar-none select-none">
            {[
              { id: 'academic', label: 'Academic Grades', icon: IoSchoolOutline },
              { id: 'finance', label: 'Fees & Invoices', icon: IoCashOutline },
              { id: 'library', label: 'Library Logs', icon: IoBookOutline }
            ].map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    "pb-3.5 text-sm font-bold tracking-wide transition-all border-b-2 cursor-pointer flex items-center gap-2 whitespace-nowrap",
                    activeTab === tab.id
                      ? "border-brand-600 text-brand-600 dark:text-brand-400"
                      : "border-transparent text-slate-400 hover:text-slate-600"
                  )}
                >
                  <Icon size={16} />
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Tab Panels */}
          <div className="glass-card rounded-2xl p-6 min-h-[400px]">
            {/* Academic Panel */}
            {activeTab === 'academic' && (
              <div className="space-y-6">
                <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wide font-heading">
                  Term Grade Growth Analytics
                </h3>
                
                <div className="w-full h-64">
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
                      <Line type="monotone" name="Math (%)" dataKey="math" stroke="#8b5cf6" strokeWidth={2.5} />
                      <Line type="monotone" name="Science (%)" dataKey="science" stroke="#0ea5e9" strokeWidth={2.5} />
                      <Line type="monotone" name="English (%)" dataKey="english" stroke="#10b981" strokeWidth={2.5} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>

                <div className="border-t border-slate-100 dark:border-slate-800/80 pt-6">
                  <h4 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-3">
                    Recent Subject Marks Breakdown
                  </h4>
                  <div className="overflow-x-auto rounded-xl border border-slate-100 dark:border-slate-800">
                    <table className="w-full border-collapse text-left text-xs font-semibold">
                      <thead className="bg-slate-50/50 dark:bg-slate-900/30 text-[10px] text-slate-400 uppercase border-b border-slate-100 dark:border-slate-800">
                        <tr>
                          <th className="px-4 py-3">Subject</th>
                          <th className="px-4 py-3">Obtained Marks</th>
                          <th className="px-4 py-3">Grade</th>
                          <th className="px-4 py-3 text-right">Remarks</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60 text-slate-700 dark:text-slate-300">
                        <tr>
                          <td className="px-4 py-3.5 font-bold text-slate-800 dark:text-slate-200">Advanced Mathematics</td>
                          <td className="px-4 py-3.5">95/100</td>
                          <td className="px-4 py-3.5"><span className="px-2 py-0.5 bg-emerald-50 text-emerald-600 dark:bg-emerald-950/20 rounded font-bold">A+</span></td>
                          <td className="px-4 py-3.5 text-right text-slate-400">Excellent progress</td>
                        </tr>
                        <tr>
                          <td className="px-4 py-3.5 font-bold text-slate-800 dark:text-slate-200">Molecular Science</td>
                          <td className="px-4 py-3.5">94/100</td>
                          <td className="px-4 py-3.5"><span className="px-2 py-0.5 bg-emerald-50 text-emerald-600 dark:bg-emerald-950/20 rounded font-bold">A+</span></td>
                          <td className="px-4 py-3.5 text-right text-slate-400">Exceptional work</td>
                        </tr>
                        <tr>
                          <td className="px-4 py-3.5 font-bold text-slate-800 dark:text-slate-200">English Literature</td>
                          <td className="px-4 py-3.5">95/100</td>
                          <td className="px-4 py-3.5"><span className="px-2 py-0.5 bg-emerald-50 text-emerald-600 dark:bg-emerald-950/20 rounded font-bold">A+</span></td>
                          <td className="px-4 py-3.5 text-right text-slate-400">Fluent vocabulary</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {/* Finance Panel */}
            {activeTab === 'finance' && (
              <div className="space-y-4">
                <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wide font-heading mb-4">
                  Fee Payments & Invoices Ledger
                </h3>

                <div className="overflow-x-auto rounded-xl border border-slate-100 dark:border-slate-800">
                  <table className="w-full border-collapse text-left text-xs font-semibold">
                    <thead className="bg-slate-50/50 dark:bg-slate-900/30 text-[10px] text-slate-400 uppercase border-b border-slate-100 dark:border-slate-800">
                      <tr>
                        <th className="px-4 py-3">Description</th>
                        <th className="px-4 py-3">Invoice Amount</th>
                        <th className="px-4 py-3">Due/Paid Date</th>
                        <th className="px-4 py-3 text-right">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60 text-slate-700 dark:text-slate-300">
                      {MOCK_FEES.map((fee) => (
                        <tr key={fee.id}>
                          <td className="px-4 py-3.5 font-bold text-slate-800 dark:text-slate-200">{fee.desc}</td>
                          <td className="px-4 py-3.5">₹{fee.amount}</td>
                          <td className="px-4 py-3.5">{fee.date}</td>
                          <td className="px-4 py-3.5 text-right">
                            <span className={cn(
                              "px-2 py-0.5 rounded-full text-[10px] font-black uppercase border",
                              fee.status === 'Paid'
                                ? "bg-emerald-50 text-emerald-600 dark:bg-emerald-950/20 border-emerald-100 dark:border-emerald-950/10"
                                : "bg-rose-50 text-rose-600 dark:bg-rose-950/20 border-rose-100 dark:border-rose-950/10"
                            )}>
                              {fee.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Library Panel */}
            {activeTab === 'library' && (
              <div className="space-y-4">
                <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wide font-heading mb-4">
                  Library Book Issue History
                </h3>

                <div className="overflow-x-auto rounded-xl border border-slate-100 dark:border-slate-800">
                  <table className="w-full border-collapse text-left text-xs font-semibold">
                    <thead className="bg-slate-50/50 dark:bg-slate-900/30 text-[10px] text-slate-400 uppercase border-b border-slate-100 dark:border-slate-800">
                      <tr>
                        <th className="px-4 py-3">Book Title</th>
                        <th className="px-4 py-3">Issue Date</th>
                        <th className="px-4 py-3">Due Date</th>
                        <th className="px-4 py-3 text-right">Return Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60 text-slate-700 dark:text-slate-300">
                      {MOCK_BOOKS.map((book) => (
                        <tr key={book.id}>
                          <td className="px-4 py-3.5 font-bold text-slate-800 dark:text-slate-200">{book.title}</td>
                          <td className="px-4 py-3.5">{book.issueDate}</td>
                          <td className="px-4 py-3.5">{book.dueDate}</td>
                          <td className="px-4 py-3.5 text-right">
                            <span className={cn(
                              "px-2 py-0.5 rounded-full text-[10px] font-black uppercase border",
                              book.status === 'Returned'
                                ? "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300 border-slate-200 dark:border-slate-700"
                                : "bg-sky-50 text-sky-600 dark:bg-sky-950/20 border-sky-100 dark:border-sky-950/10"
                            )}>
                              {book.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
