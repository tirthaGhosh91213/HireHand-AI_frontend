import React, { useState } from 'react';
import { 
  FileText, PenLine, Upload, Sparkles, Loader2, AlertTriangle, 
  GraduationCap, Briefcase, CheckCircle2, ListChecks, Layers, 
  ShieldAlert, Target, Users, BrainCircuit, CalendarCheck 
} from 'lucide-react';

export default function JDTab() {
  const [view, setView] = useState('empty'); // 'empty', 'paste', 'loading', 'result'
  const [jdText, setJdText] = useState('');
  const [enhancedJd, setEnhancedJd] = useState(null);
  const [error, setError] = useState(null);

  const API_KEY = import.meta.env.VITE_OPENAI_API_KEY;

  const handleEnhanceJD = async () => {
    if (!jdText.trim()) return;
    
    setError(null);
    setView('loading');

    const systemPrompt = `
      You are an expert Executive Recruiter and Organizational Designer. 
      Take the following rough/basic job description and enhance it into a highly professional, comprehensive, and strategic Job Description document.
      
      You MUST return exactly ONLY a valid JSON object with the following structure. Do not include markdown formatting like \`\`\`json.
      {
        "roleTitle": "String (e.g. Senior Software Engineer)",
        "level": "String",
        "department": "String",
        "location": "String",
        "rolePurpose": "String (A compelling paragraph explaining the strategic impact of the role)",
        "education": ["String", "String"],
        "experience": ["String", "String"],
        "goodToHave": ["String", "String"],
        "keyResponsibilities": ["String", "String"],
        "capabilityStack": ["String", "String"],
        "nonNegotiables": ["String", "String"],
        "outcomes12Month": [
          {"timeframe": "By 30 days", "outcome": "String"},
          {"timeframe": "By 90 days", "outcome": "String"},
          {"timeframe": "By 6 months", "outcome": "String"},
          {"timeframe": "By 12 months", "outcome": "String"}
        ],
        "interfaceMap": {
          "reportsTo": "String",
          "manages": "String",
          "collaboratesWith": "String",
          "externalInterfaces": "String"
        },
        "psychometricClusters": [
          {"trait": "Achievement Drive", "score": 9, "description": "String"},
          {"trait": "Systems Thinking", "score": 9, "description": "String"},
          {"trait": "Resilience Under Pressure", "score": 8, "description": "String"},
          {"trait": "Influence & Leadership", "score": 9, "description": "String"},
          {"trait": "Intellectual Curiosity", "score": 7, "description": "String"}
        ],
        "onboardingScorecard": {
          "days30": ["String", "String"],
          "days90": ["String", "String"],
          "months12": ["String", "String"]
        }
      }
    `;

    try {
      if (!API_KEY || API_KEY.includes('YOUR_ACTUAL_API_KEY')) {
        throw new Error("Missing API Key. Please add a valid OpenAI API Key to your .env file as VITE_OPENAI_API_KEY and restart the server.");
      }

      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${API_KEY}`
        },
        body: JSON.stringify({
          model: "gpt-3.5-turbo", // Use gpt-4o for best results if your billing tier allows it
          messages: [
            { role: "system", content: systemPrompt },
            { role: "user", content: `Rough Job Description:\n\n${jdText}` }
          ],
          temperature: 0.7,
        })
      });

      if (!response.ok) {
        const errorData = await response.json();
        if (response.status === 401) throw new Error("Invalid API Key. Please check your OpenAI credentials in the .env file.");
        if (response.status === 429) throw new Error("API Quota exceeded or Rate Limited. Please check your OpenAI billing details.");
        throw new Error(errorData.error?.message || `API Error: ${response.statusText}`);
      }

      const data = await response.json();
      let aiMessage = data.choices[0].message.content;
      
      // Clean up potential markdown formatting
      aiMessage = aiMessage.replace(/```json/g, '').replace(/```/g, '').trim();
      
      const parsedJD = JSON.parse(aiMessage);
      setEnhancedJd(parsedJD);
      setView('result');

    } catch (err) {
      console.error("JD Enhancement Error:", err);
      setError(err.message);
      setView('paste'); // Go back to the input view to show the error
    }
  };

  // ----------------------------------------------------------------
  // VIEW: The Text Area (Input)
  // ----------------------------------------------------------------
  if (view === 'paste') {
    return (
      <div className="bg-white dark:bg-[#111827] p-8 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800 animate-fade-in flex flex-col min-h-[600px] relative overflow-hidden">
        
        {/* Error Banner */}
        {error && (
          <div className="mb-6 p-4 bg-red-50 dark:bg-red-900/20 border-l-4 border-red-500 rounded-r-xl flex items-start gap-3 animate-fade-in">
            <AlertTriangle className="w-5 h-5 text-red-600 dark:text-red-400 shrink-0 mt-0.5" />
            <div>
              <h4 className="text-sm font-bold text-red-800 dark:text-red-300">Generation Failed</h4>
              <p className="text-sm text-red-600 dark:text-red-400 mt-1">{error}</p>
            </div>
          </div>
        )}

        <div className="flex items-center gap-3 text-slate-900 dark:text-white font-bold mb-6">
          <div className="w-10 h-10 bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 rounded-xl flex items-center justify-center">
            <PenLine className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg">Draft Job Description</h3>
            <p className="text-sm text-slate-500 font-normal">Paste your rough notes. AI will structure it professionally.</p>
          </div>
        </div>
        
        <textarea 
          value={jdText}
          onChange={(e) => setJdText(e.target.value)}
          placeholder="e.g. Need a senior engineer who knows react and node. Needs to manage a small team. Good communication. 5 years experience..."
          className="flex-1 w-full p-6 bg-slate-50 dark:bg-[#0a0f1c] border border-slate-200 dark:border-slate-700 rounded-2xl text-slate-900 dark:text-white focus:ring-2 focus:ring-purple-500 focus:outline-none resize-none transition-all text-base leading-relaxed"
        />

        <div className="mt-6 flex items-center justify-end gap-4">
          <button onClick={() => setView('empty')} className="px-5 py-3 text-sm font-bold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors">
            Cancel
          </button>
          <button 
            disabled={!jdText.trim()}
            onClick={handleEnhanceJD}
            className="px-8 py-3 bg-purple-600 hover:bg-purple-700 disabled:bg-slate-300 dark:disabled:bg-slate-800 disabled:text-slate-400 text-white rounded-xl text-sm font-bold flex items-center gap-2 transition-all shadow-md shadow-purple-500/20"
          >
            <Sparkles className="w-4 h-4" /> Enhance with AI
          </button>
        </div>
      </div>
    );
  }

  // ----------------------------------------------------------------
  // VIEW: Loading State
  // ----------------------------------------------------------------
  if (view === 'loading') {
    return (
      <div className="bg-white dark:bg-[#111827] p-16 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800 flex flex-col items-center justify-center animate-fade-in min-h-[600px]">
        <div className="w-24 h-24 bg-purple-100 dark:bg-purple-900/20 rounded-full flex items-center justify-center mb-8 animate-pulse shadow-inner">
          <Loader2 className="w-12 h-12 text-purple-600 dark:text-purple-400 animate-spin" />
        </div>
        <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-3">Architecting Profile...</h3>
        <p className="text-slate-500 dark:text-slate-400 text-center max-w-md text-base leading-relaxed">
          Transforming your notes into a structured, enterprise-grade competency model and scorecard.
        </p>
      </div>
    );
  }

  // ----------------------------------------------------------------
  // VIEW: Beautiful Result State
  // ----------------------------------------------------------------
  if (view === 'result' && enhancedJd) {
    const jd = enhancedJd;
    return (
      <div className="bg-white dark:bg-[#111827] rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800 animate-fade-in overflow-hidden">
        
        {/* Result Header */}
        <div className="bg-slate-50 dark:bg-slate-800/50 p-8 border-b border-slate-200 dark:border-slate-700/50 flex justify-between items-start">
          <div>
            <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white mb-3 tracking-tight">{jd.roleTitle}</h2>
            <div className="flex flex-wrap gap-2 text-sm font-medium text-slate-600 dark:text-slate-300">
              <span className="bg-white dark:bg-[#111827] px-3 py-1 rounded-md border border-slate-200 dark:border-slate-700 shadow-sm">{jd.level}</span>
              <span className="bg-white dark:bg-[#111827] px-3 py-1 rounded-md border border-slate-200 dark:border-slate-700 shadow-sm">{jd.department}</span>
              <span className="bg-white dark:bg-[#111827] px-3 py-1 rounded-md border border-slate-200 dark:border-slate-700 shadow-sm">{jd.location}</span>
            </div>
          </div>
          <button onClick={() => setView('paste')} className="px-5 py-2.5 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-xl text-sm font-bold flex items-center gap-2 transition-colors shadow-sm">
            <PenLine className="w-4 h-4" /> Edit Input
          </button>
        </div>

        <div className="p-8 space-y-10">
          {/* Role Purpose */}
          <section>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-4">
              <Target className="w-5 h-5 text-purple-600" /> Role Purpose
            </h3>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-base bg-purple-50/50 dark:bg-purple-900/10 p-5 rounded-2xl border border-purple-100 dark:border-purple-900/20">
              {jd.rolePurpose}
            </p>
          </section>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {/* Education & Experience */}
            <div className="space-y-8">
              <section>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-4">
                  <GraduationCap className="w-5 h-5 text-blue-600" /> Education
                </h3>
                <ul className="space-y-3">
                  {jd.education.map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-slate-600 dark:text-slate-300 text-sm"><div className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-2 shrink-0" />{item}</li>
                  ))}
                </ul>
              </section>

              <section>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-4">
                  <Briefcase className="w-5 h-5 text-amber-600" /> Experience
                </h3>
                <ul className="space-y-3">
                  {jd.experience.map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-slate-600 dark:text-slate-300 text-sm"><div className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-2 shrink-0" />{item}</li>
                  ))}
                </ul>
              </section>
            </div>

            {/* Non-Negotiables & Attributes */}
            <div className="space-y-8">
              <section>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-4">
                  <ShieldAlert className="w-5 h-5 text-red-600" /> Non-Negotiables (Hard Gates)
                </h3>
                <div className="bg-red-50 dark:bg-red-900/10 border border-red-100 dark:border-red-900/30 rounded-2xl p-5">
                  <ul className="space-y-3">
                    {jd.nonNegotiables.map((item, i) => (
                      <li key={i} className="flex items-start gap-3 text-red-800 dark:text-red-300 text-sm font-medium"><div className="w-1.5 h-1.5 rounded-full bg-red-500 mt-2 shrink-0" />{item}</li>
                    ))}
                  </ul>
                </div>
              </section>

              <section>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-4">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600" /> Good-to-Have Attributes
                </h3>
                <div className="flex flex-wrap gap-2">
                  {jd.goodToHave.map((item, i) => (
                    <span key={i} className="bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800/50 px-3 py-1.5 rounded-lg text-sm font-medium">
                      {item}
                    </span>
                  ))}
                </div>
              </section>
            </div>
          </div>

          <hr className="border-slate-200 dark:border-slate-800" />

          {/* Key Responsibilities */}
          <section>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-4">
              <ListChecks className="w-5 h-5 text-indigo-600" /> Key Responsibilities
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
              {jd.keyResponsibilities.map((item, i) => (
                <div key={i} className="flex items-start gap-3 p-3 hover:bg-slate-50 dark:hover:bg-slate-800/50 rounded-xl transition-colors">
                  <span className="text-indigo-600 font-bold bg-indigo-100 dark:bg-indigo-900/30 w-6 h-6 flex items-center justify-center rounded-md text-xs shrink-0">{i + 1}</span>
                  <span className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">{item}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Capability Stack */}
          <section>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-4">
              <Layers className="w-5 h-5 text-cyan-600" /> Capability Stack
            </h3>
            <div className="flex flex-wrap gap-3">
              {jd.capabilityStack.map((item, i) => (
                <div key={i} className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 px-4 py-2 rounded-xl text-sm font-semibold shadow-sm border border-slate-200 dark:border-slate-700">
                  {item}
                </div>
              ))}
            </div>
          </section>

          <hr className="border-slate-200 dark:border-slate-800" />

          {/* 12-Month Outcomes */}
          <section>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-6">
              <CalendarCheck className="w-5 h-5 text-fuchsia-600" /> 12-Month Outcomes
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {jd.outcomes12Month.map((outcome, i) => (
                <div key={i} className="bg-fuchsia-50/50 dark:bg-fuchsia-900/10 border border-fuchsia-100 dark:border-fuchsia-900/30 p-5 rounded-2xl relative overflow-hidden group">
                  <div className="absolute top-0 left-0 w-1 h-full bg-fuchsia-500"></div>
                  <h4 className="font-extrabold text-fuchsia-800 dark:text-fuchsia-300 text-sm mb-2">{outcome.timeframe}</h4>
                  <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">{outcome.outcome}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Interface Map & Psychometrics */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            <section>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-4">
                <Users className="w-5 h-5 text-pink-600" /> Interface Map
              </h3>
              <div className="bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-700 rounded-2xl overflow-hidden shadow-sm">
                <div className="flex border-b border-slate-100 dark:border-slate-800 p-4">
                  <div className="w-1/3 text-xs font-bold text-slate-400 uppercase tracking-wider">Reports to</div>
                  <div className="w-2/3 text-sm font-medium text-slate-800 dark:text-slate-200">{jd.interfaceMap.reportsTo}</div>
                </div>
                <div className="flex border-b border-slate-100 dark:border-slate-800 p-4 bg-slate-50/50 dark:bg-slate-800/20">
                  <div className="w-1/3 text-xs font-bold text-slate-400 uppercase tracking-wider">Manages</div>
                  <div className="w-2/3 text-sm font-medium text-slate-800 dark:text-slate-200">{jd.interfaceMap.manages}</div>
                </div>
                <div className="flex border-b border-slate-100 dark:border-slate-800 p-4">
                  <div className="w-1/3 text-xs font-bold text-slate-400 uppercase tracking-wider">Collaborates</div>
                  <div className="w-2/3 text-sm font-medium text-slate-800 dark:text-slate-200">{jd.interfaceMap.collaboratesWith}</div>
                </div>
                <div className="flex p-4 bg-slate-50/50 dark:bg-slate-800/20">
                  <div className="w-1/3 text-xs font-bold text-slate-400 uppercase tracking-wider">External</div>
                  <div className="w-2/3 text-sm font-medium text-slate-800 dark:text-slate-200">{jd.interfaceMap.externalInterfaces}</div>
                </div>
              </div>
            </section>

            <section>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-4">
                <BrainCircuit className="w-5 h-5 text-orange-500" /> Psychometric Pattern Clusters
              </h3>
              <div className="space-y-4">
                {jd.psychometricClusters.map((cluster, i) => (
                  <div key={i} className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-orange-50 dark:bg-orange-900/20 text-orange-600 dark:text-orange-400 rounded-xl flex flex-col items-center justify-center border border-orange-200 dark:border-orange-800/50 shrink-0">
                      <span className="text-sm font-bold leading-none">{cluster.score}</span>
                      <span className="text-[10px] leading-none mt-1 opacity-70">/10</span>
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 dark:text-white text-sm">{cluster.trait}</h4>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{cluster.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Onboarding Scorecard */}
          <section>
             <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-4">
              <CheckCircle2 className="w-5 h-5 text-teal-600" /> 90-Day Onboarding + 12-Month Scorecard
            </h3>
            <div className="bg-slate-50 dark:bg-slate-800/30 rounded-2xl p-6 border border-slate-200 dark:border-slate-700">
               <div className="space-y-6">
                 <div>
                   <h4 className="font-bold text-teal-700 dark:text-teal-400 mb-2">30 Days</h4>
                   <ul className="space-y-2">
                     {jd.onboardingScorecard.days30.map((item, i) => (
                       <li key={i} className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-300"><span className="text-teal-500">→</span> {item}</li>
                     ))}
                   </ul>
                 </div>
                 <div>
                   <h4 className="font-bold text-teal-700 dark:text-teal-400 mb-2">90 Days</h4>
                   <ul className="space-y-2">
                     {jd.onboardingScorecard.days90.map((item, i) => (
                       <li key={i} className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-300"><span className="text-teal-500">→</span> {item}</li>
                     ))}
                   </ul>
                 </div>
                 <div>
                   <h4 className="font-bold text-teal-700 dark:text-teal-400 mb-2">12 Months</h4>
                   <ul className="space-y-2">
                     {jd.onboardingScorecard.months12.map((item, i) => (
                       <li key={i} className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-300"><span className="text-teal-500">→</span> {item}</li>
                     ))}
                   </ul>
                 </div>
               </div>
            </div>
          </section>

        </div>
      </div>
    );
  }

  // ----------------------------------------------------------------
  // VIEW: The Empty State (Default)
  // ----------------------------------------------------------------
  return (
    <div className="bg-white dark:bg-[#111827] p-16 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800 flex flex-col items-center justify-center animate-fade-in min-h-[600px]">
      <FileText className="w-16 h-16 text-slate-300 dark:text-slate-600 mb-6" strokeWidth={1.5} />
      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">No Job Description Yet</h2>
      <p className="text-slate-500 dark:text-slate-400 mb-12">Choose how you'd like to add one.</p>

      <div className="flex flex-col sm:flex-row gap-6">
        <button 
          onClick={() => setView('paste')}
          className="w-64 p-8 bg-white dark:bg-[#111827] border border-purple-200 dark:border-purple-500/50 rounded-3xl hover:border-purple-500 dark:hover:border-purple-400 hover:shadow-xl transition-all group flex flex-col items-center text-center cursor-pointer"
        >
          <div className="w-16 h-16 bg-purple-600 rounded-2xl flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform shadow-lg shadow-purple-500/30">
            <PenLine className="w-8 h-8" />
          </div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Paste Rough Notes</h3>
          <p className="text-sm text-slate-500 dark:text-slate-400">AI will structure it for you</p>
        </button>

        <button className="w-64 p-8 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-700 rounded-3xl hover:border-slate-400 dark:hover:border-slate-500 hover:shadow-xl transition-all group flex flex-col items-center text-center cursor-pointer">
          <div className="w-16 h-16 bg-slate-100 dark:bg-slate-800 rounded-2xl flex items-center justify-center text-slate-600 dark:text-slate-400 mb-6 group-hover:scale-110 transition-transform">
            <Upload className="w-8 h-8" />
          </div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Upload JD</h3>
          <p className="text-sm text-slate-500 dark:text-slate-400">Upload a PDF or Word Doc</p>
        </button>
      </div>
    </div>
  );
}