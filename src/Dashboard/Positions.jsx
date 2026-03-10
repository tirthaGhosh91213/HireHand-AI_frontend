import React, { useState } from 'react';
import { Search, Sun, Moon, Bell, Plus, BarChart2, Package, AlertCircle, MoreVertical, Briefcase, Users, Clock, CheckCircle2, Eye, Trash2 } from 'lucide-react';
import { dashboardStats } from '../constants/mockData.jsx';

export default function Positions({ isDarkMode, toggleTheme, onOpenCreateModal, positionsData, onDeletePosition, onViewDetails }) {
  const [activeTab, setActiveTab] = useState('Open');
  const [openMenuId, setOpenMenuId] = useState(null); // Tracks which 3-dot menu is open

  const filteredPositions = positionsData.filter(pos => pos.status === activeTab);
  const openCount = positionsData.filter(pos => pos.status === 'Open').length;
  const closedCount = positionsData.filter(pos => pos.status === 'Closed').length;

  // Handles clicking the 3 dots without triggering the row click
  const toggleMenu = (e, id) => {
    e.stopPropagation();
    setOpenMenuId(openMenuId === id ? null : id);
  };

  return (
    <div className="flex-1 overflow-y-auto" onClick={() => setOpenMenuId(null)}> {/* Clicking anywhere else closes the menu */}
      {/* Header */}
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

      <div className="p-8 space-y-8">
        
        {/* Stats Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {dashboardStats.map((stat, i) => (
            <div key={i} className="bg-white dark:bg-[#111827] p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 flex items-start gap-4 transition-colors hover:shadow-md">
              <div className={`p-3 rounded-xl ${stat.bg}`}>{stat.icon}</div>
              <div>
                <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{stat.title}</p>
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white my-1">{stat.value}</h3>
                <p className={`text-xs font-medium ${stat.subColor || 'text-slate-400'}`}>{stat.sub}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        <div>
          <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div onClick={onOpenCreateModal} className="bg-white dark:bg-[#111827] p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 flex items-center gap-4 cursor-pointer hover:border-purple-300 dark:hover:border-purple-500/50 transition-all">
              <div className="w-10 h-10 bg-purple-50 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400 rounded-xl flex items-center justify-center"><Plus className="w-5 h-5" /></div>
              <div><h4 className="font-semibold text-slate-900 dark:text-white text-sm">Create a Position</h4><p className="text-xs text-slate-500">Post a new role</p></div>
            </div>
            <div className="bg-white dark:bg-[#111827] p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 flex items-center gap-4 cursor-pointer hover:border-purple-300 dark:hover:border-purple-500/50 transition-all">
              <div className="w-10 h-10 bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400 rounded-xl flex items-center justify-center"><BarChart2 className="w-5 h-5" /></div>
              <div><h4 className="font-semibold text-slate-900 dark:text-white text-sm">View Analytics</h4><p className="text-xs text-slate-500">Hiring insights</p></div>
            </div>
            <div className="bg-white dark:bg-[#111827] p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 flex items-center gap-4 cursor-pointer hover:border-purple-300 dark:hover:border-purple-500/50 transition-all">
              <div className="w-10 h-10 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded-xl flex items-center justify-center"><Package className="w-5 h-5" /></div>
              <div><h4 className="font-semibold text-slate-900 dark:text-white text-sm">Decision Packs</h4><p className="text-xs text-slate-500">Review bundles</p></div>
            </div>
          </div>
        </div>

        {/* Positions Table */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">Positions</h2>
            <div className="flex bg-slate-100 dark:bg-slate-800 p-1 rounded-lg">
              <button onClick={() => setActiveTab('Open')} className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all ${activeTab === 'Open' ? 'bg-white dark:bg-[#111827] shadow-sm text-purple-600 dark:text-purple-400' : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300'}`}>Open ({openCount})</button>
              <button onClick={() => setActiveTab('Closed')} className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all ${activeTab === 'Closed' ? 'bg-white dark:bg-[#111827] shadow-sm text-purple-600 dark:text-purple-400' : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300'}`}>Closed ({closedCount})</button>
            </div>
          </div>

          <div className="bg-white dark:bg-[#111827] rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 overflow-hidden w-full">
            <div className="overflow-x-visible w-full">
              <table className="w-full text-left text-sm whitespace-nowrap min-w-max">
                <thead className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 font-medium">
                  <tr>
                    <th className="px-4 py-3">Req ID</th>
                    <th className="px-4 py-3">Role</th>
                    <th className="px-4 py-3">BU</th>
                    <th className="px-4 py-3">Location</th>
                    <th className="px-4 py-3 text-center">Candidates</th>
                    <th className="px-4 py-3 text-center">Shortlisted</th>
                    <th className="px-4 py-3">Risk Flags</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3">Updated</th>
                    <th className="px-4 py-3"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  
                  {filteredPositions.length > 0 ? (
                    filteredPositions.map((pos) => (
                      <tr 
                        key={pos.id} 
                        onClick={() => onViewDetails(pos)} // Clicking the row opens details
                        className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors cursor-pointer group"
                      >
                        <td className="px-4 py-3 text-slate-500 dark:text-slate-400">{pos.id}</td>
                        <td className="px-4 py-3 font-medium text-slate-900 dark:text-white group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">{pos.role}</td>
                        <td className="px-4 py-3 text-slate-500 dark:text-slate-400">{pos.bu}</td>
                        <td className="px-4 py-3 text-slate-500 dark:text-slate-400">{pos.location}</td>
                        <td className="px-4 py-3 font-medium text-slate-900 dark:text-white text-center">{pos.candidates}</td>
                        <td className="px-4 py-3 font-medium text-slate-900 dark:text-white text-center">{pos.short}</td>
                        <td className="px-4 py-3">
                          {pos.flagType === 'danger' && <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium bg-red-50 text-red-600 border border-red-200 dark:bg-red-900/20 dark:border-red-800/50"><AlertCircle className="w-3.5 h-3.5"/> {pos.flag}</span>}
                          {pos.flagType === 'warning' && <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium bg-yellow-50 text-yellow-700 border border-yellow-200 dark:bg-yellow-900/20 dark:border-yellow-800/50"><AlertCircle className="w-3.5 h-3.5"/> {pos.flag}</span>}
                          {pos.flagType === 'none' && <span className="text-slate-400">{pos.flag}</span>}
                        </td>
                        <td className="px-4 py-3">
                          <span className={`inline-flex px-2.5 py-1 rounded-md text-xs font-medium border ${pos.status === 'Open' ? 'bg-emerald-50 text-emerald-600 border-emerald-200 dark:bg-emerald-900/20 dark:border-emerald-800/50' : 'bg-slate-50 text-slate-600 border-slate-200 dark:bg-slate-800 dark:text-slate-400 dark:border-slate-700'}`}>
                            {pos.status}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-slate-500 dark:text-slate-400">{pos.date}</td>
                        
                        {/* 3 Dot Action Menu */}
                        <td className="px-4 py-3 text-right relative">
                          <button 
                            onClick={(e) => toggleMenu(e, pos.id)} 
                            className="text-slate-400 hover:text-slate-900 dark:hover:text-white p-1 rounded-md hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
                          >
                            <MoreVertical className="w-5 h-5" />
                          </button>

                          {/* Dropdown Box */}
                          {openMenuId === pos.id && (
                            <div className="absolute right-8 top-10 w-40 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg shadow-xl z-50 overflow-hidden animate-fade-in-up">
                              <button 
                                onClick={(e) => { e.stopPropagation(); onViewDetails(pos); }}
                                className="w-full flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
                              >
                                <Eye className="w-4 h-4" /> View Details
                              </button>
                              <div className="h-px bg-slate-100 dark:bg-slate-700"></div>
                              <button 
                                onClick={(e) => { e.stopPropagation(); onDeletePosition(pos.id); }}
                                className="w-full flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                              >
                                <Trash2 className="w-4 h-4" /> Delete Role
                              </button>
                            </div>
                          )}
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="10" className="px-4 py-16 text-center text-slate-500 dark:text-slate-400 animate-fade-in">
                        <Package className="w-12 h-12 mx-auto mb-3 text-slate-300 dark:text-slate-600" />
                        <p className="font-medium text-slate-700 dark:text-slate-300 text-base">No {activeTab.toLowerCase()} positions found</p>
                      </td>
                    </tr>
                  )}

                </tbody>
              </table>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}