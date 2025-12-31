
import React from 'react';
import { DASHBOARD_METRICS, BEST_REPS } from '../constants';
import { SalesPerformanceChart, DealDistributionChart } from '../components/Charts';
import { ViewType, DateRange } from '../types';

interface DashboardProps {
  onNavigate: (view: ViewType) => void;
  showToast: (msg: string, type?: 'success' | 'info') => void;
  dateRange: DateRange;
  onOpenCalendar: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ onNavigate, showToast, dateRange, onOpenCalendar }) => {
  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    showToast('Dashboard link copied to clipboard!');
  };

  const getActivePeriodLabel = () => {
    if (dateRange.mode === 'day') return 'Today';
    if (dateRange.mode === 'week') return 'This Week';
    if (dateRange.mode === 'month') return 'This Month';
    return `${dateRange.start.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} - ${dateRange.end.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}`;
  };

  const highContrastBtn = "flex items-center gap-2 px-4 py-2 bg-white dark:bg-slate-950 border border-slate-900 dark:border-slate-100 rounded-xl text-sm font-bold text-slate-900 dark:text-slate-100 hover:bg-slate-900 hover:text-white dark:hover:bg-slate-100 dark:hover:text-slate-950 transition-all duration-200 shadow-sm";

  return (
    <div className="p-6 space-y-6 bg-white dark:bg-slate-950 min-h-full">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Budgetdog</h2>
          <div className="flex items-center gap-2 bg-slate-100 dark:bg-slate-800 rounded-lg p-1 shadow-sm">
            <button 
              className="p-1 rounded bg-white dark:bg-slate-700 shadow-sm text-slate-700 dark:text-slate-200 hover:scale-105 active:scale-95 transition-all"
              onClick={handleCopyLink}
            >
              <span className="material-icons-outlined text-sm">link</span>
            </button>
            <button 
              className="p-1 rounded text-slate-400 hover:text-slate-600 transition-colors"
              onClick={() => showToast('ID copied to clipboard', 'info')}
            >
              <span className="material-icons-outlined text-sm">content_copy</span>
            </button>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button 
            className={highContrastBtn}
            onClick={() => showToast('Filter visibility opened', 'info')}
          >
            <span className="material-icons-outlined text-lg">filter_list</span>
            Filter
          </button>
          <button 
            className={highContrastBtn}
            onClick={onOpenCalendar}
          >
            <span className="material-icons-outlined text-lg">calendar_today</span>
            {getActivePeriodLabel()}
            <span className="material-icons-outlined text-lg opacity-80">expand_more</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {DASHBOARD_METRICS.map((metric, i) => (
          <div 
            key={i} 
            className="bg-white dark:bg-slate-900 px-5 py-4 rounded-xl shadow-sm border border-slate-100 dark:border-slate-800 flex flex-col justify-between hover:shadow-md transition-all h-28 group"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-bold text-slate-500 dark:text-slate-400 tracking-tight">{metric.label}</p>
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mt-1">
                  {/* Simulate different values for different modes */}
                  {typeof metric.value === 'number' && dateRange.mode === 'month' ? Math.floor(metric.value * 4) : metric.value}
                </h3>
              </div>
              {metric.trend && (
                <span className={`text-[11px] font-bold px-2 py-0.5 rounded-md ${
                  metric.trend > 0 ? 'text-green-600 bg-green-50 dark:bg-green-900/20' : 'text-red-600 bg-red-50 dark:bg-red-900/20'
                }`}>
                  {metric.trend > 0 ? '+' : ''}{metric.trend}%
                </span>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-100 dark:border-slate-800 p-6 flex flex-col h-full relative overflow-hidden group">
          <div className="flex justify-between items-start mb-4 relative z-10">
            <div>
              <h3 className="text-slate-500 dark:text-slate-400 font-bold text-sm">
                {dateRange.mode === 'week' ? 'Weekly Revenue Performance' : 'Sales Performance'}
              </h3>
              <div className="flex items-baseline gap-2 mt-1">
                <span className="text-3xl font-bold text-slate-900 dark:text-white">
                  {dateRange.mode === 'month' ? '$640,000' : '$160,000'}
                </span>
                <span className="text-xs font-bold text-green-600 bg-green-50 dark:bg-green-900/20 px-2 py-0.5 rounded-full flex items-center">
                  <span className="material-icons-outlined text-[10px] mr-1">arrow_upward</span> 12.5%
                </span>
              </div>
            </div>
          </div>
          <SalesPerformanceChart mode={dateRange.mode} />
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-100 dark:border-slate-800 p-6 flex flex-col h-full">
          <div className="mb-4">
            <h3 className="text-slate-500 dark:text-slate-400 font-bold text-sm">Deal Stage Distribution</h3>
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-between h-full gap-8">
            <DealDistributionChart />
            <div className="flex flex-col gap-3 flex-1 w-full">
              {[
                { label: 'Won', val: '55%', color: 'bg-slate-300 dark:bg-slate-600' },
                { label: 'Lost', val: '12%', color: 'bg-slate-500 dark:bg-slate-400' },
                { label: 'Pending', val: '20%', color: 'bg-slate-700 dark:bg-slate-300' },
                { label: 'Proposal', val: '13%', color: 'bg-slate-900 dark:bg-white' },
              ].map((item, idx) => (
                <div key={idx} className="flex items-center justify-between group">
                  <div className="flex items-center gap-3">
                    <span className={`w-2.5 h-2.5 rounded-full ${item.color}`}></span>
                    <span className="text-sm font-bold text-slate-600 dark:text-slate-400 group-hover:text-slate-900 dark:group-hover:text-white transition-colors">{item.label}</span>
                  </div>
                  <span className="text-sm font-bold text-slate-900 dark:text-white">{item.val}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pb-6">
        <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Sales Rep Profile</h3>
            <button 
              className="text-sm text-indigo-600 dark:text-indigo-400 font-bold hover:underline transition-all"
              onClick={() => onNavigate('members')}
            >View All</button>
          </div>
          <div className="space-y-4">
            {BEST_REPS.slice(0, 5).map((rep) => (
              <div 
                key={rep.id} 
                className="flex items-start justify-between p-4 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-all border border-slate-50 dark:border-slate-800/50 hover:border-slate-100 dark:hover:border-slate-700 cursor-pointer"
                onClick={() => showToast('Opening profile for ' + rep.name, 'info')}
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center font-bold text-lg text-slate-900 dark:text-white shadow-sm shrink-0">{rep.initials}</div>
                  <div>
                    <p className="text-base font-bold text-slate-900 dark:text-white">{rep.name}</p>
                    <p className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-2">{rep.role}</p>
                    <div className="flex flex-col gap-1 text-[11px] text-slate-500 dark:text-slate-400">
                      <div className="flex items-center gap-1.5 hover:text-indigo-500 transition-colors">
                        <span className="material-icons-outlined text-[14px]">email</span> {rep.email}
                      </div>
                      <div className="flex items-center gap-1.5 hover:text-indigo-500 transition-colors">
                        <span className="material-icons-outlined text-[14px]">phone</span> {rep.phone}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 p-6 flex flex-col">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-slate-800 dark:text-white">Best Sales Reps</h3>
            <button 
              className="flex items-center gap-1.5 text-[10px] font-bold text-slate-400 dark:text-slate-500 bg-slate-50 dark:bg-slate-800/50 px-2.5 py-1.5 rounded-lg uppercase tracking-wider hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors border border-transparent hover:border-slate-200"
              onClick={onOpenCalendar}
            >
              <span className="material-icons-outlined text-xs">calendar_today</span> {getActivePeriodLabel().toUpperCase()}
            </button>
          </div>
          
          <div className="space-y-2 flex-1">
            {BEST_REPS.map((rep, idx) => {
              const rank = idx + 1;
              const isFirst = rank === 1;
              const isTopThree = rank <= 3 && rank > 1;

              return (
                <div 
                  key={rep.id} 
                  className={`flex items-center px-4 py-4 rounded-xl transition-all border group cursor-pointer ${
                    isFirst 
                      ? 'bg-[#FFFBEB] dark:bg-amber-900/10 border-[#FEF3C7] dark:border-amber-900/20 shadow-sm' 
                      : isTopThree
                        ? 'bg-[#F8FAFC] dark:bg-slate-800/50 border-[#F1F5F9] dark:border-slate-800'
                        : 'bg-white dark:bg-slate-900 border-transparent hover:bg-slate-50 dark:hover:bg-slate-800'
                  }`}
                  onClick={() => showToast('Details for ' + rep.name, 'info')}
                >
                  <div className={`w-10 font-bold text-sm shrink-0 ${isFirst ? 'text-[#D97706]' : 'text-[#94A3B8]'}`}>
                    #{rank}
                  </div>
                  
                  <div className="w-10 h-10 rounded-full bg-white dark:bg-slate-700 text-slate-700 dark:text-white shadow-sm border border-slate-100 dark:border-slate-600 flex items-center justify-center font-bold text-[11px] mr-4 shrink-0 transition-transform group-hover:scale-110">
                    {rep.initials}
                  </div>
                  
                  <div className="flex-1">
                    <div className="font-bold text-[15px] text-slate-900 dark:text-white leading-none">
                      {rep.name}
                    </div>
                    <div className="text-[12px] text-slate-400 dark:text-slate-500 mt-1">
                      {rep.calls} calls set
                    </div>
                  </div>
                  
                  <div className="font-bold text-[15px] text-slate-900 dark:text-white text-right">
                    ${rep.revenue.toLocaleString()}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
