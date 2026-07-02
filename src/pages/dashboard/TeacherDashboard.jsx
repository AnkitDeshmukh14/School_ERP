import React from 'react';
import { StatCard } from '../../components/dashboard/StatCard';
import { ClassAttendanceChart } from '../../components/dashboard/DashboardCharts';
import { UpcomingEvents } from '../../components/dashboard/UpcomingEvents';
import { IoPeopleOutline, IoSchoolOutline, IoCalendarOutline, IoReaderOutline, IoTimeOutline, IoLocationOutline } from 'react-icons/io5';

// Mock data specific to teacher
const MOCK_ATTENDANCE_COMP = [
  { grade: 'Grade 9-A', boys: 92, girls: 95 },
  { grade: 'Grade 9-B', boys: 89, girls: 94 },
  { grade: 'Grade 10-A', boys: 95, girls: 96 },
  { grade: 'Grade 10-B', boys: 91, girls: 93 },
  { grade: 'Grade 11-A', boys: 94, girls: 97 }
];

const MOCK_PERIODS = [
  { id: 1, subject: 'Mathematics', class: 'Grade 10-A', time: '09:00 AM - 09:55 AM', room: 'Room 302, Block B' },
  { id: 2, subject: 'Calculus', class: 'Grade 12-C', time: '10:00 AM - 10:55 AM', room: 'Lab 2, Science Wing' },
  { id: 3, subject: 'Algebra basics', class: 'Grade 8-B', time: '11:15 AM - 12:10 PM', room: 'Room 105, Block A' },
  { id: 4, subject: 'Geometry Advanced', class: 'Grade 11-A', time: '01:30 PM - 02:25 PM', room: 'Room 401, Block B' }
];

const MOCK_EVENTS = [
  { id: 1, month: 'Jun', day: '28', title: 'Grade 10 Calculus Seminar', time: '02:30 PM', location: 'Seminar Room 1', type: 'event' },
  { id: 2, month: 'Jul', day: '02', title: 'Mathematics Exam Prep', time: '09:00 AM', location: 'Main Examination Hall', type: 'exam' },
  { id: 3, month: 'Jul', day: '15', title: 'Summer Vacation Break', time: 'All Day', location: 'Campus Wide', type: 'holiday' }
];

export default function TeacherDashboard() {
  return (
    <div className="space-y-6">
      {/* Metric Cards Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <StatCard
          title="Assigned Classes"
          value="4 Classes"
          icon={IoPeopleOutline}
          trend="Grades 9-12"
          trendType="neutral"
          description="active syllabus"
        />
        <StatCard
          title="Total Students"
          value="162 Students"
          icon={IoSchoolOutline}
          trend="Avg 40/class"
          trendType="neutral"
          description="total enrollment"
        />
        <StatCard
          title="Avg Attendance"
          value="94.2%"
          icon={IoCalendarOutline}
          trend="+1.2%"
          trendType="up"
          description="vs last week"
          variant="success"
        />
        <StatCard
          title="Grading Status"
          value="42/48 Papers"
          icon={IoReaderOutline}
          trend="87.5% done"
          trendType="up"
          description="pending review"
        />
      </div>

      {/* Timetable Schedule and Attendance Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Schedule List */}
        <div className="lg:col-span-2 glass-card rounded-2xl p-6">
          <div className="flex items-center gap-2 mb-6">
            <IoTimeOutline className="text-brand-600 dark:text-brand-400" size={20} />
            <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100 uppercase tracking-wide font-heading">
              Today's Lecture Schedule
            </h3>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {MOCK_PERIODS.map((period) => (
              <div
                key={period.id}
                className="p-4 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/10 hover:border-brand-500/30 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex justify-between items-start gap-2">
                    <span className="text-sm font-bold text-slate-800 dark:text-slate-100 truncate">
                      {period.subject}
                    </span>
                    <span className="text-[10px] font-black uppercase bg-brand-50 dark:bg-brand-950/30 text-brand-600 dark:text-brand-400 px-2 py-0.5 rounded-md border border-brand-100/50 dark:border-brand-950/20">
                      {period.class}
                    </span>
                  </div>
                  
                  <span className="text-[11px] font-bold text-slate-400 dark:text-slate-500 flex items-center gap-1.5 mt-2.5">
                    <IoTimeOutline size={12} /> {period.time}
                  </span>
                </div>
                
                <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 flex items-center gap-1.5 mt-2 pt-2 border-t border-slate-100 dark:border-slate-800/80">
                  <IoLocationOutline size={12} /> {period.room}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Calendar notices */}
        <div className="glass-card rounded-2xl p-6">
          <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100 uppercase tracking-wide font-heading mb-6">
            My Calendar Events
          </h3>
          <UpcomingEvents events={MOCK_EVENTS} />
        </div>
      </div>

      {/* Attendance Chart row */}
      <div className="grid grid-cols-1 gap-6">
        <div className="glass-card rounded-2xl p-6">
          <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100 uppercase tracking-wide font-heading mb-4">
            Grade-Wise Student Attendance Analysis
          </h3>
          <ClassAttendanceChart data={MOCK_ATTENDANCE_COMP} />
        </div>
      </div>
    </div>
  );
}
