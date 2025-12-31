
import React, { useMemo } from 'react';
import { DateRange, FilterConfig } from '../types';
import ShareDropdown from '../components/ShareDropdown';

interface RepPerformanceProps {
  repName: string;
  showToast: (msg: string, type?: 'success' | 'info') => void;
  dateRange: DateRange;
  onOpenCalendar: () => void;
  onOpenFilter: () => void;
  filterConfig: FilterConfig;
  allDates: string[];
}

const RepPerformance: React.FC<RepPerformanceProps> = ({ 
  repName, 
  showToast, 
  dateRange, 
  onOpenCalendar, 
  onOpenFilter, 
  filterConfig,
  allDates
}) => {
  const highContrastBtn = "flex items-center px-4 py-2 bg-white dark:bg-slate-950 border border-slate-900 dark:border-slate-100 rounded-xl text-sm font-bold text-slate-900 dark:text-slate-100 hover:bg-slate-900 hover:text-white dark:hover:bg-slate-100 dark:hover:text-slate-950 transition-all duration-200 shadow-sm";

  const gridData = useMemo(() => {
    const data: Record<string, Record<string, string | number>> = {};
    filterConfig.visibleRows.forEach(row => {
      data[row] = {};
      allDates.forEach(date => {
        data[row][date] = Math.random() > 0.3 ? Math.floor(Math.random() * 100) : '#N/A';
      });
    });
    return data;
  }, [filterConfig.visibleRows, allDates, dateRange]);

  const visibleDates = useMemo(() => 
    allDates.filter(d => filterConfig.visibleCols.includes(d))
  , [filterConfig.visibleCols, allDates]);

  return (
    <div className="p-6 h-full flex flex-col space-y-4 animate-in fade-in duration-500">
      <div className="flex items-center justify-between flex-shrink-0">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 flex items-center justify-center font-bold text-xl shadow-lg transform rotate-2 hover:rotate-0 transition-transform">
            {repName.charAt(0)}
          </div>
          <div>
            <h2 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">{repName} Journal</h2>
            <p className="text-[10px] text-slate-500 dark:text-slate-400 font-black uppercase tracking-[0.2em] mt-0.5">Performance Analytics</p>
          </div>
        </div>
        <div className="flex items-center space-x-3">
          <button 
            className={highContrastBtn}
            onClick={onOpenFilter}
          >
            <span className="material-icons-outlined text-lg mr-2">filter_list</span>
            Filter
          </button>
          <button 
            className={highContrastBtn}
            onClick={onOpenCalendar}
          >
            <span className="material-icons-outlined text-lg mr-2">calendar_today</span>
            Calendar
          </button>
          <ShareDropdown 
            title={`${repName}_Journal`}
            rows={filterConfig.visibleRows}
            cols={visibleDates}
            dataGetter={(row, col) => gridData[row]?.[col] ?? '#N/A'}
            showToast={showToast}
          />
        </div>
      </div>

      <div className="flex-1 w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-[32px] overflow-hidden shadow-sm flex flex-col">
        <div className="overflow-x-auto overflow-y-auto flex-1 custom-scrollbar">
          <table className="min-w-full divide-y divide-slate-200 dark:divide-slate-800 border-collapse">
            <thead className="bg-slate-50 dark:bg-slate-800 sticky top-0 z-20">
              <tr>
                <th 
                  className="px-6 py-4 text-left text-[11px] font-black text-slate-500 dark:text-slate-400 uppercase tracking-widest sticky left-0 bg-slate-50 dark:bg-slate-800 z-30 border-r border-slate-200 dark:border-slate-700 shadow-[2px_0_10px_rgba(0,0,0,0.05)]"
                  scope="col"
                >
                  Metric
                </th>
                {allDates.map((date) => (
                  filterConfig.visibleCols.includes(date) && (
                    <th 
                      key={date} 
                      className="px-6 py-4 text-left text-[11px] font-black text-slate-500 dark:text-slate-400 uppercase tracking-widest min-w-[140px]" 
                      scope="col"
                    >
                      {date}
                    </th>
                  )
                ))}
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-slate-900 divide-y divide-slate-100 dark:divide-slate-800">
              {filterConfig.visibleRows.map((metric, i) => (
                <tr 
                  key={metric} 
                  className="hover:bg-indigo-50/20 dark:hover:bg-indigo-900/10 transition-colors group"
                >
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-slate-900 dark:text-white sticky left-0 bg-white dark:bg-slate-900 z-10 border-r border-slate-100 dark:border-slate-800 shadow-[2px_0_10px_rgba(0,0,0,0.05)] group-hover:bg-indigo-50/20 dark:group-hover:bg-indigo-900/10">
                    {metric}
                  </td>
                  {allDates.map((date) => (
                    filterConfig.visibleCols.includes(date) && (
                      <td 
                        key={`${metric}-${date}`} 
                        className="px-6 py-4 whitespace-nowrap text-sm text-slate-500 dark:text-slate-400 font-medium"
                      >
                        {gridData[metric]?.[date] ?? '#N/A'}
                      </td>
                    )
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <div className="flex justify-center pb-2">
        <p className="text-[10px] text-slate-400 font-black uppercase tracking-[0.2em] italic opacity-50">Scroll horizontally for history</p>
      </div>
    </div>
  );
};

export default RepPerformance;
