import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-white dark:bg-[#0a0f1c] border-t border-slate-200 dark:border-slate-800 pt-16 pb-8 transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Branding */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 bg-purple-600 rounded-lg flex items-center justify-center text-white font-bold">
                ✧
              </div>
              <span className="font-bold text-xl tracking-tight text-slate-900 dark:text-white">HireHand AI</span>
            </div>
            <p className="text-slate-500 dark:text-slate-400 max-w-sm">
              The ultimate AI recruiting engine. Automate your screening, generate dynamic questions, and hire top talent faster.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-bold text-slate-900 dark:text-white mb-4">Product</h4>
            <ul className="space-y-3 text-slate-500 dark:text-slate-400">
              <li><a href="#features" className="hover:text-purple-600 dark:hover:text-purple-400 transition-colors">Features</a></li>
              <li><a href="#how-it-works" className="hover:text-purple-600 dark:hover:text-purple-400 transition-colors">How it Works</a></li>
              <li><a href="#testimonials" className="hover:text-purple-600 dark:hover:text-purple-400 transition-colors">Testimonials</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-slate-900 dark:text-white mb-4">Company</h4>
            <ul className="space-y-3 text-slate-500 dark:text-slate-400">
              <li><a href="#" className="hover:text-purple-600 dark:hover:text-purple-400 transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-purple-600 dark:hover:text-purple-400 transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-purple-600 dark:hover:text-purple-400 transition-colors">Contact</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-200 dark:border-slate-800 text-center md:text-left flex flex-col md:flex-row justify-between items-center text-sm text-slate-500 dark:text-slate-400">
          <p>© {new Date().getFullYear()} HireHand AI. All rights reserved.</p>
        </div>

      </div>
    </footer>
  );
}