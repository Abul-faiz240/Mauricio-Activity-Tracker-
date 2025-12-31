
import React from 'react';
import { ViewType } from '../types';
import { NAV_ITEMS, TEAM_REPS } from '../constants';

interface SidebarProps {
  currentView: ViewType;
  selectedRepName?: string;
  onViewChange: (view: ViewType) => void;
  onRepSelect: (repName: string) => void;
  onOpenAI: () => void;
  isCollapsed: boolean;
  onToggle: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ 
  currentView, 
  selectedRepName, 
  onViewChange, 
  onRepSelect, 
  onOpenAI,
  isCollapsed,
  onToggle
}) => {
  return (
    <aside className={`${isCollapsed ? 'w-20' : 'w-64'} bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 flex flex-col h-full flex-shrink-0 transition-all duration-300 ease-in-out`}>
      <div className="h-20 flex items-center px-6 border-b border-slate-100 dark:border-slate-800 overflow-hidden">
        <div className="flex items-center gap-3 shrink-0">
          <div className="w-8 h-8 bg-slate-900 dark:bg-white rounded flex items-center justify-center text-white dark:text-slate-900 font-bold text-[10px] shrink-0">MS</div>
          {!isCollapsed && <span className="font-bold text-sm text-slate-900 dark:text-white leading-tight uppercase tracking-tighter truncate">Mauricio Setters Tracker</span>}
        </div>
        <button 
          onClick={onToggle}
          className={`ml-auto text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-transform duration-300 ${isCollapsed ? 'rotate-180 absolute right-4' : ''}`}
        >
          <span className="material-icons-outlined text-sm">chevron_left</span>
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-8 no-scrollbar">
        <div>
          <ul className="space-y-1">
            {NAV_ITEMS.map((item) => (
              <li key={item.label}>
                <button
                  onClick={() => onViewChange(item.id)}
                  title={isCollapsed ? item.label : undefined}
                  className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl transition-all duration-200 group ${
                    currentView === item.id && !selectedRepName
                      ? 'bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white' 
                      : 'text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  <span className={`material-icons-outlined text-xl ${
                    currentView === item.id && !selectedRepName ? 'text-slate-900 dark:text-white' : 'text-slate-400 group-hover:text-slate-600'
                  }`}>
                    {item.icon}
                  </span>
                  {!isCollapsed && <span className="text-sm font-bold">{item.label}</span>}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <div className={`flex items-center justify-between px-3 mb-2 ${isCollapsed ? 'justify-center' : ''}`}>
            {!isCollapsed && <h3 className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">Team Members</h3>}
            <button className="text-slate-400 hover:text-slate-600 p-1">
              <span className="material-icons-outlined text-sm">add</span>
            </button>
          </div>
          <ul className="space-y-1">
            {TEAM_REPS.map((rep) => (
              <li key={rep.name}>
                <button 
                  onClick={() => onRepSelect(rep.name)}
                  title={isCollapsed ? rep.name : undefined}
                  className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl transition-colors ${
                    selectedRepName === rep.name 
                    ? 'bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white' 
                    : 'text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'
                  } ${isCollapsed ? 'justify-center' : ''}`}
                >
                  <span className={`w-2.5 h-2.5 rounded-full shrink-0 ${rep.color}`}></span>
                  {!isCollapsed && <span className="text-sm font-bold truncate">{rep.name}</span>}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="p-4 border-t border-slate-100 dark:border-slate-800">
        <button 
          onClick={onOpenAI}
          title={isCollapsed ? "AI Chatbot" : undefined}
          className={`w-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-xl px-4 py-3 flex items-center gap-2 hover:bg-slate-800 dark:hover:bg-slate-100 transition-all shadow-xl group ${isCollapsed ? 'justify-center' : 'justify-center'}`}
        >
          <span className="material-icons-outlined text-lg shrink-0">smart_toy</span>
          {!isCollapsed && <span className="font-bold text-sm">AI Chatbot</span>}
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
