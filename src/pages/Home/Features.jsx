import React from 'react';
import { FileText, Cpu, Calendar, Target, BarChart2 } from 'lucide-react';

export default function Features() {
  const features = [
    {
      icon: <FileText className="w-6 h-6 text-white" />,
      title: "Smart JD Parsing",
      description: "Automatically extracts key requirements, skills, and qualifications from any job description with advanced NLP.",
      colSpan: "md:col-span-1 lg:row-span-2", // Makes this card taller on large screens if desired, or standard grid
    },
    {
      icon: <Cpu className="w-6 h-6 text-white" />,
      title: "Auto-Question Generation",
      description: "AI-powered question creation tailored to the specific role, experience level, and industry requirements."
    },
    {
      icon: <Calendar className="w-6 h-6 text-white" />,
      title: "Interview Scheduling",
      description: "Plan and organize your hiring pipeline with integrated scheduling and candidate tracking."
    },
    {
      icon: <Target className="w-6 h-6 text-white" />,
      title: "Role-Specific Analysis",
      description: "Questions tailored to job categories - engineering, design, sales, marketing, and more."
    },
    {
      icon: <BarChart2 className="w-6 h-6 text-white" />,
      title: "Candidate Insights",
      description: "Track and compare responses across candidates with detailed analytics and scoring."
    }
  ];

  return (
    <section id="features" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4">
            <span className="text-slate-900 dark:text-white transition-colors duration-500">Powerful </span>
            <span className="text-slate-400 dark:text-slate-500">Features.</span>
          </h2>
          <p className="text-lg text-slate-500 dark:text-slate-400 max-w-2xl mx-auto transition-colors duration-500">
            Everything you need to streamline your interview process and find the best candidates.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, idx) => (
            <div 
              key={idx} 
              className={`bg-white dark:bg-[#111827] p-8 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 hover:shadow-md hover:border-purple-500/30 dark:hover:border-purple-500/50 transition-all duration-300 group cursor-default ${feature.colSpan || ''}`}
            >
              <div className="w-12 h-12 bg-purple-600 rounded-xl flex items-center justify-center mb-6 shadow-md shadow-purple-500/20 group-hover:scale-110 transition-transform">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">{feature.title}</h3>
              <p className="text-slate-500 dark:text-slate-400 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}