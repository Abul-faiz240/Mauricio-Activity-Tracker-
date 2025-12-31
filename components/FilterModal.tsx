
import React, { useState, useEffect } from 'react';

interface FilterModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  rows: string[];
  cols: string[];
  initialVisibleRows: string[];
  initialVisibleCols: string[];
  onApply: (visibleRows: string[], visibleCols: string[]) => void;
}

const FilterModal: React.FC<FilterModalProps> = ({ 
  isOpen, 
  onClose, 
  title, 
  rows, 
  cols, 
  initialVisibleRows, 
  initialVisibleCols, 
  onApply 
}) => {
  const [activeTab, setActiveTab] = useState<'rows' | 'cols'>('rows');
  const [visibleRows, setVisibleRows] = useState<string[]>(initialVisibleRows);
  const [visibleCols, setVisibleCols] = useState<string[]>(initialVisibleCols);
  const [search, setSearch] = useState('');

  useEffect(() => {
    if (isOpen) {
      setVisibleRows(initialVisibleRows);
      setVisibleCols(initialVisibleCols);
      setSearch('');
    }
  }, [isOpen, initialVisibleRows, initialVisibleCols]);

  if (!isOpen) return null;

  const toggleRow = (row: string) => {
    setVisibleRows(prev => 
      prev.includes(row) ? prev.filter(r => r !== row) : [...prev, row]
    );
  };

  const toggleCol = (col: string) => {
    setVisibleCols(prev => 
      prev.includes(col) ? prev.filter(c => c !== col) : [...prev, col]
    );
  };

  const handleSelectAll = () => {
    if (activeTab === 'rows') setVisibleRows(rows);
    else setVisibleCols(cols);
  };

  const handleDeselectAll = () => {
    if (activeTab === 'rows') setVisibleRows([]);
    else setVisibleCols([]);
  };

  const filteredItems = (activeTab === 'rows' ? rows : cols).filter(item => 
    item.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-md" onClick={onClose} />
      <div className="bg-white dark:bg-slate-900 w-full max-w-2xl rounded-[32px] shadow-2xl relative overflow-hidden border border-slate-200 dark:border-slate-800 animate-in zoom-in-95 duration-200 flex flex-col max-h-[85vh]">
        <div className="p-6 border-b dark:border-slate-800 flex items-center justify-between bg-white dark:bg-slate-900 z-10">
          <div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <span className="material-icons-outlined text-indigo-500">filter_list</span>
              Filter {title}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium mt-1">Select visible metrics and dimensions</p>
          </div>
          <button onClick={onClose} className="w-10 h-10 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-center text-slate-400 transition-colors">
            <span className="material-icons-outlined">close</span>
          </button>
        </div>

        <div className="flex bg-slate-50 dark:bg-slate-950 border-b dark:border-slate-800">
          <button 
            onClick={() => setActiveTab('rows')}
            className={`flex-1 py-4 text-sm font-bold transition-all relative ${
              activeTab === 'rows' ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            Metrics (Rows)
            {activeTab === 'rows' && <div className="absolute bottom-0 left-0 right-0 h-1 bg-indigo-500 rounded-t-full" />}
          </button>
          <button 
            onClick={() => setActiveTab('cols')}
            className={`flex-1 py-4 text-sm font-bold transition-all relative ${
              activeTab === 'cols' ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            Dimensions (Columns)
            {activeTab === 'cols' && <div className="absolute bottom-0 left-0 right-0 h-1 bg-indigo-500 rounded-t-full" />}
          </button>
        </div>

        <div className="p-6 flex flex-col flex-1 overflow-hidden">
          <div className="flex items-center gap-3 mb-4">
            <div className="flex-1 relative">
              <span className="material-icons-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-lg">search</span>
              <input 
                type="text" 
                placeholder={`Search ${activeTab === 'rows' ? 'metrics' : 'dimensions'}...`}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-slate-100 dark:bg-slate-800 border-none rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 outline-none dark:text-white"
              />
            </div>
            <div className="flex gap-1">
              <button onClick={handleSelectAll} className="px-3 py-2 text-[10px] font-bold uppercase tracking-wider text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 rounded-lg transition-colors">All</button>
              <button onClick={handleDeselectAll} className="px-3 py-2 text-[10px] font-bold uppercase tracking-wider text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors">None</button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pb-4">
              {filteredItems.map((item) => {
                const isSelected = activeTab === 'rows' ? visibleRows.includes(item) : visibleCols.includes(item);
                return (
                  <label 
                    key={item} 
                    className={`flex items-center gap-3 p-3 rounded-2xl cursor-pointer transition-all border ${
                      isSelected 
                      ? 'bg-indigo-50/50 dark:bg-indigo-900/10 border-indigo-100 dark:border-indigo-900/30' 
                      : 'bg-white dark:bg-slate-900 border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 shadow-sm'
                    }`}
                  >
                    <div className={`w-5 h-5 rounded-md border flex items-center justify-center transition-all ${
                      isSelected 
                      ? 'bg-indigo-600 border-indigo-600 text-white' 
                      : 'bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-700'
                    }`}>
                      {isSelected && <span className="material-icons-outlined text-[14px]">check</span>}
                    </div>
                    <input 
                      type="checkbox" 
                      className="hidden" 
                      checked={isSelected}
                      onChange={() => activeTab === 'rows' ? toggleRow(item) : toggleCol(item)}
                    />
                    <span className={`text-sm font-bold truncate ${isSelected ? 'text-indigo-900 dark:text-indigo-200' : 'text-slate-600 dark:text-slate-400'}`}>
                      {item}
                    </span>
                  </label>
                );
              })}
            </div>
          </div>
        </div>

        <div className="p-6 bg-slate-50 dark:bg-slate-800/50 flex gap-3 border-t dark:border-slate-800">
          <div className="flex-1">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Active Selection</p>
            <p className="text-xs font-bold text-slate-900 dark:text-white mt-1">
              {visibleRows.length} Metrics • {visibleCols.length} Dimensions
            </p>
          </div>
          <button 
            onClick={onClose}
            className="px-6 py-3 border border-slate-200 dark:border-slate-700 rounded-2xl text-sm font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all"
          >
            Cancel
          </button>
          <button 
            onClick={() => onApply(visibleRows, visibleCols)}
            className="px-8 py-3 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-2xl text-sm font-bold hover:scale-[1.02] active:scale-95 transition-all shadow-xl"
          >
            Apply Filters
          </button>
        </div>
      </div>
    </div>
  );
};

export default FilterModal;
