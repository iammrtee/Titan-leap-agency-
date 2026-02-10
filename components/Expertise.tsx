import React from 'react';
import { Video, Share2, MousePointerClick, Bot, Plus } from 'lucide-react';

const cardServices = [
  {
    icon: Video,
    title: 'Content Creation',
    description: 'Engaging content that converts. We create content that resonates with your audience.',
    active: true,
  },
  {
    icon: Share2,
    title: 'Social Media management',
    description: 'We design high-converting funnels that turn attention into revenue.',
    active: false,
  },
  {
    icon: MousePointerClick,
    title: 'Ads & Search Engine',
    description: 'We run ads only after strategy and funnels are locked in.',
    active: false,
  },
  {
    icon: Bot,
    title: 'AI Automation',
    description: 'We run ads only after strategy and funnels are locked in.',
    active: false,
  },
];

const listServices = [
  'Design',
  'Video Edits',
  'Motion Graphics and Explainer Videos',
  '3D Product Design and Animation'
];

const Expertise: React.FC = () => {
  return (
    <section id="services" className="py-24 relative bg-[#1a0b3c]">
       {/* Glow effect */}
       <div className="absolute right-0 top-1/4 w-[500px] h-[500px] bg-purple-900/30 rounded-full blur-[120px] -z-0 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="mb-12">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-6 h-0.5 bg-accent-yellow"></div>
            <span className="text-accent-yellow font-bold tracking-wider uppercase text-sm">Our Expertise</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold">Comprehensive marketing solutions for growth</h2>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {cardServices.map((service, index) => (
            <div 
              key={index} 
              className={`group relative rounded-2xl transition-all duration-300 flex flex-col justify-between h-full min-h-[280px] backdrop-blur-md animated-border ${
                service.active 
                  ? 'active active-card bg-gradient-to-b from-white/10 to-transparent' 
                  : 'bg-white/5 hover:bg-white/10'
              }`}
            >
              {/* Default Border (visible when not animating/hovering) */}
              <div className={`absolute inset-0 rounded-2xl border pointer-events-none transition-colors duration-300 ${service.active ? 'border-transparent' : 'border-white/10 group-hover:border-transparent'}`}></div>

              <div className="p-6 relative z-10">
                {/* 3D Icon Container */}
                <div className="w-14 h-14 rounded-xl flex items-center justify-center mb-6 icon-3d-box">
                  <div className="icon-3d-content text-white group-hover:text-accent-yellow transition-colors duration-300">
                      <service.icon size={28} strokeWidth={1.5} />
                  </div>
                </div>

                <h3 className="text-xl font-bold mb-3 group-hover:text-white transition-colors">{service.title}</h3>
                <p className="text-gray-400 text-xs leading-relaxed mb-6 group-hover:text-gray-300 transition-colors">
                  {service.description}
                </p>
              </div>
              
              <div className="px-6 pb-6 relative z-10">
                 {/* Button appears/glows on hover or active */}
                 <button className={`w-full py-2.5 rounded-lg font-bold text-sm transition-all duration-300 ${
                     service.active 
                     ? 'bg-accent-yellow text-black hover:bg-yellow-300 opacity-100' 
                     : 'bg-white/10 text-white opacity-0 group-hover:opacity-100 group-hover:bg-accent-yellow group-hover:text-black translate-y-2 group-hover:translate-y-0'
                 }`}>
                  Let's Talk
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Accordion List */}
        <div className="border-t border-white/10">
          {listServices.map((item, index) => (
            <div 
              key={index} 
              className="py-6 flex items-center justify-between cursor-pointer group border-b border-white/10 hover:bg-white/5 px-4 transition-colors"
            >
              <span className="text-lg text-gray-200 group-hover:text-white font-medium">{item}</span>
              <Plus className="text-gray-500 group-hover:text-accent-yellow transition-colors" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Expertise;