import React from 'react';
import { Home, Users, Calendar, BarChart2, Package, Settings, Shield, LogOut, FileText } from 'lucide-react';

export default function Sidebar({ onLogout, onPasteJD }) { // <-- Make sure onPasteJD is here!
  return (
    <aside className="w-64 bg-white dark:bg-[#111827] border-r border-slate-200 dark:border-slate-800 flex flex-col transition-colors duration-500 h-screen sticky top-0">
      <div className="p-6">
        <div className="flex items-center gap-2 mb-8">
          <div className="w-8 h-8 bg-purple-600 rounded-lg flex items-center justify-center text-white font-bold">✧</div>
          <span className="font-bold text-lg tracking-tight text-slate-900 dark:text-white">HireHand AI</span>
        </div>
        
        {/* Make sure onClick={onPasteJD} is on this button! */}
        <button 
          onClick={onPasteJD} 
          className="w-full bg-purple-600 hover:bg-purple-700 text-white px-4 py-2.5 rounded-lg text-sm font-semibold flex items-center justify-center gap-2 transition-all shadow-md shadow-purple-500/20 mb-8"
        >
          <FileText className="w-4 h-4" /> ✧ Paste Job Description
        </button>

        <div className="text-xs font-semibold text-slate-400 mb-4 uppercase tracking-wider">Menu</div>
        <nav className="space-y-1 mb-8">
          <a href="#" className="flex items-center gap-3 px-3 py-2.5 bg-purple-50 dark:bg-purple-900/20 text-purple-700 dark:text-purple-400 rounded-lg font-medium text-sm"><Home className="w-4 h-4" /> Home</a>
          <a href="#" className="flex items-center gap-3 px-3 py-2.5 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg font-medium text-sm transition-colors"><Users className="w-4 h-4" /> Candidates</a>
          <a href="#" className="flex items-center gap-3 px-3 py-2.5 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg font-medium text-sm transition-colors"><Calendar className="w-4 h-4" /> Scheduling</a>
          <a href="#" className="flex items-center gap-3 px-3 py-2.5 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg font-medium text-sm transition-colors"><BarChart2 className="w-4 h-4" /> Analytics</a>
          <a href="#" className="flex items-center gap-3 px-3 py-2.5 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg font-medium text-sm transition-colors"><Package className="w-4 h-4" /> Decision Packs</a>
        </nav>

        <div className="text-xs font-semibold text-slate-400 mb-4 uppercase tracking-wider">Admin</div>
        <nav className="space-y-1">
          <a href="#" className="flex items-center gap-3 px-3 py-2.5 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg font-medium text-sm transition-colors"><Settings className="w-4 h-4" /> Config</a>
          <a href="#" className="flex items-center gap-3 px-3 py-2.5 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg font-medium text-sm transition-colors"><Shield className="w-4 h-4" /> Audit & Governance</a>
        </nav>
      </div>

      <div className="mt-auto p-6 border-t border-slate-200 dark:border-slate-800">
        <button onClick={onLogout} className="flex items-center gap-3 px-3 py-2.5 w-full text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg font-medium text-sm transition-colors">
          <LogOut className="w-4 h-4" /> Logout
        </button>
      </div>
    </aside>
  );
}