import React from 'react';
import { toast } from 'react-toastify';

export default function Pricing() {
  const pricingPlans = [
    {
      name: 'Starter',
      price: 9,
      description: 'Perfect for getting started',
      features: ['Access to starter tools', '100+ templates', 'Basic resources', 'Community support'],
      featured: false
    },
    {
      name: 'Pro',
      price: 19,
      description: 'For creators ready to do more',
      features: ['Access to all premium tools', 'Unlimited templates', 'Monthly updates', 'Export to PDF', 'Priority support'],
      featured: true,
      ribbon: 'BEST SELLER'
    },
    {
      name: 'Business',
      price: 29,
      description: 'For teams and businesses',
      features: ['Everything in Pro', 'Team collaboration', 'Analytics dashboard', 'Scheduler included', 'API access'],
      featured: false
    }
  ];

  const handleChoosePlan = (planName) => {
    toast.success(`${planName} plan selected — connect your checkout to complete signup.`);
  };

  return (
    <section id="pricing" className="py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <div className="text-xs font-black uppercase tracking-widest text-indigo-600 mb-4">
            Plans for every creator
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-6 tracking-tight">
            Simple, Transparent Pricing
          </h2>
          <p className="text-gray-600 text-lg leading-relaxed">
            Choose the plan that works for you. No confusing extras.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {pricingPlans.map((plan, idx) => (
            <article
              key={idx}
              className={`rounded-2xl p-8 relative transition-all duration-200 ${
                plan.featured
                  ? 'bg-gradient-to-br from-indigo-600 to-purple-600 text-white shadow-2xl scale-105'
                  : 'bg-white border border-gray-200 hover:shadow-lg hover:-translate-y-1'
              }`}
            >
              {plan.ribbon && (
                <div className="absolute top-6 right-6 bg-white text-indigo-600 px-3 py-1 rounded-full text-xs font-black">
                  {plan.ribbon}
                </div>
              )}
              <h3 className="text-2xl font-black mb-2">{plan.name}</h3>
              <p className={`text-sm font-semibold mb-6 ${plan.featured ? 'opacity-90' : 'text-gray-600'}`}>
                {plan.description}
              </p>
              <div className="mb-6">
                <div className="text-5xl font-black tracking-tight">${plan.price}</div>
                <div className="text-xs font-semibold opacity-70">/ month</div>
              </div>
              <ul className={`space-y-3 mb-8 pb-6 border-b ${plan.featured ? 'border-white/30' : 'border-gray-200'}`}>
                {plan.features.map((feature, i) => (
                  <li key={i} className="text-sm font-semibold flex items-start gap-3">
                    <span className="text-lg flex-shrink-0">✓</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <button
                onClick={() => handleChoosePlan(plan.name)}
                className={`w-full font-bold py-3 rounded-2xl transition-all duration-200 text-sm ${
                  plan.featured
                    ? 'bg-white text-indigo-600 hover:shadow-lg hover:scale-105'
                    : 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white hover:shadow-lg hover:-translate-y-0.5'
                }`}
              >
                Choose {plan.name}
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

