import React, { useState } from 'react';
import { Check, Circle } from 'lucide-react';

const plans = [
  {
    name: 'Growth Foundation',
    price: 2999,
    description: 'For businesses that need visibility, leads, and clarity.',
    features: [
      'Market & competitor analysis',
      'Offer & messaging framework',
      '1 high-converting landing page',
      'Lead form or booking setup',
      'Email or WhatsApp automation',
      'Monthly performance report'
    ],
    highlight: false
  },
  {
    name: 'Scale System',
    price: 5999,
    description: 'For brands that want predictable leads and sales.',
    features: [
      'Everything in Growth Foundation Plus:',
      'Advanced funnel system (landing + booking/sales page)',
      'Email + WhatsApp automation sequences',
      'CRM integration to track leads',
      '3 creative ad variations',
      'Bi-weekly strategy calls'
    ],
    highlight: true
  },
  {
    name: 'Authority Domination',
    price: 9999,
    description: 'For brands that want to own attention in their market.',
    features: [
      'Everything in Scale system Plus:',
      'Thought-leadership positioning strategy',
      'Market dominance content plan',
      '60-80 short-form videos / month',
      'Long-form YouTube or podcast content',
      'Omnichannel distribution',
      'Weekly growth consultation'
    ],
    highlight: false
  }
];

const Pricing: React.FC = () => {
  const [isAnnual, setIsAnnual] = useState(true);

  return (
    <section id="pricing" className="py-24 bg-[#230f4e] relative overflow-hidden">
      {/* Mesh gradients */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-purple-900/20 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="mb-12">
           <div className="flex items-center gap-2 mb-2">
                <div className="w-6 h-0.5 bg-accent-yellow"></div>
                <span className="text-accent-yellow font-bold tracking-wider uppercase text-sm">Pricing or Offers</span>
           </div>
           <h2 className="text-3xl md:text-5xl font-bold">Best things are premium</h2>
        </div>

        {/* Toggle */}
        <div className="flex justify-center mb-16">
          <div className="glass p-1 rounded-full flex relative">
            <button 
              onClick={() => setIsAnnual(true)}
              className={`px-8 py-2 rounded-full text-sm font-bold transition-all ${isAnnual ? 'bg-white text-black shadow-lg' : 'text-gray-300 hover:text-white'}`}
            >
              Annual
            </button>
            <button 
              onClick={() => setIsAnnual(false)}
              className={`px-8 py-2 rounded-full text-sm font-bold transition-all ${!isAnnual ? 'bg-white text-black shadow-lg' : 'text-gray-300 hover:text-white'}`}
            >
              Monthly
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16 items-stretch">
          {plans.map((plan, index) => (
            <div 
              key={index}
              className={`relative rounded-3xl p-8 border backdrop-blur-md flex flex-col h-full transition-all duration-300 ${
                plan.highlight 
                  ? 'bg-[#3b1c7a] border-accent-yellow/50 shadow-[0_0_50px_rgba(124,58,237,0.3)] z-10 scale-105' 
                  : 'glass-panel bg-[#2e1065]/50 border-white/10 hover:border-white/20'
              }`}
            >
              {plan.highlight && (
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-accent-yellow text-black text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wide shadow-lg">
                      Most Popular
                  </div>
              )}

              <div className="flex justify-between items-start mb-4">
                <h3 className="font-bold text-xl">{plan.name}</h3>
                <div className={`w-5 h-5 rounded-full border flex items-center justify-center ${plan.highlight ? 'border-accent-yellow' : 'border-gray-500'}`}>
                    {plan.highlight && <div className="w-3 h-3 bg-accent-yellow rounded-full"></div>}
                </div>
              </div>

              <p className="text-xs text-gray-300 mb-6 h-8">{plan.description}</p>

              <div className="mb-8">
                <div className="flex items-baseline gap-1">
                    <span className="text-4xl md:text-5xl font-bold text-accent-yellow">${plan.price.toLocaleString()}</span>
                </div>
                <span className="text-gray-400 text-xs">Starting | USD/Month</span>
              </div>

              <button className={`w-full py-3 rounded-lg font-bold text-sm mb-8 transition-colors ${
                  plan.highlight 
                  ? 'bg-accent-yellow text-black hover:bg-yellow-300' 
                  : 'bg-white/10 text-white hover:bg-white/20 border border-white/10'
              }`}>
                  {plan.highlight ? 'Select Plan' : 'Select Plan'}
              </button>

              <div className="border-t border-white/10 pt-6 mt-auto">
                 <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">Features</p>
                 <ul className="space-y-4">
                    {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3 text-xs text-gray-300 leading-relaxed">
                        <div className="mt-0.5 min-w-[16px]">
                             <div className="w-4 h-4 rounded-full bg-accent-yellow flex items-center justify-center text-black">
                                <Check size={10} strokeWidth={4} />
                             </div>
                        </div>
                        <span>{feature}</span>
                    </li>
                    ))}
                </ul>
                <div className="mt-4 text-center">
                    <span className="text-[10px] text-gray-500 underline cursor-pointer hover:text-gray-300">Click to scroll down</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA Bar */}
        <div className="bg-[#1a0b3c] rounded-full p-2 pr-8 pl-8 flex flex-col md:flex-row items-center justify-between border border-white/10 shadow-2xl max-w-4xl mx-auto">
           <div className="flex items-center gap-12 text-center md:text-left py-4 md:py-2 w-full md:w-auto justify-center md:justify-start">
              <div>
                <div className="text-white font-bold">Premium</div>
              </div>
              <div>
                 <div className="text-2xl font-bold text-white">$ 25,900 <span className="text-sm text-gray-400 font-normal">/year</span></div>
              </div>
              <div>
                <div className="text-white font-bold">Billed Annually</div>
              </div>
           </div>

           <button className="w-full md:w-auto px-10 py-3 bg-accent-yellow text-black font-bold rounded-full hover:bg-yellow-300 transition-colors shadow-lg">
              Subscribe & Pay
           </button>
        </div>
      </div>
    </section>
  );
};

export default Pricing;