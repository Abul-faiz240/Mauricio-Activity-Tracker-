
import React, { useState } from 'react';
import { CURRENT_USER } from '../constants';

interface SettingsProps {
  showToast: (msg: string, type?: 'success' | 'info') => void;
}

const Settings: React.FC<SettingsProps> = ({ showToast }) => {
  const [activeTab, setActiveTab] = useState('profile');

  const tabs = [
    { id: 'profile', label: 'Profile', icon: 'person_outline' },
    { id: 'account', label: 'Account', icon: 'security' },
    { id: 'notifications', label: 'Notifications', icon: 'notifications_none' },
    { id: 'email', label: 'Email', icon: 'mail_outline' },
    { id: 'display', label: 'Display', icon: 'language' },
  ];

  const handleSave = () => {
    showToast('Changes saved successfully!', 'success');
  };

  const handleUpload = () => {
    showToast('Photo upload triggered', 'info');
  };

  return (
    <div className="max-w-4xl mx-auto p-6 md:p-10 space-y-8 animate-in fade-in duration-500">
      <div>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">Settings</h1>
        <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">Manage your account settings and preferences</p>
      </div>

      <div className="border-b border-slate-200 dark:border-slate-800">
        <nav className="flex space-x-8">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`border-b-2 px-1 py-4 text-sm font-bold flex items-center gap-2 transition-all ${
                activeTab === tab.id
                  ? 'border-slate-900 dark:border-white text-slate-900 dark:text-white'
                  : 'border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
              }`}
            >
              <span className="material-icons-outlined text-lg">{tab.icon}</span>
              {tab.label}
            </button>
          ))}
        </nav>
      </div>

      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl shadow-sm overflow-hidden">
        <div className="p-8">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-8">Profile Information</h2>
          
          <div className="flex justify-center mb-10">
            <div className="relative group cursor-pointer" onClick={handleUpload}>
              <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-white dark:border-slate-800 shadow-xl relative transition-transform hover:scale-105 active:scale-95">
                <img 
                  alt="Profile" 
                  className="w-full h-full object-cover transition-transform group-hover:scale-110" 
                  src={CURRENT_USER.avatar}
                />
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                   <span className="material-icons-outlined text-white text-xl">photo_camera</span>
                </div>
              </div>
              <div className="absolute bottom-0 right-0 bg-slate-900 dark:bg-white dark:text-slate-900 text-white p-2 rounded-full shadow-lg hover:scale-110 transition-all transform translate-x-1 translate-y-1">
                <span className="material-icons-outlined text-sm block">edit</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-widest" htmlFor="firstName">First Name</label>
              <input 
                className="w-full px-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white text-sm font-bold focus:ring-1 focus:ring-slate-900 dark:focus:ring-white transition-all outline-none" 
                id="firstName" 
                type="text" 
                defaultValue="Mike"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-widest" htmlFor="lastName">Last Name</label>
              <input 
                className="w-full px-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white text-sm font-bold focus:ring-1 focus:ring-slate-900 dark:focus:ring-white transition-all outline-none" 
                id="lastName" 
                type="text" 
                defaultValue="S"
              />
            </div>
          </div>

          <div className="mb-6 space-y-2">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-widest" htmlFor="email">Email</label>
            <div className="relative">
              <span className="material-icons-outlined absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400 text-lg">mail_outline</span>
              <input 
                className="w-full pl-12 pr-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white text-sm font-bold focus:ring-1 focus:ring-slate-900 dark:focus:ring-white transition-all outline-none" 
                id="email" 
                type="email" 
                defaultValue={CURRENT_USER.email}
              />
            </div>
          </div>

          <div className="mb-6 space-y-2">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-widest" htmlFor="location">Location</label>
            <div className="relative">
              <span className="material-icons-outlined absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400 text-lg">place</span>
              <input 
                className="w-full pl-12 pr-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white text-sm font-bold focus:ring-1 focus:ring-slate-900 dark:focus:ring-white transition-all outline-none" 
                id="location" 
                type="text" 
                defaultValue={CURRENT_USER.location}
              />
            </div>
          </div>

          <div className="mb-8 space-y-2">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-widest" htmlFor="bio">Bio</label>
            <textarea 
              className="w-full px-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white text-sm font-bold focus:ring-1 focus:ring-slate-900 dark:focus:ring-white transition-all outline-none resize-none" 
              id="bio" 
              placeholder="Tell us about yourself" 
              rows={4}
              defaultValue={CURRENT_USER.bio}
            />
          </div>

          <div className="flex justify-end pt-6 border-t border-slate-200 dark:border-slate-800">
            <button 
              className="bg-slate-900 dark:bg-white text-white dark:text-slate-900 px-10 py-4 rounded-2xl text-sm font-bold shadow-2xl hover:scale-[1.02] active:scale-95 transition-all"
              onClick={handleSave}
            >
              Save Changes
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
