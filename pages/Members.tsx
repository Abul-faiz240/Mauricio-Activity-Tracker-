
import React, { useState } from 'react';
import { BEST_REPS } from '../constants';

interface MembersProps {
  showToast: (msg: string, type?: 'success' | 'info') => void;
}

const Members: React.FC<MembersProps> = ({ showToast }) => {
  const [search, setSearch] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);

  const filteredMembers = BEST_REPS.filter(member => 
    member.name.toLowerCase().includes(search.toLowerCase()) || 
    member.role.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8 animate-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Team Members</h1>
        <button 
          className="bg-slate-900 dark:bg-white text-white dark:text-slate-900 px-6 py-2.5 rounded-xl flex items-center gap-2 text-sm font-bold transition-all hover:scale-[1.02] shadow-xl"
          onClick={() => setShowAddModal(true)}
        >
          <span className="material-icons-outlined text-sm">add</span>
          Add Member
        </button>
      </div>

      <div className="relative max-w-md">
        <span className="material-icons-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-lg">search</span>
        <input 
          className="w-full pl-10 pr-4 py-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-sm shadow-sm focus:ring-2 focus:ring-slate-900 dark:focus:ring-white focus:border-transparent outline-none transition-all" 
          placeholder="Search members by name or role..." 
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {filteredMembers.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredMembers.map((member) => (
            <div key={member.id} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm hover:shadow-2xl transition-all hover:-translate-y-1 group">
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center gap-4">
                  {member.id === '1' || member.id === '3' ? (
                     <img alt={member.name} className="w-12 h-12 rounded-full object-cover ring-2 ring-slate-100 dark:ring-slate-800 transition-transform group-hover:scale-110" src={member.avatar} />
                  ) : (
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg text-white transition-transform group-hover:scale-110 ${member.id === '2' ? 'bg-blue-500' : 'bg-teal-500'}`}>
                      {member.initials}
                    </div>
                  )}
                  <div>
                    <h3 className="font-bold text-base text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">{member.name}</h3>
                    <div className="text-[10px] text-slate-400 dark:text-slate-500 font-bold uppercase tracking-widest">{member.role}</div>
                  </div>
                </div>
                <button 
                  className="px-4 py-1.5 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                  onClick={() => showToast('Viewing profile for ' + member.name, 'info')}
                >
                  Profile
                </button>
              </div>
              <div className="space-y-4 pt-4 border-t border-slate-50 dark:border-slate-800">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-slate-500 dark:text-slate-500 font-bold uppercase tracking-tighter">Email</span>
                  <span className="text-xs font-bold text-slate-900 dark:text-white truncate max-w-[150px]">{member.name.toLowerCase().replace(' ', '.')}@mauriciosetters.com</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-slate-500 dark:text-slate-500 font-bold uppercase tracking-tighter">Phone</span>
                  <span className="text-xs font-bold text-slate-900 dark:text-white">{member.phone || '+48 123 456 789'}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-slate-500 dark:text-slate-500 font-bold uppercase tracking-tighter">Joined</span>
                  <span className="text-xs font-bold text-slate-900 dark:text-white">Oct 24, 2023</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="py-20 text-center bg-slate-50 dark:bg-slate-900/50 rounded-3xl border border-dashed border-slate-200 dark:border-slate-800">
          <span className="material-icons-outlined text-4xl text-slate-300 mb-2">person_off</span>
          <p className="text-slate-500 dark:text-slate-400 font-bold">No members found matching your search</p>
        </div>
      )}

      {/* Add Member Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={() => setShowAddModal(false)} />
          <div className="bg-white dark:bg-slate-900 w-full max-w-md rounded-3xl shadow-2xl relative p-8 animate-in zoom-in-95 duration-200">
            <h2 className="text-xl font-bold mb-6 dark:text-white">Add New Team Member</h2>
            <form className="space-y-4" onSubmit={(e) => {
              e.preventDefault();
              setShowAddModal(false);
              showToast('Member added successfully!');
            }}>
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase">Full Name</label>
                <input required className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-sm focus:ring-1 focus:ring-slate-900 outline-none dark:text-white" placeholder="John Doe" />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase">Email Address</label>
                <input required type="email" className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-sm focus:ring-1 focus:ring-slate-900 outline-none dark:text-white" placeholder="john@mauriciosetters.com" />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase">Role</label>
                <select className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-sm focus:ring-1 focus:ring-slate-900 outline-none dark:text-white">
                  <option>Lead Generator</option>
                  <option>Sales Executive</option>
                  <option>Account Manager</option>
                  <option>Administrator</option>
                </select>
              </div>
              <div className="flex gap-3 pt-4">
                <button type="button" onClick={() => setShowAddModal(false)} className="flex-1 px-4 py-3 rounded-xl border border-slate-200 font-bold text-sm hover:bg-slate-50 transition-colors dark:text-white dark:border-slate-800">Cancel</button>
                <button type="submit" className="flex-1 px-4 py-3 rounded-xl bg-slate-900 text-white font-bold text-sm dark:bg-white dark:text-slate-900 hover:scale-[1.02] transition-all">Add Member</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Members;
