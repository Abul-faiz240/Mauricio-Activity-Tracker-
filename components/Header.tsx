
import React, { useState } from 'react';
import { User } from '../types';

interface HeaderProps {
  user: User;
  onThemeToggle: () => void;
  darkMode: boolean;
  onSignOut: () => void;
  showToast: (msg: string, type?: 'success' | 'info') => void;
  onOpenCalendar: () => void;
}

const Header: React.FC<HeaderProps> = ({ user, onThemeToggle, darkMode, onSignOut, showToast, onOpenCalendar }) => {
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  return (
    <header className="h-16 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between px-6 flex-shrink-0 z-[50] transition-colors duration-200">
      <div className="flex items-center w-full max-w-xl bg-slate-50 dark:bg-slate-800 rounded-xl px-3 py-2 border border-transparent focus-within:border-slate-200 dark:focus-within:border-slate-700 focus-within:bg-white dark:focus-within:bg-slate-900 transition-all shadow-sm">
        <span className="material-icons-outlined text-slate-400 text-xl mr-2">search</span>
        <input 
          className="bg-transparent border-none outline-none text-sm w-full placeholder-slate-400 text-slate-700 dark:text-slate-200 focus:ring-0 p-0" 
          placeholder="Search for anything..." 
          type="text"
          onKeyDown={(e) => {
            if (e.key === 'Enter') showToast('Searching for: ' + (e.target as HTMLInputElement).value, 'info');
          }}
        />
      </div>

      <div className="flex items-center gap-4 ml-4">
        <div className="flex items-center gap-1 text-slate-400">
          <button 
            onClick={onThemeToggle}
            className="w-10 h-10 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-center transition-colors"
            title="Toggle theme"
          >
            <span className="material-icons-outlined text-[20px]">{darkMode ? 'light_mode' : 'dark_mode'}</span>
          </button>
          
          <button 
            className="w-10 h-10 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-center transition-colors"
            onClick={onOpenCalendar}
            title="Open Period Selection"
          >
            <span className="material-icons-outlined text-[20px]">calendar_today</span>
          </button>

          <div className="relative">
            <button 
              className="w-10 h-10 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-center transition-colors relative"
              onClick={() => setShowNotifications(!showNotifications)}
            >
              <span className="material-icons-outlined text-[20px]">notifications_none</span>
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border border-white dark:border-slate-900"></span>
            </button>
            {showNotifications && (
              <div className="absolute right-0 mt-2 w-80 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl p-4 animate-in fade-in slide-in-from-top-2">
                <h4 className="font-bold text-slate-900 dark:text-white mb-3">Notifications</h4>
                <div className="space-y-3">
                  <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded-xl text-xs">
                    <p className="font-bold dark:text-white">New deal closed!</p>
                    <p className="text-slate-500 mt-1">Sarah Miller just closed a $5k deal.</p>
                  </div>
                  <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded-xl text-xs">
                    <p className="font-bold dark:text-white">KPI Alert</p>
                    <p className="text-slate-500 mt-1">Pick-up rate is trending down this week.</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="flex items-center gap-3 pl-6 border-l border-slate-200 dark:border-slate-800 relative">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-bold text-slate-900 dark:text-white leading-tight">{user.name}</p>
            <p className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-tighter">{user.role}</p>
          </div>
          <button 
            className="relative group cursor-pointer"
            onClick={() => setShowProfileMenu(!showProfileMenu)}
          >
            <img 
              alt="User Avatar" 
              className="w-10 h-10 rounded-full border border-slate-200 dark:border-slate-800 object-cover shadow-sm group-hover:scale-105 transition-transform" 
              src={user.avatar}
            />
          </button>
          {showProfileMenu && (
            <div className="absolute right-0 top-14 w-48 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl p-2 animate-in fade-in slide-in-from-top-2">
              <button 
                className="w-full text-left px-4 py-2 text-sm font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl transition-colors flex items-center gap-2"
                onClick={() => { setShowProfileMenu(false); showToast('Redirecting to profile...', 'info'); }}
              >
                <span className="material-icons-outlined text-sm">person</span>
                Profile
              </button>
              <button 
                className="w-full text-left px-4 py-2 text-sm font-bold text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl transition-colors flex items-center gap-2"
                onClick={() => { setShowProfileMenu(false); onSignOut(); }}
              >
                <span className="material-icons-outlined text-sm">logout</span>
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
