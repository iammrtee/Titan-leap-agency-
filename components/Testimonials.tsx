import React from 'react';

const Testimonials: React.FC = () => {
  return (
    <section className="py-32 bg-[#1a0b3c] relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(124,58,237,0.15)_0%,transparent_70%)] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
         <div className="flex items-center justify-center gap-2 mb-6">
            <div className="w-6 h-0.5 bg-accent-yellow"></div>
            <span className="text-accent-yellow font-bold tracking-wider uppercase text-sm">Testimonials</span>
         </div>
         <h2 className="text-3xl md:text-5xl font-bold mb-20 text-white">What our clients say</h2>

         <div className="relative max-w-5xl mx-auto">
            {/* Background Faded Text Effect - Top */}
            <div className="absolute -top-16 left-0 w-full flex justify-center opacity-[0.03] pointer-events-none select-none" aria-hidden="true">
               <p className="text-6xl md:text-8xl font-black text-center leading-tight tracking-tight">your team work, I'm happy <br/> I have you on the project</p>
            </div>

            {/* Main Quote */}
            <div className="relative z-10 backdrop-blur-sm">
                <h3 className="text-3xl md:text-6xl font-bold leading-tight mb-8 drop-shadow-2xl text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-400">
                "People are complimenting your team work, I’m happy I have you on the project"
                </h3>
            </div>
            
            <div className="text-accent-yellow text-xl font-bold tracking-wide mt-8">
               – Obinna Aso (Select Punters)
            </div>
            
            {/* Background Faded Text Effect - Bottom */}
             <div className="mt-20 opacity-[0.04] select-none pointer-events-none">
               <p className="text-5xl md:text-7xl font-black text-center leading-none tracking-tight">
                    Pulling this amount of <br/> work is so much easier <br/> with your team
               </p>
            </div>
         </div>
      </div>
    </section>
  );
};

export default Testimonials;