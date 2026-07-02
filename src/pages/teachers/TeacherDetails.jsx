import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { teacherService } from '../../services/teacherData';
import { Loader } from '../../components/ui/Loader';
import { Button } from '../../components/ui/Button';
import { 
  IoArrowBackOutline, IoPersonOutline, IoSchoolOutline, IoCalendarOutline, 
  IoMailOutline, IoCallOutline, IoLocationOutline, IoCashOutline, IoDocumentTextOutline 
} from 'react-icons/io5';
import { cn } from '../../utils/cn';
import toast from 'react-hot-toast';

// Mock data specific to teachers
const MOCK_CLASSES = [
  { id: 1, grade: 'Grade 10-A', subject: 'Advanced Calculus', time: '09:00 AM - 09:55 AM', room: 'Room 302' },
  { id: 2, grade: 'Grade 12-C', subject: 'Integration Limits', time: '10:00 AM - 10:55 AM', room: 'Physics Lab' },
  { id: 3, grade: 'Grade 11-A', subject: 'Geometry Advanced', time: '01:30 PM - 02:25 PM', room: 'Room 401' }
];

const MOCK_SALARIES = [
  { id: 1, month: 'May 2026', base: 4500, bonus: 150, slip: '#SLP-9028', status: 'Cleared', date: '2026-06-01' },
  { id: 2, month: 'April 2026', base: 4500, bonus: 0, slip: '#SLP-8711', status: 'Cleared', date: '2026-05-01' },
  { id: 3, month: 'March 2026', base: 4500, bonus: 100, slip: '#SLP-8540', status: 'Cleared', date: '2026-04-01' }
];

const MOCK_LEAVES = [
  { id: 1, duration: '2 days (2026-05-15 to 2026-05-17)', type: 'Medical Leave', status: 'Approved', reason: 'Routine health checkup' },
  { id: 2, duration: '1 day (2026-04-02)', type: 'Casual Leave', status: 'Approved', reason: 'Personal work' }
];

