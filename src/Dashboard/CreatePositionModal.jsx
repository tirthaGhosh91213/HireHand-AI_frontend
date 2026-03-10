import React, { useState } from 'react';
import { X, Plus, Sparkles } from 'lucide-react';

export default function CreatePositionModal({ onClose, onSuccess }) {
  const [formData, setFormData] = useState({
    title: '',
    bu: '',
    location: '',
    level: 'Mid'
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Generate a fake REQ ID and construct the new position object
    const newReqId = `REQ-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    
    const newPosition = {
      id: newReqId,
      role: formData.title,
      bu: formData.bu || "-",
      location: formData.location || "Remote",
      candidates: 0,
      short: 0,
      flag: "-",
      flagType: "none",
      status: "Open",
      date: new Date().toISOString().split('T')[0] // Gets current date: YYYY-MM-DD
    };

    onSuccess(newPosition); // Pass the data back to Dashboard.jsx to update the table
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4 animate-fade-in">
      <div className="bg-white dark:bg-[#111827] w-full max-w-md rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden">
        
        <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-start justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-purple-600 rounded-xl flex items-center justify-center text-white shadow-md">
              <Plus className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">Create Position</h2>
              <p className="text-sm text-slate-500 dark:text-slate-400">Add a new open role</p>
            </div>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 dark:hover:text-white transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          <div>
            <label className="block text-sm font-medium text-slate-600 dark:text-slate-300 mb-2">Position Title</label>
            <input 
              type="text" 
              required
              placeholder="e.g. Software Engineer" 
              value={formData.title}
              onChange={(e) => setFormData({...formData, title: e.target.value})}
              className="w-full px-4 py-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm focus:ring-2 focus:ring-purple-500 focus:outline-none dark:text-white" 
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-slate-600 dark:text-slate-300 mb-2">Business Unit</label>
            <input 
              type="text" 
              placeholder="e.g. Engineering" 
              value={formData.bu}
              onChange={(e) => setFormData({...formData, bu: e.target.value})}
              className="w-full px-4 py-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm focus:ring-2 focus:ring-purple-500 focus:outline-none dark:text-white" 
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-600 dark:text-slate-300 mb-2">Location</label>
            <input 
              type="text" 
              placeholder="e.g. San Francisco, CA" 
              value={formData.location}
              onChange={(e) => setFormData({...formData, location: e.target.value})}
              className="w-full px-4 py-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm focus:ring-2 focus:ring-purple-500 focus:outline-none dark:text-white" 
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-600 dark:text-slate-300 mb-2">Level</label>
            <select 
              value={formData.level}
              onChange={(e) => setFormData({...formData, level: e.target.value})}
              className="w-full px-4 py-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm focus:ring-2 focus:ring-purple-500 focus:outline-none dark:text-white appearance-none"
            >
              <option>Entry Level</option>
              <option>Mid</option>
              <option>Senior</option>
              <option>Lead / Manager</option>
            </select>
          </div>

          <div className="pt-4 flex items-center justify-end gap-4 border-t border-slate-100 dark:border-slate-800 mt-6">
            <button type="button" onClick={onClose} className="px-5 py-2.5 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors">
              Cancel
            </button>
            <button type="submit" className="px-5 py-2.5 bg-purple-500 hover:bg-purple-600 text-white rounded-xl text-sm font-semibold flex items-center gap-2 transition-colors">
              <Sparkles className="w-4 h-4" /> Create Position
            </button>
          </div>
        </form>

      </div>
    </div>
  );
}