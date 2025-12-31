
import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { CalendarMode } from '../types';

const data = [
  { name: 'Jan', value: 80 },
  { name: 'Feb', value: 75 },
  { name: 'Mar', value: 95 },
  { name: 'Apr', value: 85 },
  { name: 'May', value: 110 },
  { name: 'Jun', value: 100 },
];

const pieData = [
  { name: 'Won', value: 55, color: '#e2e8f0' },
  { name: 'Lost', value: 12, color: '#64748b' },
  { name: 'Pending', value: 20, color: '#334155' },
  { name: 'Proposal', value: 13, color: '#000000' },
];

interface SalesPerformanceChartProps {
  mode?: CalendarMode;
}

// Fix: Added mode prop to SalesPerformanceChart to match its usage in Dashboard.tsx
export const SalesPerformanceChart: React.FC<SalesPerformanceChartProps> = ({ mode }) => {
  return (
    <div className="h-64 w-full mt-4">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data}>
          <defs>
            <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#374151" stopOpacity={0.1}/>
              <stop offset="95%" stopColor="#374151" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <XAxis 
            dataKey="name" 
            axisLine={false} 
            tickLine={false} 
            tick={{fontSize: 12, fill: '#94a3b8'}}
            dy={10}
          />
          <Tooltip 
            contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
          />
          <Area 
            type="monotone" 
            dataKey="value" 
            stroke="#374151" 
            strokeWidth={3}
            fillOpacity={1} 
            fill="url(#colorValue)" 
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export const DealDistributionChart: React.FC = () => {
  return (
    <div className="h-48 w-48 relative mx-auto lg:mx-0">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={pieData}
            innerRadius={65}
            outerRadius={80}
            paddingAngle={2}
            dataKey="value"
            stroke="none"
          >
            {pieData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
        </PieChart>
      </ResponsiveContainer>
      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
        <span className="text-3xl font-bold text-slate-900 dark:text-white">20</span>
        <span className="text-[10px] text-slate-400 uppercase tracking-wider font-bold">Total Deals</span>
      </div>
    </div>
  );
};
