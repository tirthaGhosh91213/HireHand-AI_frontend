import React, { useState, useEffect } from 'react';
import Hero from './pages/Home/Hero';
import Features from './pages/Home/Features';
import HowItWorks from './pages/Home/HowItWorks';
import Testimonials from './pages/Home/Testimonials';
import Footer from './components/Footer';
import Login from './Auth/Login';
import Dashboard from './Dashboard/Dashboard';

export default function App() {
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [currentPage, setCurrentPage] = useState('home'); // 'home', 'login', 'dashboard'

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const toggleTheme = () => setIsDarkMode(!isDarkMode);

  return (
    <div className="scroll-smooth">
      <div className="min-h-screen bg-[#f8f9fc] dark:bg-[#0a0f1c] text-slate-900 dark:text-slate-100 transition-colors duration-500 font-sans selection:bg-purple-500/30">
        
        {/* Landing Page */}
        {currentPage === 'home' && (
          <div className="animate-fade-in">
            <Hero isDarkMode={isDarkMode} toggleTheme={toggleTheme} onGetStarted={() => setCurrentPage('login')} />
            <Features />
            <HowItWorks />
            <Testimonials />
            <Footer />
          </div>
        )}

        {/* Login Page */}
        {currentPage === 'login' && (
          <Login 
            onLogin={() => setCurrentPage('dashboard')} 
            onBack={() => setCurrentPage('home')} 
          />
        )}

        {/* Enterprise Dashboard */}
        {currentPage === 'dashboard' && (
          <Dashboard 
            onLogout={() => setCurrentPage('home')} 
            isDarkMode={isDarkMode} 
            toggleTheme={toggleTheme} 
          />
        )}

      </div>
    </div>
  );
}