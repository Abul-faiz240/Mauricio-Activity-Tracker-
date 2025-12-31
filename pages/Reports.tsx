
import React, { useMemo } from 'react';
import { DateRange, FilterConfig } from '../types';
import ShareDropdown from '../components/ShareDropdown';

const MONTHS = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
];

interface ReportsProps {
  showToast: (msg: string, type?: 'success' | 'info') => void;
  dateRange: DateRange;
  onOpenCalendar: () => void;
  onOpenFilter: () => void;
  filterConfig: FilterConfig;
}

const Reports: React.FC<ReportsProps> = ({ showToast, dateRange, onOpenCalendar, onOpenFilter, filterConfig }) => {
  const highContrastBtn = "flex items-center px-4 py-2 bg-white dark:bg-slate-950 border border-slate-900 dark:border-slate-100 rounded-xl text-sm font-bold text-slate-900 dark:text-slate-100 hover:bg-slate-900 hover:text-white dark:hover:bg-slate-100 dark:hover:text-slate-950 transition-all duration-200 shadow-sm";

  const gridData = useMemo(() => {
    const data: Record<string, Record<string, string | number>> = {};
    filterConfig.visibleRows.forEach(row => {
      data[row] = {};
      MONTHS.forEach(month => {
        data[row][month] = Math.random() > 0.4 ? Math.floor(Math.random() * 5000).toLocaleString() : '#N/A';
      });
    });
    return data;
  }, [filterConfig.visibleRows, dateRange]);

  const visibleMonths = useMemo(() => 
    MONTHS.filter(m => filterConfig.visibleCols.includes(m))
  , [filterConfig.visibleCols]);

  return (
    <div className="p-6 h-full flex flex-col space-y-4 animate-in fade-in duration-500">
      <div className="flex items-center justify-between flex-shrink-0">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Annual Performance</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 font-medium uppercase tracking-widest">Historical monthly trends</p>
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
            title="Annual_Performance"
            rows={filterConfig.visibleRows}
            cols={visibleMonths}
            dataGetter={(row, col) => gridData[row]?.[col] ?? '#N/A'}
            showToast={showToast}
          />
        </div>
      </div>

      <div className="flex-1 w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl overflow-hidden shadow-sm flex flex-col">
        <div className="overflow-x-auto overflow-y-auto flex-1 custom-scrollbar">
          <table className="min-w-full divide-y divide-slate-200 dark:divide-slate-800 border-collapse">
            <thead className="bg-slate-50 dark:bg-slate-800 sticky top-0 z-20">
              <tr>
                <th 
                  className="px-6 py-4 text-left text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest sticky left-0 bg-slate-50 dark:bg-slate-800 z-30 shadow-[2px_0_10px_rgba(0,0,0,0.05)] border-r dark:border-slate-700"
                  scope="col"
                >
                  Metric
                </th>
                {MONTHS.map((month) => (
                  filterConfig.visibleCols.includes(month) && (
                    <th 
                      key={month} 
                      className="px-6 py-4 text-left text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest min-w-[120px]" 
                      scope="col"
                    >
                      {month}
                    </th>
                  )
                ))}
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-slate-900 divide-y divide-slate-100 dark:divide-slate-800">
              {filterConfig.visibleRows.map((metric, i) => (
                <tr 
                  key={metric} 
                  className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors group"
                >
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-slate-900 dark:text-white sticky left-0 bg-white dark:bg-slate-900 z-10 shadow-[2px_0_10px_rgba(0,0,0,0.05)] group-hover:bg-slate-50 dark:group-hover:bg-slate-800/50 border-r dark:border-slate-800">
                    {metric}
                  </td>
                  {MONTHS.map((month) => (
                    filterConfig.visibleCols.includes(month) && (
                      <td 
                        key={`${metric}-${month}`} 
                        className="px-6 py-4 whitespace-nowrap text-sm text-slate-500 dark:text-slate-400 font-medium"
                      >
                        {gridData[metric]?.[month] ?? '#N/A'}
                      </td>
                    )
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Reports;
