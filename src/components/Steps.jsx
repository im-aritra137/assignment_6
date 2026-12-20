import React from 'react';

export default function Steps() {
  const steps = [
    { number: '01', title: 'Choose Your Tools', description: 'Browse our catalog and select the tools that fit your needs.' },
    { number: '02', title: 'Get Instant Access', description: 'Choose your plan and get access to your selected resources.' },
    { number: '03', title: 'Create & Grow', description: 'Download and start using your premium tools immediately.' }
  ];

  return (
    <section id="how" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <div className="text-xs font-black uppercase tracking-widest text-indigo-600 mb-4">
            Easy as 1, 2, 3
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-6 tracking-tight">
            Get Started in 3 Steps
          </h2>
          <p className="text-gray-600 text-lg leading-relaxed">
            Start using premium digital tools in minutes, not hours.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {steps.map((step, idx) => (
            <article
              key={idx}
              className="bg-white border border-gray-200 rounded-2xl p-8 text-center hover:shadow-lg transition-all duration-200"
            >
              <div className="w-14 h-14 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center mx-auto mb-6 font-black text-lg">
                {step.number}
              </div>
              <h3 className="text-xl font-black text-gray-900 mb-3">{step.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{step.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}


