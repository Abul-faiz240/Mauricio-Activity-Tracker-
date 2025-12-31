
import React, { useState, useEffect, useMemo } from 'react';
import { ViewType, DateRange, FilterConfig } from './types';
import { CURRENT_USER, KPI_METRICS, REP_METRICS, TEAM_REPS } from './constants';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './pages/Dashboard';
import KPIDashboard from './pages/KPIDashboard';
import Reports from './pages/Reports';
import Members from './pages/Members';
import Settings from './pages/Settings';
import SignIn from './pages/SignIn';
import RepPerformance from './pages/RepPerformance';
import CalendarModal from './components/CalendarModal';
import FilterModal from './components/FilterModal';
import { GoogleGenAI } from "@google/genai";

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewType>('signin');
  const [selectedRepName, setSelectedRepName] = useState<string | undefined>(undefined);
  const [darkMode, setDarkMode] = useState(false);
  const [isAIChatOpen, setIsAIChatOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [toast, setToast] = useState<{message: string, type: 'success' | 'info'} | null>(null);
  
  // Modal States
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  // Data States
  const [dateRange, setDateRange] = useState<DateRange>({
    start: new Date(),
    end: new Date(),
    mode: 'day'
  });

  // Generate date pool for individual rep performance (90 days back)
  const infiniteDates = useMemo(() => {
    const result = [];
    const today = new Date();
    for (let i = 0; i < 90; i++) {
      const d = new Date();
      d.setDate(today.getDate() - i);
      result.push(d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }));
    }
    return result;
  }, []);

  // Filter configurations for each report view
  const [kpiFilters, setKpiFilters] = useState<FilterConfig>({
    visibleRows: KPI_METRICS,
    visibleCols: TEAM_REPS.map(r => r.name)
  });

  const [reportFilters, setReportFilters] = useState<FilterConfig>({
    visibleRows: KPI_METRICS,
    visibleCols: MONTHS
  });

  const [repFilters, setRepFilters] = useState<FilterConfig>({
    visibleRows: REP_METRICS,
    visibleCols: infiniteDates.slice(0, 7) // Default to last 7 days
  });

  // AI Chat State
  const [userInput, setUserInput] = useState('');
  const [chatMessages, setChatMessages] = useState<{role: 'user' | 'model', text: string}[]>([
    { role: 'model', text: "Hello! I'm your Mauricio Setters AI assistant. How can I help you analyze your team's performance today?" }
  ]);
  const [isAiLoading, setIsAiLoading] = useState(false);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => setToast(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  const showToast = (message: string, type: 'success' | 'info' = 'success') => {
    setToast({ message, type });
  };

  const toggleDarkMode = () => setDarkMode(!darkMode);
  const toggleSidebar = () => setSidebarCollapsed(!sidebarCollapsed);
  
  const handleSignIn = () => {
    setCurrentView('home');
    setSelectedRepName(undefined);
    showToast('Signed in successfully as ' + CURRENT_USER.name);
  };

  const handleSignOut = () => {
    setCurrentView('signin');
    showToast('Signed out successfully', 'info');
  };
  
  const handleOpenAI = () => setIsAIChatOpen(true);
  
  const handleViewChange = (view: ViewType) => {
    setCurrentView(view);
    setSelectedRepName(undefined);
  };

  const handleRepSelect = (repName: string) => {
    setSelectedRepName(repName);
    setCurrentView('rep');
  };

  const handleDateSelect = (newRange: DateRange) => {
    setDateRange(newRange);
    
    // If we are in the Rep Performance view, filter the visible date columns
    if (currentView === 'rep') {
      const filtered = infiniteDates.filter(dateStr => {
        const d = new Date(dateStr);
        // Normalize for comparison
        const check = new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
        const start = new Date(newRange.start.getFullYear(), newRange.start.getMonth(), newRange.start.getDate()).getTime();
        const end = new RangeEndNormalized(newRange);
        return check >= start && check <= end;
      });
      setRepFilters(prev => ({ ...prev, visibleCols: filtered }));
    }

    const rangeStr = newRange.mode === 'day' 
      ? newRange.start.toLocaleDateString()
      : `${newRange.start.toLocaleDateString()} - ${newRange.end.toLocaleDateString()}`;
    showToast(`Reporting period updated: ${rangeStr}`, 'info');
  };

  const RangeEndNormalized = (range: DateRange) => {
    const d = range.mode === 'day' ? range.start : range.end;
    return new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
  };

  const handleApplyFilters = (visibleRows: string[], visibleCols: string[]) => {
    if (currentView === 'dashboard') setKpiFilters({ visibleRows, visibleCols });
    else if (currentView === 'reports') setReportFilters({ visibleRows, visibleCols });
    else if (currentView === 'rep') setRepFilters({ visibleRows, visibleCols });
    
    setIsFilterOpen(false);
    showToast('Filter visibility updated!', 'success');
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userInput.trim() || isAiLoading) return;

    const userText = userInput;
    setUserInput('');
    setChatMessages(prev => [...prev, { role: 'user', text: userText }]);
    setIsAiLoading(true);

    try {
      // FIX: Cast GoogleGenAI to any to resolve the "Only a void function can be called with the 'new' keyword" TypeScript error
      const ai = new (GoogleGenAI as any)({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: userText,
        config: {
          systemInstruction: 'You are an AI assistant for Mauricio Setters, a sales tracking platform. Help users analyze team performance, revenue, and KPIs based on provided dashboard data. Be professional, concise, and helpful.',
        }
      });
      
      const aiText = response.text || "I'm sorry, I couldn't process that.";
      setChatMessages(prev => [...prev, { role: 'model', text: aiText }]);
    } catch (error) {
      console.error("AI Error:", error);
      showToast("Failed to get AI response", "info");
      setChatMessages(prev => [...prev, { role: 'model', text: "Sorry, I encountered an error connecting to the Gemini API. Please try again later." }]);
    } finally {
      setIsAiLoading(false);
    }
  };

  if (currentView === 'signin') {
    return <SignIn onSignIn={handleSignIn} />;
  }

  const renderView = () => {
    if (currentView === 'rep' && selectedRepName) {
      return (
        <RepPerformance 
          repName={selectedRepName} 
          showToast={showToast} 
          dateRange={dateRange} 
          onOpenCalendar={() => setIsCalendarOpen(true)}
          onOpenFilter={() => setIsFilterOpen(true)}
          filterConfig={repFilters}
          allDates={infiniteDates}
        />
      );
    }
    
    switch (currentView) {
      case 'home': return <Dashboard onNavigate={handleViewChange} showToast={showToast} dateRange={dateRange} onOpenCalendar={() => setIsCalendarOpen(true)} />;
      case 'dashboard': return (
        <KPIDashboard 
          showToast={showToast} 
          dateRange={dateRange} 
          onOpenCalendar={() => setIsCalendarOpen(true)} 
          onOpenFilter={() => setIsFilterOpen(true)}
          filterConfig={kpiFilters}
        />
      );
      case 'reports': return (
        <Reports 
          showToast={showToast} 
          dateRange={dateRange} 
          onOpenCalendar={() => setIsCalendarOpen(true)} 
          onOpenFilter={() => setIsFilterOpen(true)}
          filterConfig={reportFilters}
        />
      );
      case 'members': return <Members showToast={showToast} />;
      case 'settings': return <Settings showToast={showToast} />;
      default: return <Dashboard onNavigate={handleViewChange} showToast={showToast} dateRange={dateRange} onOpenCalendar={() => setIsCalendarOpen(true)} />;
    }
  };

  return (
    <div className="flex h-screen bg-white dark:bg-slate-950 transition-colors duration-200 overflow-hidden text-slate-900 dark:text-slate-100">
      <Sidebar 
        currentView={currentView} 
        selectedRepName={selectedRepName}
        onViewChange={handleViewChange} 
        onRepSelect={handleRepSelect}
        onOpenAI={handleOpenAI}
        isCollapsed={sidebarCollapsed}
        onToggle={toggleSidebar}
      />
      
      <div className="flex-1 flex flex-col min-w-0 relative">
        <Header 
          user={CURRENT_USER} 
          darkMode={darkMode} 
          onThemeToggle={toggleDarkMode} 
          onSignOut={handleSignOut}
          showToast={showToast}
          onOpenCalendar={() => setIsCalendarOpen(true)}
        />
        
        <main className="flex-1 overflow-y-auto bg-white dark:bg-slate-950 scroll-smooth">
          <div className="max-w-[1600px] mx-auto h-full">
            {renderView()}
          </div>
        </main>

        <CalendarModal 
          isOpen={isCalendarOpen} 
          onClose={() => setIsCalendarOpen(false)} 
          onSelect={handleDateSelect}
          initialRange={dateRange}
        />

        <FilterModal 
          isOpen={isFilterOpen}
          onClose={() => setIsFilterOpen(false)}
          title={currentView === 'rep' ? selectedRepName || 'Rep' : currentView.toUpperCase()}
          rows={currentView === 'rep' ? REP_METRICS : KPI_METRICS}
          cols={
            currentView === 'dashboard' ? TEAM_REPS.map(r => r.name) :
            currentView === 'reports' ? MONTHS :
            currentView === 'rep' ? infiniteDates : []
          }
          initialVisibleRows={
            currentView === 'dashboard' ? kpiFilters.visibleRows :
            currentView === 'reports' ? reportFilters.visibleRows :
            repFilters.visibleRows
          }
          initialVisibleCols={
            currentView === 'dashboard' ? kpiFilters.visibleCols :
            currentView === 'reports' ? reportFilters.visibleCols :
            repFilters.visibleCols
          }
          onApply={handleApplyFilters}
        />

        {/* Toast Notification */}
        {toast && (
          <div className="fixed bottom-24 left-1/2 -translate-x-1/2 z-[100] animate-in slide-in-from-bottom-4">
            <div className={`px-6 py-3 rounded-2xl shadow-2xl flex items-center gap-3 ${
              toast.type === 'success' ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-900 border border-slate-200'
            }`}>
              <span className="material-icons-outlined text-sm">
                {toast.type === 'success' ? 'check_circle' : 'info'}
              </span>
              <span className="text-sm font-bold">{toast.message}</span>
            </div>
          </div>
        )}

        {/* Floating Toggle Theme */}
        <button 
          onClick={toggleDarkMode}
          className="fixed bottom-6 right-6 w-12 h-12 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-full shadow-2xl flex items-center justify-center hover:scale-110 active:scale-95 transition-all z-50 border border-slate-700 dark:border-slate-200"
        >
          <span className="material-icons-outlined">{darkMode ? 'light_mode' : 'dark_mode'}</span>
        </button>

        {/* AI Chat Modal */}
        {isAIChatOpen && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
            <div 
              className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" 
              onClick={() => setIsAIChatOpen(false)}
            />
            <div className="bg-white dark:bg-slate-900 w-full max-w-2xl h-[600px] rounded-3xl shadow-2xl relative z-10 flex flex-col overflow-hidden border border-slate-200 dark:border-slate-800 animate-in zoom-in-95 duration-200">
              <div className="p-4 border-b dark:border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-slate-900 dark:bg-white rounded-lg flex items-center justify-center">
                    <span className="material-icons-outlined text-white dark:text-slate-900 text-sm">smart_toy</span>
                  </div>
                  <h3 className="font-bold dark:text-white">Mauricio Setters AI Assistant</h3>
                </div>
                <button onClick={() => setIsAIChatOpen(false)} className="text-slate-400 hover:text-slate-600 dark:hover:text-white">
                  <span className="material-icons-outlined">close</span>
                </button>
              </div>
              <div className="flex-1 p-6 space-y-4 overflow-y-auto text-slate-500 dark:text-slate-400 custom-scrollbar">
                {chatMessages.map((msg, i) => (
                  <div key={i} className={`p-4 rounded-2xl max-w-[80%] text-sm ${msg.role === 'model' ? 'bg-slate-50 dark:bg-slate-800 mr-auto border border-slate-100 dark:border-slate-800' : 'bg-slate-900 text-white ml-auto shadow-lg'}`}>
                    {msg.text}
                  </div>
                ))}
                {isAiLoading && (
                  <div className="bg-slate-50 dark:bg-slate-800 p-4 rounded-2xl max-w-[80%] text-sm mr-auto animate-pulse flex items-center gap-2">
                    <span className="material-icons-outlined animate-spin text-sm">sync</span>
                    Analyzing data...
                  </div>
                )}
              </div>
              <form 
                className="p-4 border-t dark:border-slate-800"
                onSubmit={handleSendMessage}
              >
                <div className="flex items-center gap-3 bg-slate-100 dark:bg-slate-800 rounded-xl px-4 py-2 border border-transparent focus-within:bg-white dark:focus-within:bg-slate-950 focus-within:border-slate-200 dark:focus-within:border-slate-700 transition-all">
                  <input 
                    className="flex-1 bg-transparent border-none outline-none text-sm p-0 focus:ring-0 placeholder-slate-400 dark:text-white" 
                    placeholder="Ask anything..." 
                    autoFocus
                    value={userInput}
                    onChange={(e) => setUserInput(e.target.value)}
                    disabled={isAiLoading}
                  />
                  <button type="submit" className="text-slate-900 dark:text-white disabled:opacity-30" disabled={isAiLoading}>
                    <span className="material-icons-outlined">send</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default App;