export default function TeacherDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [teacher, setTeacher] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('classes'); // classes | salary | leaves

  useEffect(() => {
    setLoading(true);
    // Simulate API load
    setTimeout(() => {
      const data = teacherService.getById(id);
      if (data) {
        setTeacher(data);
      } else {
        toast.error('Teacher profile not found.');
        navigate('/teachers');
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

  if (!teacher) return null;

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Back Button */}
      <div className="flex items-center justify-between">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => navigate('/teachers')}
          leftIcon={<IoArrowBackOutline size={16} />}
          className="text-xs font-bold"
        >
          Back to Teachers
        </Button>
        <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider">
          Staff ID: {teacher.id}
        </span>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Card: Summary */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          <div className="glass-card rounded-2xl p-6 flex flex-col items-center text-center">
            <img
              src={teacher.avatar}
              alt={teacher.name}
              className="h-28 w-28 rounded-2xl object-cover ring-4 ring-slate-100 dark:ring-slate-800 shadow-md"
            />
            <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100 mt-4 font-heading">
              {teacher.name}
            </h2>
            <span className="inline-flex items-center px-3 py-1 rounded-full text-[10px] font-bold bg-brand-50 dark:bg-brand-950/30 text-brand-600 dark:text-brand-400 uppercase tracking-wider mt-2">
              {teacher.designation}
            </span>
            <p className="text-[11px] text-slate-400 dark:text-slate-500 font-bold mt-1.5 uppercase">
              {teacher.department} Department
            </p>

            <div className="w-full border-t border-slate-100 dark:border-slate-800/80 my-5" />

            {/* General Info */}
            <div className="w-full space-y-4 text-left text-xs font-semibold text-slate-500 dark:text-slate-400">
              <div className="flex items-start gap-2.5">
                <IoCalendarOutline className="text-slate-400 mt-0.5" size={16} />
                <div className="flex flex-col">
                  <span className="text-[10px] text-slate-400 uppercase">Employee ID</span>
                  <span className="text-slate-800 dark:text-slate-200 mt-0.5">{teacher.empId}</span>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <IoMailOutline className="text-slate-400 mt-0.5" size={16} />
                <div className="flex flex-col">
                  <span className="text-[10px] text-slate-400 uppercase">Email Address</span>
                  <span className="text-slate-800 dark:text-slate-200 mt-0.5 break-all">{teacher.email}</span>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <IoCallOutline className="text-slate-400 mt-0.5" size={16} />
                <div className="flex flex-col">
                  <span className="text-[10px] text-slate-400 uppercase">Phone Number</span>
                  <span className="text-slate-800 dark:text-slate-200 mt-0.5">{teacher.phone}</span>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <IoLocationOutline className="text-slate-400 mt-0.5" size={16} />
                <div className="flex flex-col">
                  <span className="text-[10px] text-slate-400 uppercase">Home Address</span>
                  <span className="text-slate-800 dark:text-slate-200 mt-0.5">{teacher.address}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Salary Summary Card */}
          <div className="glass-card rounded-2xl p-6">
            <h3 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-4">
              Contract & Payroll
            </h3>
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 bg-slate-100 dark:bg-slate-800 rounded-xl flex items-center justify-center text-slate-500">
                <IoCashOutline size={20} />
              </div>
              <div className="flex flex-col min-w-0">
                <span className="text-xs font-bold text-slate-800 dark:text-slate-200">
                  ₹{teacher.salary.toLocaleString()}/month
                </span>
                <span className="text-[10px] text-slate-400 dark:text-slate-500 mt-0.5">
                  Base Pay Rate • Permanent Contract
                </span>
              </div>
            </div>
            <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-xs font-bold text-emerald-600 dark:text-emerald-400">
              <span>Payroll Status:</span>
              <span>Cleared (May)</span>
            </div>
          </div>
        </div>

        {/* Right Panel: Tabs content */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          {/* Tab Selector */}
          <div className="flex border-b border-slate-200 dark:border-slate-800 gap-6 overflow-x-auto scrollbar-none select-none">
            {[
              { id: 'classes', label: 'Allocated timetables', icon: IoSchoolOutline },
              { id: 'salary', label: 'Salary Ledger', icon: IoCashOutline },
              { id: 'leaves', label: 'Leaves Tracker', icon: IoCalendarOutline }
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
            {/* Timetable Panel */}
            {activeTab === 'classes' && (
              <div className="space-y-4">
                <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wide font-heading mb-4">
                  Class Room Schedule Allocations
                </h3>
                <div className="overflow-x-auto rounded-xl border border-slate-100 dark:border-slate-800">
                  <table className="w-full border-collapse text-left text-xs font-semibold">
                    <thead className="bg-slate-50/50 dark:bg-slate-900/30 text-[10px] text-slate-400 uppercase border-b border-slate-100 dark:border-slate-800">
                      <tr>
                        <th className="px-4 py-3">Allocated Class</th>
                        <th className="px-4 py-3">Assigned Subject</th>
                        <th className="px-4 py-3">Lecture Timings</th>
                        <th className="px-4 py-3 text-right">Classroom</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60 text-slate-700 dark:text-slate-300">
                      {MOCK_CLASSES.map((cls) => (
                        <tr key={cls.id}>
                          <td className="px-4 py-3.5 font-bold text-slate-800 dark:text-slate-200">{cls.grade}</td>
                          <td className="px-4 py-3.5">{cls.subject}</td>
                          <td className="px-4 py-3.5">{cls.time}</td>
                          <td className="px-4 py-3.5 text-right text-slate-400">{cls.room}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Salary Panel */}
            {activeTab === 'salary' && (
              <div className="space-y-4">
                <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wide font-heading mb-4">
                  Staff Monthly Salary logs
                </h3>
                <div className="overflow-x-auto rounded-xl border border-slate-100 dark:border-slate-800">
                  <table className="w-full border-collapse text-left text-xs font-semibold">
                    <thead className="bg-slate-50/50 dark:bg-slate-900/30 text-[10px] text-slate-400 uppercase border-b border-slate-100 dark:border-slate-800">
                      <tr>
                        <th className="px-4 py-3">Payment Term</th>
                        <th className="px-4 py-3">Base Pay</th>
                        <th className="px-4 py-3">Incentives/Bonus</th>
                        <th className="px-4 py-3">Transaction Date</th>
                        <th className="px-4 py-3">Slip Reference</th>
                        <th className="px-4 py-3 text-right">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60 text-slate-700 dark:text-slate-300">
                      {MOCK_SALARIES.map((sal) => (
                        <tr key={sal.id}>
                          <td className="px-4 py-3.5 font-bold text-slate-800 dark:text-slate-200">{sal.month}</td>
                          <td className="px-4 py-3.5">₹{sal.base}</td>
                          <td className="px-4 py-3.5">₹{sal.bonus}</td>
                          <td className="px-4 py-3.5">{sal.date}</td>
                          <td className="px-4 py-3.5 font-mono text-[10px]">{sal.slip}</td>
                          <td className="px-4 py-3.5 text-right">
                            <span className="px-2 py-0.5 bg-emerald-50 text-emerald-600 dark:bg-emerald-950/20 rounded-full border border-emerald-100 dark:border-emerald-950/10 font-bold uppercase text-[10px]">
                              {sal.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Leaves Panel */}
            {activeTab === 'leaves' && (
              <div className="space-y-6">
                <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wide font-heading">
                  Leave Balance Summary
                </h3>

                <div className="grid grid-cols-3 gap-4">
                  <div className="p-4 rounded-xl border border-slate-100 dark:border-slate-800 text-center bg-slate-50/50 dark:bg-slate-900/10">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Annual Leaves</span>
                    <span className="text-xl font-black text-slate-800 dark:text-slate-200 block mt-1">24 days</span>
                  </div>
                  <div className="p-4 rounded-xl border border-slate-100 dark:border-slate-800 text-center bg-emerald-50/20 dark:bg-emerald-950/10">
                    <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider block">Leaves Taken</span>
                    <span className="text-xl font-black text-emerald-600 dark:text-emerald-400 block mt-1">3 days</span>
                  </div>
                  <div className="p-4 rounded-xl border border-slate-100 dark:border-slate-800 text-center bg-brand-50/20 dark:bg-brand-950/10">
                    <span className="text-[10px] font-bold text-brand-600 dark:text-brand-400 uppercase tracking-wider block">Leaves Balance</span>
                    <span className="text-xl font-black text-brand-600 dark:text-brand-400 block mt-1">21 days</span>
                  </div>
                </div>

                <div>
                  <h4 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-3">
                    Recent Leave Request Logs
                  </h4>
                  
                  <div className="space-y-3">
                    {MOCK_LEAVES.map((leave) => (
                      <div
                        key={leave.id}
                        className="p-3.5 rounded-xl border border-slate-100 dark:border-slate-800/80 bg-slate-50/20 dark:bg-slate-900/10 flex flex-col gap-1"
                      >
                        <div className="flex justify-between items-center text-xs">
                          <span className="font-bold text-slate-800 dark:text-slate-200">{leave.type}</span>
                          <span className="px-2 py-0.5 bg-emerald-50 text-emerald-600 dark:bg-emerald-950/20 border border-emerald-100 dark:border-emerald-950/10 font-bold rounded-full text-[9px] uppercase tracking-wide">
                            {leave.status}
                          </span>
                        </div>
                        <p className="text-[10px] text-slate-400 dark:text-slate-500 font-bold">
                          Duration: {leave.duration}
                        </p>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 font-semibold mt-1 italic">
                          Reason: "{leave.reason}"
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
