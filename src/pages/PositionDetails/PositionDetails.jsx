import React, { useState } from 'react';
import { 
  ArrowLeft, Download, UserPlus, Layout, FileText, Users, 
  BrainCircuit, Video, Package, ShieldCheck, FileSearch, 
  Settings, Target, AlertTriangle, Activity, Search, Sun, Moon, Bell 
} from 'lucide-react';
import JDTab from './JDTab'; // <-- 1. IMPORT THE NEW COMPONENT

export default function PositionDetails({ position, onBack, isDarkMode, toggleTheme }) {
  const [activeTab, setActiveTab] = useState('Overview');

  const tabs = [
    { name: 'Overview', icon: <Layout className="w-4 h-4" /> },
    { name: 'JD', icon: <FileText className="w-4 h-4" /> },
    { name: 'Candidates', icon: <Users className="w-4 h-4" />, badge: position.candidates },
    { name: 'Psychometrics', icon: <BrainCircuit className="w-4 h-4" /> },
    { name: 'Interviews', icon: <Video className="w-4 h-4" /> },
    { name: 'Decision Pack', icon: <Package className="w-4 h-4" /> },
    { name: 'Integrity', icon: <ShieldCheck className="w-4 h-4" /> },
    { name: 'Evidence', icon: <FileSearch className="w-4 h-4" /> },
    { name: 'Settings', icon: <Settings className="w-4 h-4" /> },
  ];

  return (
    <div className="flex-1 overflow-y-auto bg-[#f8f9fc] dark:bg-[#0a0f1c] animate-fade-in">
      
      {/* Top Header */}
      <header className="bg-white dark:bg-[#111827] border-b border-slate-200 dark:border-slate-800 px-8 py-4 flex items-center justify-between sticky top-0 z-20 transition-colors duration-500">
        <h1 className="text-xl font-bold text-slate-900 dark:text-white">Dashboard</h1>
        <div className="flex items-center gap-6">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input type="text" placeholder="Search candidates, positions..." className="pl-10 pr-4 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 w-64 dark:text-white transition-colors"/>
          </div>
          <button onClick={toggleTheme} className="text-slate-400 hover:text-slate-600 dark:hover:text-white transition-colors">
            {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>
          <button className="text-slate-400 hover:text-slate-600 dark:hover:text-white transition-colors relative">
            <Bell className="w-5 h-5" />
            <span className="absolute 0 right-0.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white dark:border-[#111827]"></span>
          </button>
          <div className="w-9 h-9 bg-purple-600 rounded-full flex items-center justify-center text-white font-bold text-sm cursor-pointer shadow-md">A</div>
        </div>
      </header>

      <div className="p-8 max-w-7xl mx-auto space-y-8">
        
        {/* Sub-Header & Actions */}
        <div className="flex items-start justify-between">
          <div className="flex items-start gap-4">
            <button onClick={onBack} className="mt-1 p-2 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-colors shadow-sm">
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div>
              <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">{position.role}</h2>
              <div className="flex items-center gap-3 text-sm text-slate-500 dark:text-slate-400">
                <span className="bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-slate-300 px-2 py-0.5 rounded font-semibold text-xs border border-slate-300 dark:border-slate-700">{position.id}</span>
                <span className="font-medium">{position.bu}</span>
                <span>•</span>
                <span className="font-medium">{position.location}</span>
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <button className="px-4 py-2.5 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 rounded-xl text-sm font-semibold flex items-center gap-2 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors shadow-sm">
              <Download className="w-4 h-4" /> Board Pack
            </button>
            <button className="px-4 py-2.5 bg-purple-600 hover:bg-purple-700 text-white rounded-xl text-sm font-semibold flex items-center gap-2 transition-colors shadow-md shadow-purple-500/20">
              <UserPlus className="w-4 h-4" /> Add Candidate
            </button>
          </div>
        </div>

        {/* Horizontal Tabs */}
        <div className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-px overflow-x-auto hide-scrollbar">
          {tabs.map((tab) => (
            <button
              key={tab.name}
              onClick={() => setActiveTab(tab.name)}
              className={`flex items-center gap-2 px-4 py-2.5 text-sm font-medium rounded-t-lg transition-colors whitespace-nowrap ${
                activeTab === tab.name 
                  ? 'bg-purple-100/50 dark:bg-purple-900/20 text-purple-700 dark:text-purple-400 border-b-2 border-purple-600 dark:border-purple-500' 
                  : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800/50'
              }`}
            >
              {tab.icon}
              {tab.name}
              {tab.badge !== undefined && (
                <span className="ml-1 bg-purple-200 dark:bg-purple-800 text-purple-800 dark:text-purple-200 py-0.5 px-2 rounded-full text-xs font-bold">
                  {tab.badge}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* --- ROUTING CONTENT AREA --- */}
        <div className="mt-6">
          
          {/* Overview Tab Content */}
          {activeTab === 'Overview' && (
            <div className="space-y-6 animate-fade-in">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="bg-white dark:bg-[#111827] p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800">
                  <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 text-sm font-medium mb-4">
                    <Users className="w-4 h-4 text-blue-500" /> Total Candidates
                  </div>
                  <h3 className="text-3xl font-bold text-slate-900 dark:text-white">{position.candidates}</h3>
                </div>
                
                <div className="bg-white dark:bg-[#111827] p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800">
                  <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 text-sm font-medium mb-4">
                    <Target className="w-4 h-4 text-emerald-500" /> Avg Composite Score
                  </div>
                  <h3 className="text-3xl font-bold text-slate-900 dark:text-white">0.0</h3>
                </div>
                
                <div className="bg-white dark:bg-[#111827] p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800">
                  <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 text-sm font-medium mb-4">
                    <Activity className="w-4 h-4 text-emerald-500" /> SLA Status
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white mt-1">On Track</h3>
                </div>
                
                <div className="bg-white dark:bg-[#111827] p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800">
                  <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 text-sm font-medium mb-4">
                    <AlertTriangle className="w-4 h-4 text-yellow-500" /> Risk Flags
                  </div>
                  <h3 className="text-3xl font-bold text-slate-900 dark:text-white">{position.flagType !== 'none' ? 1 : 0}</h3>
                </div>
              </div>

              <div className="bg-white dark:bg-[#111827] p-8 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800">
                <h3 className="font-bold text-slate-900 dark:text-white mb-8">Pipeline Funnel</h3>
                <div className="space-y-6">
                  
                  <div className="flex items-center gap-6">
                    <span className="w-32 text-sm font-medium text-slate-500 dark:text-slate-400">Sourced</span>
                    <div className="flex-1 h-10 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden relative">
                      <div className="absolute top-0 left-0 h-full bg-purple-600 rounded-full" style={{ width: '100%' }}></div>
                      <span className="absolute right-4 top-1/2 -translate-y-1/2 text-white font-bold text-sm z-10">{position.candidates}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-6">
                    <span className="w-32 text-sm font-medium text-slate-500 dark:text-slate-400">Psychometrics</span>
                    <div className="flex-1 h-10 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden relative">
                      <div className="absolute top-0 left-0 h-full bg-purple-600 rounded-full" style={{ width: '70%' }}></div>
                      <span className="absolute right-4 top-1/2 -translate-y-1/2 text-white font-bold text-sm z-10">{position.candidates > 0 ? Math.floor(position.candidates * 0.7) : 0}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-6">
                    <span className="w-32 text-sm font-medium text-slate-500 dark:text-slate-400">Interview</span>
                    <div className="flex-1 h-10 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden relative">
                      <div className="absolute top-0 left-0 h-full bg-purple-600 rounded-full" style={{ width: '45%' }}></div>
                      <span className="absolute right-4 top-1/2 -translate-y-1/2 text-white font-bold text-sm z-10">{position.short}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-6">
                    <span className="w-32 text-sm font-medium text-slate-500 dark:text-slate-400">Offer</span>
                    <div className="flex-1 h-10 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden relative">
                      <div className="absolute top-0 left-0 h-full bg-purple-600 rounded-full" style={{ width: '20%' }}></div>
                      <span className="absolute right-4 top-1/2 -translate-y-1/2 text-white font-bold text-sm z-10">0</span>
                    </div>
                  </div>

                </div>
              </div>
            </div>
          )}

          {/* 2. THE NEW JD TAB RENDERS HERE */}
          {activeTab === 'JD' && (
            <JDTab />
          )}

        </div>
      </div>
    </div>
  );
}