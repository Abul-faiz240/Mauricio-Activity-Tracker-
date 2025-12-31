
import React from 'react';

interface SignInProps {
  onSignIn: () => void;
}

const SignIn: React.FC<SignInProps> = ({ onSignIn }) => {
  return (
    <div className="min-h-screen bg-[#F9FAFB] dark:bg-slate-950 flex flex-col items-center justify-center p-4 transition-colors duration-200">
      <div className="w-full max-w-[440px] animate-in fade-in zoom-in duration-500">
        <div className="bg-white dark:bg-slate-900 rounded-[24px] shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 dark:border-slate-800 p-10 md:p-12 flex flex-col items-center">
          
          {/* Logo & Branding */}
          <div className="flex flex-col items-center gap-8 mb-8">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#1e293b] dark:bg-white rounded-xl flex items-center justify-center shadow-sm">
                <div className="w-4 h-4 rounded-sm border-2 border-slate-400 dark:border-slate-200"></div>
              </div>
              <h1 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight">Mauricio Setters</h1>
            </div>
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Sign in</h2>
          </div>
          
          {/* Sign In Form */}
          <form 
            className="w-full flex flex-col gap-5"
            onSubmit={(e) => { e.preventDefault(); onSignIn(); }}
          >
            <div className="flex flex-col gap-2">
              <label className="text-xs font-semibold text-slate-900 dark:text-slate-200" htmlFor="email">Email</label>
              <input 
                className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white placeholder-slate-400 focus:ring-1 focus:ring-slate-900 dark:focus:ring-white focus:border-slate-900 dark:focus:border-white outline-none transition-all text-sm shadow-sm" 
                id="email" 
                placeholder="Enter your email" 
                required 
                type="email"
                defaultValue="mike.smith@mauriciosetters.com"
              />
            </div>

            <div className="flex flex-col gap-2">
              <div className="flex justify-between items-center">
                <label className="text-xs font-semibold text-slate-900 dark:text-slate-200" htmlFor="password">Password</label>
                <a className="text-[10px] font-medium text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors" href="#">Forgot your password?</a>
              </div>
              <input 
                className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white placeholder-slate-400 focus:ring-1 focus:ring-slate-900 dark:focus:ring-white focus:border-slate-900 dark:focus:border-white outline-none transition-all text-sm shadow-sm" 
                id="password" 
                placeholder="Enter your password" 
                required 
                type="password"
                defaultValue="password123"
              />
            </div>

            <button 
              className="mt-2 w-full bg-[#0f172a] dark:bg-white text-white dark:text-[#0f172a] font-bold py-3.5 px-4 rounded-xl transition-all hover:bg-slate-800 dark:hover:bg-slate-100 shadow-sm text-sm"
              type="submit"
            >
              Sign in
            </button>
          </form>
          
          {/* Boxed Footer Link */}
          <div className="w-full mt-8 pt-0">
            <div className="w-full border border-slate-100 dark:border-slate-800 rounded-xl py-4 px-4 text-center">
              <p className="text-slate-500 dark:text-slate-400 font-medium text-[13px]">
                Don't have an account? <a className="text-slate-900 dark:text-white font-bold hover:underline" href="#">Join Mauricio Setters</a>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Theme Toggle Button - Floating as in screenshot style */}
      <div className="fixed bottom-8 right-8">
        <div className="bg-white dark:bg-slate-900 p-3 rounded-full shadow-lg border border-slate-100 dark:border-slate-800 cursor-pointer hover:scale-105 transition-transform">
          <span className="material-icons-outlined text-slate-900 dark:text-white block">dark_mode</span>
        </div>
      </div>
    </div>
  );
};

export default SignIn;
