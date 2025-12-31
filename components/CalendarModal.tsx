
import React, { useState } from 'react';
import { CalendarMode, DateRange } from '../types';

interface CalendarModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (range: DateRange) => void;
  initialRange: DateRange;
}

const CalendarModal: React.FC<CalendarModalProps> = ({ isOpen, onClose, onSelect, initialRange }) => {
  const [mode, setMode] = useState<CalendarMode>(initialRange.mode);
  const [tempStart, setTempStart] = useState<Date>(initialRange.start);
  const [tempEnd, setTempEnd] = useState<Date>(initialRange.end);

  if (!isOpen) return null;

  const handleApply = () => {
    onSelect({ start: tempStart, end: tempEnd, mode });
    onClose();
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  const toInputDate = (date: Date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  const fromInputDate = (dateStr: string) => {
    const [y, m, d] = dateStr.split('-').map(Number);
    return new Date(y, m - 1, d);
  };

  const setPreset = (type: string) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (type === 'today') {
      setMode('day');
      setTempStart(today);
      setTempEnd(today);
    } else if (type === 'week') {
      const first = today.getDate() - today.getDay();
      const last = first + 6;
      setMode('week');
      setTempStart(new Date(today.getFullYear(), today.getMonth(), first));
      setTempEnd(new Date(today.getFullYear(), today.getMonth(), last));
    } else if (type === 'month') {
      setMode('month');
      setTempStart(new Date(today.getFullYear(), today.getMonth(), 1));
      setTempEnd(new Date(today.getFullYear(), today.getMonth() + 1, 0));
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={onClose} />
      <div className="bg-white dark:bg-slate-900 w-full max-w-lg rounded-[32px] shadow-2xl relative overflow-hidden border border-slate-200 dark:border-slate-800 animate-in zoom-in-95 duration-200">
        <div className="p-6 border-b dark:border-slate-800 flex items-center justify-between">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <span className="material-icons-outlined text-slate-400">calendar_today</span>
            Select Period
          </h3>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 dark:hover:text-white transition-colors">
            <span className="material-icons-outlined">close</span>
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Mode Tabs */}
          <div className="flex p-1 bg-slate-100 dark:bg-slate-800 rounded-2xl">
            {(['day', 'week', 'month', 'range'] as CalendarMode[]).map((m) => (
              <button
                key={m}
                onClick={() => setMode(m)}
                className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all capitalize ${
                  mode === m 
                  ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm' 
                  : 'text-slate-500 hover:text-slate-700 dark:text-slate-400'
                }`}
              >
                {m}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">From</label>
              <div className="relative">
                <input 
                  type="date" 
                  value={toInputDate(tempStart)}
                  onChange={(e) => setTempStart(fromInputDate(e.target.value))}
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 text-sm font-bold text-slate-900 dark:text-white focus:ring-1 focus:ring-slate-900 outline-none transition-all"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">To</label>
              <div className="relative">
                <input 
                  type="date" 
                  disabled={mode === 'day'}
                  value={toInputDate(tempEnd)}
                  onChange={(e) => setTempEnd(fromInputDate(e.target.value))}
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 text-sm font-bold text-slate-900 dark:text-white focus:ring-1 focus:ring-slate-900 outline-none transition-all disabled:opacity-50"
                />
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <button onClick={() => setPreset('today')} className="px-4 py-2 bg-slate-50 dark:bg-slate-800 rounded-xl text-xs font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-100 transition-all border border-transparent hover:border-slate-200">Today</button>
            <button onClick={() => setPreset('week')} className="px-4 py-2 bg-slate-50 dark:bg-slate-800 rounded-xl text-xs font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-100 transition-all border border-transparent hover:border-slate-200">This Week</button>
            <button onClick={() => setPreset('month')} className="px-4 py-2 bg-slate-50 dark:bg-slate-800 rounded-xl text-xs font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-100 transition-all border border-transparent hover:border-slate-200">This Month</button>
          </div>

          <div className="bg-indigo-50 dark:bg-indigo-900/20 p-4 rounded-2xl border border-indigo-100 dark:border-indigo-900/30">
            <div className="flex items-center gap-3">
              <span className="material-icons-outlined text-indigo-500">info</span>
              <p className="text-xs font-medium text-indigo-700 dark:text-indigo-300">
                Displaying revenue data from <span className="font-bold">{formatDate(tempStart)}</span>
                {mode !== 'day' && <> to <span className="font-bold">{formatDate(tempEnd)}</span></>}
              </p>
            </div>
          </div>
        </div>

        <div className="p-6 bg-slate-50 dark:bg-slate-800/50 flex gap-3">
          <button 
            onClick={onClose}
            className="flex-1 px-4 py-3 border border-slate-200 dark:border-slate-700 rounded-2xl text-sm font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all"
          >
            Cancel
          </button>
          <button 
            onClick={handleApply}
            className="flex-1 px-4 py-3 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-2xl text-sm font-bold hover:scale-[1.02] active:scale-95 transition-all shadow-xl"
          >
            Apply Selection
          </button>
        </div>
      </div>
    </div>
  );
};

export default CalendarModal;
