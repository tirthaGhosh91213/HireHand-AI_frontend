import React, { useState, useEffect } from 'react';
import { Sun, Moon, ArrowRight, Star } from 'lucide-react';

export default function Hero({ isDarkMode, toggleTheme, onGetStarted }) {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(true);
  }, []);

  return (
    <div className="relative overflow-hidden pt-6 px-4 sm:px-6 lg:px-8">
      
      {/* Dynamic Background Glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-500/15 dark:bg-purple-600/20 blur-[120px] rounded-full pointer-events-none transition-all duration-700"></div>

      {/* Floating Navbar */}
      <nav className={`max-w-5xl mx-auto bg-white/70 dark:bg-[#111827]/70 backdrop-blur-lg border border-slate-200 dark:border-white/10 shadow-sm rounded-full px-6 py-3 flex items-center justify-between relative z-20 transition-all duration-1000 transform ${loaded ? 'translate-y-0 opacity-100' : '-translate-y-10 opacity-0'}`}>
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-purple-600 rounded-lg flex items-center justify-center text-white font-bold shadow-lg shadow-purple-500/30">
            ✧
          </div>
          <span className="font-bold text-lg tracking-tight text-slate-900 dark:text-white">HireHand AI</span>
        </div>
        
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600 dark:text-slate-300">
          <a href="#features" className="hover:text-purple-600 dark:hover:text-purple-400 transition-colors">Features</a>
          <a href="#how-it-works" className="hover:text-purple-600 dark:hover:text-purple-400 transition-colors">How It Works</a>
          <a href="#testimonials" className="hover:text-purple-600 dark:hover:text-purple-400 transition-colors">Testimonials</a>
        </div>

        <div className="flex items-center gap-4">
          <button 
            onClick={toggleTheme}
            className="text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-colors p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800"
          >
            {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>
          <button 
            onClick={onGetStarted}
            className="bg-purple-600 hover:bg-purple-700 text-white px-5 py-2 rounded-full text-sm font-semibold transition-all shadow-md shadow-purple-500/20"
          >
            Get Started
          </button>
        </div>
      </nav>

      {/* Hero Content */}
      <main className="max-w-7xl mx-auto pt-20 pb-32 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          <div className={`max-w-2xl transition-all duration-1000 delay-100 transform ${loaded ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight leading-[1.1] mb-6">
              <span className="text-slate-900 dark:text-white block transition-colors duration-500">HireHand AI.</span>
              <span className="text-slate-400 dark:text-slate-500 block">Recruiting</span>
              <span className="text-slate-400 dark:text-slate-500 block">Reinvented.</span>
            </h1>
            
            <p className="text-lg text-slate-600 dark:text-slate-400 mb-10 max-w-md leading-relaxed transition-colors duration-500">
              The only AI-powered platform that parses JDs, generates interview questions, and ranks talent instantly.
            </p>

            <button 
              onClick={onGetStarted}
              className="group flex items-center gap-2 border-2 border-slate-300 dark:border-slate-700 hover:border-purple-600 dark:hover:border-purple-500 text-slate-900 dark:text-white px-6 py-3 rounded-full font-semibold transition-all mb-12 bg-white dark:bg-transparent"
            >
              Start Building Teams 
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* Right Column: Avatars */}
          <div className={`hidden lg:block relative h-[500px] transition-all duration-1000 delay-300 transform ${loaded ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            
            <div className="absolute top-10 right-32 flex flex-col items-center gap-3 hover:-translate-y-2 transition-transform duration-300 cursor-pointer">
              <div className="text-center">
                <p className="font-semibold text-slate-900 dark:text-white text-sm">Samiran Samnta</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">Chief Technology Officer</p>
              </div>
              <div className="w-32 h-32 rounded-full p-1 bg-white dark:bg-slate-800 shadow-[0_0_40px_rgba(168,85,247,0.3)]">
                <img src="https://i.pravatar.cc/150?img=11" alt="CTO" className="w-full h-full object-cover rounded-full" />
              </div>
            </div>

            <div className="absolute bottom-10 right-10 flex flex-col items-center gap-3 hover:-translate-y-2 transition-transform duration-300 cursor-pointer">
              <div className="w-32 h-32 rounded-full p-1 bg-white dark:bg-slate-800 shadow-[0_0_40px_rgba(168,85,247,0.3)]">
                <img src="https://i.pravatar.cc/150?img=68" alt="CEO" className="w-full h-full object-cover rounded-full" />
              </div>
              <div className="text-center">
                <p className="font-semibold text-slate-900 dark:text-white text-sm">Arnab Senapati</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">Co-founder & CEO</p>
              </div>
            </div>

          </div>
        </div>
      </main>
    </div>
  );
}