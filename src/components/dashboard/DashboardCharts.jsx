import React from 'react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, BarChart, Bar, Legend, PieChart, Pie, Cell
} from 'recharts';
import { useTheme } from '../../contexts/ThemeContext';

// Color definitions based on theme
const COLORS = {
  brand: '#10b981',
  brandDark: '#34d399',
  success: '#10b981',
  info: '#0ea5e9',
  warning: '#f59e0b',
  danger: '#f43f5e',
  gridLight: '#e2e8f0',
  gridDark: '#334155',
  textLight: '#64748b',
  textDark: '#cbd5e1',
  tooltipBgLight: '#ffffff',
  tooltipBgDark: '#1e293b'
};

// 1. Fee Collection Area Chart (Target vs. Actual)
export function FeeCollectionChart({ data = [] }) {
  const { isDark } = useTheme();

  return (
    <div className="w-full h-80">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
          <defs>
            <linearGradient id="colorTarget" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={COLORS.info} stopOpacity={0.25}/>
              <stop offset="95%" stopColor={COLORS.info} stopOpacity={0}/>
            </linearGradient>
            <linearGradient id="colorCollected" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={COLORS.success} stopOpacity={0.25}/>
              <stop offset="95%" stopColor={COLORS.success} stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke={isDark ? COLORS.gridDark : COLORS.gridLight} vertical={false} />
          <XAxis 
            dataKey="month" 
            stroke={isDark ? COLORS.gridDark : COLORS.gridLight} 
            tick={{ fill: isDark ? COLORS.textDark : COLORS.textLight }}
            fontSize={11} 
            tickLine={false} 
          />
          <YAxis 
            stroke={isDark ? COLORS.gridDark : COLORS.gridLight} 
            tick={{ fill: isDark ? COLORS.textDark : COLORS.textLight }}
            fontSize={11} 
            tickLine={false} 
            axisLine={false} 
          />
          <Tooltip 
            contentStyle={{
              background: isDark ? COLORS.tooltipBgDark : COLORS.tooltipBgLight,
              borderColor: isDark ? '#334155' : '#e2e8f0',
              borderRadius: '12px',
              fontSize: '12px',
              color: isDark ? '#f1f5f9' : '#1e293b'
            }}
          />
          <Legend iconType="circle" wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }} />
          <Area type="monotone" name="Target" dataKey="target" stroke={COLORS.info} strokeWidth={2.5} fillOpacity={1} fill="url(#colorTarget)" />
          <Area type="monotone" name="Collected" dataKey="collected" stroke={COLORS.success} strokeWidth={2.5} fillOpacity={1} fill="url(#colorCollected)" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

// 2. Admissions Growth Line Chart (Academic Years comparison)
export function AdmissionsGrowthChart({ data = [] }) {
  const { isDark } = useTheme();

  return (
    <div className="w-full h-80">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 10, right: 15, left: -20, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke={isDark ? COLORS.gridDark : COLORS.gridLight} vertical={false} />
          <XAxis 
            dataKey="year" 
            stroke={isDark ? COLORS.gridDark : COLORS.gridLight} 
            tick={{ fill: isDark ? COLORS.textDark : COLORS.textLight }}
            fontSize={11} 
            tickLine={false} 
          />
          <YAxis 
            stroke={isDark ? COLORS.gridDark : COLORS.gridLight} 
            tick={{ fill: isDark ? COLORS.textDark : COLORS.textLight }}
            fontSize={11} 
            tickLine={false} 
            axisLine={false} 
          />
          <Tooltip 
            contentStyle={{
              background: isDark ? COLORS.tooltipBgDark : COLORS.tooltipBgLight,
              borderColor: isDark ? '#334155' : '#e2e8f0',
              borderRadius: '12px',
              fontSize: '12px',
              color: isDark ? '#f1f5f9' : '#1e293b'
            }}
          />
          <Legend iconType="circle" wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }} />
          <Line 
            type="monotone" 
            name="New Admissions" 
            dataKey="admissions" 
            stroke={isDark ? COLORS.brandDark : COLORS.brand} 
            strokeWidth={3} 
            activeDot={{ r: 6 }} 
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

// 3. Class Attendance Bar Chart (Boys vs. Girls overview)
export function ClassAttendanceChart({ data = [] }) {
  const { isDark } = useTheme();

  return (
    <div className="w-full h-80">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke={isDark ? COLORS.gridDark : COLORS.gridLight} vertical={false} />
          <XAxis 
            dataKey="grade" 
            stroke={isDark ? COLORS.gridDark : COLORS.gridLight} 
            tick={{ fill: isDark ? COLORS.textDark : COLORS.textLight }}
            fontSize={11} 
            tickLine={false} 
          />
          <YAxis 
            stroke={isDark ? COLORS.gridDark : COLORS.gridLight} 
            tick={{ fill: isDark ? COLORS.textDark : COLORS.textLight }}
            fontSize={11} 
            tickLine={false} 
            axisLine={false} 
          />
          <Tooltip 
            contentStyle={{
              background: isDark ? COLORS.tooltipBgDark : COLORS.tooltipBgLight,
              borderColor: isDark ? '#334155' : '#e2e8f0',
              borderRadius: '12px',
              fontSize: '12px',
              color: isDark ? '#f1f5f9' : '#1e293b'
            }}
          />
          <Legend iconType="circle" wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }} />
          <Bar name="Boys (%)" dataKey="boys" fill={COLORS.info} radius={[4, 4, 0, 0]} />
          <Bar name="Girls (%)" dataKey="girls" fill={COLORS.brand} radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

// 4. Pie Chart (Distribution)
export function GenderDistributionChart({ data = [] }) {
  const pieColors = [COLORS.brand, COLORS.info, COLORS.success];

  return (
    <div className="w-full h-64 flex flex-col items-center justify-center">
      <ResponsiveContainer width="100%" height="80%">
        <PieChart>
          <Pie
            data={data}
            innerRadius={60}
            outerRadius={80}
            paddingAngle={5}
            dataKey="value"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={pieColors[index % pieColors.length]} />
            ))}
          </Pie>
          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
      <div className="flex justify-center gap-6 mt-1 text-[11px] font-bold text-slate-500">
        {data.map((item, index) => (
          <div key={item.name} className="flex items-center gap-1.5">
            <span 
              className="h-2.5 w-2.5 rounded-full" 
              style={{ backgroundColor: pieColors[index % pieColors.length] }} 
            />
            <span>{item.name}: {item.value}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}
