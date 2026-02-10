import React from 'react';
import { Play, Image as ImageIcon, Volume2, Plus } from 'lucide-react';

const steps = [
  {
    title: 'Concept',
    description: 'We dive deep into your brand’s goals, audience, and market to generate bold, strategic ideas that spark attention and align with your vision.',
  },
  {
    title: 'Create',
    description: 'Our team of expert designers, editors, and strategists brings those ideas to life with high-quality visuals, videos, and messaging that engage and inspire.',
  },
  {
    title: 'Connect',
    description: 'We deploy your content across the right channels — ads, socials, email, and more — to reach the right audience at the right time.',
  },
  {
    title: 'Convert',
    description: 'We track performance, optimize continuously, and use real-time data to scale what works—so you see more signups, sales, and success.',
  },
];

const ProcessIcon = () => (
  <div className="relative w-20 h-20 mx-auto mb-6 group-hover:scale-110 transition-transform duration-500">
    {/* Connecting lines */}
    <svg className="absolute inset-0 w-full h-full text-white/10 group-hover:text-accent-yellow/30 transition-colors duration-500" viewBox="0 0 80 80">
      <path d="M40 15 L 20 60" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M40 15 L 60 60" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M20 60 L 60 60" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
    
    {/* Top Icon - Video */}
    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-8 bg-white/5 rounded-lg flex items-center justify-center border border-white/10 backdrop-blur-md shadow-[0_0_15px_rgba(124,58,237,0.2)] group-hover:bg-accent-yellow/20 group-hover:border-accent-yellow/50 transition-all duration-300 z-10">
        <Play size={10} className="fill-white text-white group-hover:text-accent-yellow group-hover:fill-accent-yellow transition-colors" />
    </div>
    
    {/* Bottom Left - Image */}
    <div className="absolute bottom-1 left-3 w-8 h-8 bg-white/5 rounded-lg flex items-center justify-center border border-white/10 backdrop-blur-md shadow-[0_0_15px_rgba(124,58,237,0.2)] group-hover:bg-accent-yellow/20 group-hover:border-accent-yellow/50 transition-all duration-300 z-10">
        <ImageIcon size={12} className="text-white group-hover:text-accent-yellow transition-colors" />
    </div>

    {/* Bottom Right - Audio */}
    <div className="absolute bottom-1 right-3 w-8 h-8 bg-white/5 rounded-lg flex items-center justify-center border border-white/10 backdrop-blur-md shadow-[0_0_15px_rgba(124,58,237,0.2)] group-hover:bg-accent-yellow/20 group-hover:border-accent-yellow/50 transition-all duration-300 z-10">
        <Volume2 size={12} className="text-white group-hover:text-accent-yellow transition-colors" />
    </div>
  </div>
);

const Process: React.FC = () => {
  return (
    <section className="py-24 bg-gradient-to-b from-[#1a0b3c] to-[#2e1065] relative overflow-hidden">
       {/* Background glow specific to this section */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-indigo-600/10 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="mb-16">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-6 h-0.5 bg-accent-yellow"></div>
            <span className="text-accent-yellow font-bold tracking-wider uppercase text-sm">Our Process</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-white">Our Signature Process</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {steps.map((step, index) => (
            <div 
                key={index} 
                className="group relative p-8 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm hover:bg-white/10 transition-all duration-500 overflow-hidden"
            >
              {/* Hover Gradient Border Effect */}
              <div className="absolute inset-0 rounded-2xl border border-transparent group-hover:border-accent-yellow/30 transition-colors duration-500 pointer-events-none"></div>
              <div className="absolute -inset-1 bg-gradient-to-r from-accent-yellow/0 via-accent-yellow/10 to-accent-yellow/0 opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500"></div>

              <div className="relative z-10 flex flex-col items-center text-center h-full">
                <ProcessIcon />
                
                <h3 className="text-xl font-bold mb-4 text-white group-hover:text-accent-yellow transition-colors">{step.title}</h3>
                <p className="text-sm text-gray-300 leading-relaxed group-hover:text-white transition-colors">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="border-t border-white/10 pt-6">
           <div className="flex items-center justify-between cursor-pointer group text-gray-400 hover:text-white transition-colors py-2">
              <span className="text-xl font-medium">Social Media Manager</span>
              <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-accent-yellow group-hover:text-black group-hover:border-transparent transition-all">
                <Plus size={20} />
              </div>
           </div>
        </div>
      </div>
    </section>
  );
};

export default Process;