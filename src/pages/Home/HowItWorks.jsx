import React from 'react';
import { FileText, Cpu, CheckCircle } from 'lucide-react';

export default function HowItWorks() {
  const steps = [
    {
      num: 1,
      icon: <FileText className="w-8 h-8 text-purple-600 dark:text-purple-400" />,
      title: "Paste Job Description",
      desc: "Simply paste your job description into our intelligent parser."
    },
    {
      num: 2,
      icon: <Cpu className="w-8 h-8 text-purple-600 dark:text-purple-400" />,
      title: "AI Generates Questions",
      desc: "Our AI analyzes the JD and creates tailored interview questions."
    },
    {
      num: 3,
      icon: <CheckCircle className="w-8 h-8 text-purple-600 dark:text-purple-400" />,
      title: "Customize & Export",
      desc: "Edit, reorder, and export your perfect question set."
    }
  ];

  return (
    <section id="how-it-works" className="py-24 bg-slate-50 dark:bg-[#0a0f1c] transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4">
            <span className="text-slate-900 dark:text-white">How It </span>
            <span className="text-slate-400 dark:text-slate-500">Works.</span>
          </h2>
          <p className="text-lg text-slate-500 dark:text-slate-400 max-w-xl mx-auto">
            Get interview-ready in three simple steps.
          </p>
        </div>

        <div className="relative">
          {/* Horizontal Line for Desktop */}
          <div className="hidden md:block absolute top-12 left-24 right-24 h-0.5 bg-gradient-to-r from-purple-200 via-purple-400 to-purple-200 dark:from-purple-900 dark:via-purple-600 dark:to-purple-900 z-0"></div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative z-10">
            {steps.map((step, idx) => (
              <div key={idx} className="flex flex-col items-center text-center group cursor-default">
                <div className="relative mb-6">
                  {/* Icon Container */}
                  <div className="w-24 h-24 bg-purple-100 dark:bg-slate-800 rounded-2xl flex items-center justify-center border-2 border-white dark:border-[#0a0f1c] shadow-lg group-hover:-translate-y-2 transition-transform duration-300">
                    {step.icon}
                  </div>
                  {/* Badge Number */}
                  <div className="absolute -top-3 -right-3 w-8 h-8 bg-purple-600 text-white rounded-full flex items-center justify-center font-bold text-sm shadow-md">
                    {step.num}
                  </div>
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">{step.title}</h3>
                <p className="text-slate-500 dark:text-slate-400 max-w-xs">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}