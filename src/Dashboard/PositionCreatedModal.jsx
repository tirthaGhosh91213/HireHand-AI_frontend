import React from 'react';
import { X, Check, Sparkles, Upload, FileText, ArrowRight } from 'lucide-react';

export default function PositionCreatedModal({ onClose, reqId }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4 animate-fade-in">
      <div className="bg-white dark:bg-[#111827] w-full max-w-md rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden">
        
        {/* Header */}
        <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-start justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 rounded-full flex items-center justify-center">
              <Check className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">Position Created!</h2>
              {/* Here is where the dynamic Req ID is displayed */}
              <p className="text-sm text-slate-500 dark:text-slate-400">{reqId || "REQ-2024-2394"}</p>
            </div>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 dark:hover:text-white transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6">
          <p className="text-sm font-medium text-slate-600 dark:text-slate-300 mb-4">What would you like to do next?</p>
          
          <div className="space-y-3">
            {/* Option 1 */}
            <div className="border border-slate-100 dark:border-slate-700 rounded-xl p-4 flex items-center gap-4 cursor-pointer hover:border-purple-500 dark:hover:border-purple-500 transition-colors group">
              <div className="w-12 h-12 bg-purple-600 rounded-xl flex items-center justify-center text-white shadow-sm">
                <Sparkles className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-semibold text-slate-900 dark:text-white text-sm">Create JD with AI</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400">Use the Adaptive JD Generator</p>
              </div>
            </div>

            {/* Option 2 */}
            <div className="border border-slate-100 dark:border-slate-700 rounded-xl p-4 flex items-center gap-4 cursor-pointer hover:border-slate-300 dark:hover:border-slate-500 transition-colors group">
              <div className="w-12 h-12 bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 rounded-xl flex items-center justify-center">
                <Upload className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-semibold text-slate-900 dark:text-white text-sm">Upload JD</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400">Upload an existing document</p>
              </div>
            </div>

            {/* Option 3 */}
            <div className="border border-slate-100 dark:border-slate-700 rounded-xl p-4 flex items-center gap-4 cursor-pointer hover:border-slate-300 dark:hover:border-slate-500 transition-colors group">
              <div className="w-12 h-12 bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 rounded-xl flex items-center justify-center">
                <FileText className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-semibold text-slate-900 dark:text-white text-sm">Paste JD</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400">Manually paste the job description</p>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="mt-8 flex items-center justify-between">
            <button onClick={onClose} className="text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors">
              Skip for now
            </button>
            <button onClick={onClose} className="px-5 py-2.5 bg-purple-600 hover:bg-purple-700 text-white rounded-xl text-sm font-semibold flex items-center gap-2 transition-colors shadow-md shadow-purple-500/20">
              Go to Position <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}