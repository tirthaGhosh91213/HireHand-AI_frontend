import React from 'react';

export default function Testimonials() {
  const reviews = [
    {
      quote: "This platform drastically reduced our time-to-hire. The candidate quality is consistently impressive, and the interface is intuitive.",
      name: "Michael Roan",
      role: "CTO, TechFlow",
      img: "https://i.pravatar.cc/150?img=11"
    },
    {
      quote: "Finding specialized developers used to be a struggle. Now, we can connect with pre-vetted talent that perfectly fits our project needs.",
      name: "Emily Davis",
      role: "Product Manager, Innovate Labs",
      img: "https://i.pravatar.cc/150?img=5"
    },
    {
      quote: "The AI matching technology is a game-changer. It's like having a dedicated recruiter working for us 24/7. Highly recommended.",
      name: "David Kim",
      role: "Founder, StartUp Dynamics",
      img: "https://i.pravatar.cc/150?img=15"
    },
    {
      quote: "An essential tool for our HR team. It simplifies everything from sourcing to scheduling, making the entire process efficient and seamless.",
      name: "Lisa Torres",
      role: "Director of HR, Global Solutions",
      img: "https://i.pravatar.cc/150?img=44"
    }
  ];

  return (
    <section id="testimonials" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4">
            <span className="text-slate-900 dark:text-white">What Users </span>
            <span className="text-slate-400 dark:text-slate-500">Say.</span>
          </h2>
          <p className="text-lg text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">
            See how our platform has transformed hiring for companies of all sizes.
          </p>
        </div>

        {/* Masonry-style Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {/* Column 1 */}
          <div className="flex flex-col gap-6">
            {[reviews[0], reviews[2]].map((review, idx) => (
              <div key={idx} className="bg-white dark:bg-[#111827] p-8 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 hover:shadow-md transition-shadow">
                <p className="text-slate-600 dark:text-slate-300 mb-8 leading-relaxed">"{review.quote}"</p>
                <div className="flex items-center gap-4">
                  <img src={review.img} alt={review.name} className="w-12 h-12 rounded-full object-cover" />
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white">{review.name}</h4>
                    <p className="text-sm text-slate-500 dark:text-slate-400">{review.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          {/* Column 2 (Pushed down slightly on desktop for staggered look) */}
          <div className="flex flex-col gap-6 md:mt-12">
            {[reviews[1], reviews[3]].map((review, idx) => (
              <div key={idx} className="bg-white dark:bg-[#111827] p-8 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 hover:shadow-md transition-shadow">
                <p className="text-slate-600 dark:text-slate-300 mb-8 leading-relaxed">"{review.quote}"</p>
                <div className="flex items-center gap-4">
                  <img src={review.img} alt={review.name} className="w-12 h-12 rounded-full object-cover" />
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white">{review.name}</h4>
                    <p className="text-sm text-slate-500 dark:text-slate-400">{review.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}