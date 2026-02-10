import React from 'react';
import { ArrowLeft, ArrowRight, Pointer } from 'lucide-react';

interface ContactProps {
  onOpenAudit: () => void;
}

const Contact: React.FC<ContactProps> = ({ onOpenAudit }) => {
  return (
    <section id="contact" className="pb-24 pt-0 bg-[#1a0b3c]">
      {/* Free Audit Banner */}
      <div className="bg-[#3b1c7a] py-16 mb-24 relative overflow-hidden border-t border-b border-white/10 shadow-2xl">
          <div className="absolute inset-0 bg-gradient-to-r from-[#3b1c7a] via-[#4c1d95] to-[#3b1c7a]"></div>
          <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Get a free Growth Readiness Audit</h2>
              <p className="text-lg text-gray-300 mb-8">Get a free Growth Readiness Audit and see exactly what's holding your business back.</p>
              <button 
                onClick={onOpenAudit}
                className="px-10 py-4 bg-accent-yellow text-black font-bold rounded-lg hover:bg-yellow-300 transition-transform hover:scale-105 shadow-[0_0_20px_rgba(252,211,77,0.4)] flex items-center gap-2 mx-auto"
              >
                 <Pointer size={18} /> Get My Free Audit
              </button>
          </div>
      </div>

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          
          {/* Form Side - Solid Vivid Purple */}
          <div className="lg:col-span-3 bg-[#5b21b6] rounded-[30px] p-8 md:p-12 shadow-2xl relative overflow-hidden">
             {/* Subtle gradient overlay for depth */}
             <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>

             <h2 className="text-3xl md:text-5xl font-bold mb-8 leading-tight text-white relative z-10">
               Let's build something <br/> great together.
             </h2>

             <form className="space-y-6 relative z-10">
               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 <div className="group">
                    <label className="block text-xs font-bold text-gray-300 mb-2 ml-1">First name</label>
                    <input type="text" className="w-full bg-white/10 border-b border-white/20 pb-3 px-3 pt-3 rounded-t-lg focus:border-accent-yellow focus:bg-white/20 outline-none transition-all text-white placeholder-white/30" />
                 </div>
                 <div className="group">
                    <label className="block text-xs font-bold text-gray-300 mb-2 ml-1">Last name</label>
                    <input type="text" className="w-full bg-white/10 border-b border-white/20 pb-3 px-3 pt-3 rounded-t-lg focus:border-accent-yellow focus:bg-white/20 outline-none transition-all text-white" />
                 </div>
               </div>

               <div className="group">
                  <label className="block text-xs font-bold text-gray-300 mb-2 ml-1">Company name <span className="text-gray-400 font-normal">(optional)</span></label>
                  <input type="text" className="w-full bg-white/10 border-b border-white/20 pb-3 px-3 pt-3 rounded-t-lg focus:border-accent-yellow focus:bg-white/20 outline-none transition-all text-white" />
               </div>

               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 <div className="group">
                    <label className="block text-xs font-bold text-gray-300 mb-2 ml-1">Work email</label>
                    <input type="email" className="w-full bg-white/10 border-b border-white/20 pb-3 px-3 pt-3 rounded-t-lg focus:border-accent-yellow focus:bg-white/20 outline-none transition-all text-white" />
                 </div>
                 <div className="group">
                    <label className="block text-xs font-bold text-gray-300 mb-2 ml-1">Phone number</label>
                    <input type="tel" className="w-full bg-white/10 border-b border-white/20 pb-3 px-3 pt-3 rounded-t-lg focus:border-accent-yellow focus:bg-white/20 outline-none transition-all text-white" />
                 </div>
               </div>

               <div className="group">
                  <label className="block text-xs font-bold text-gray-300 mb-2 ml-1">Tell us about your project <span className="text-gray-400 font-normal">(optional)</span></label>
                  <textarea rows={3} className="w-full bg-white/10 border-b border-white/20 pb-3 px-3 pt-3 rounded-t-lg focus:border-accent-yellow focus:bg-white/20 outline-none transition-all text-white resize-none"></textarea>
               </div>

               <div className="flex flex-col md:flex-row items-center justify-between gap-6 pt-6">
                  <button className="w-full md:w-auto px-10 py-3 bg-white text-black font-bold rounded-lg hover:bg-gray-200 transition-colors shadow-lg">
                    Send request
                  </button>
                  <p className="text-[10px] text-gray-300 max-w-xs text-center md:text-right leading-tight opacity-70">
                    By sending this form, I confirm that I have read and accepted the <a href="#" className="underline hover:text-white">Privacy Policy</a>.
                  </p>
               </div>
             </form>
          </div>

          {/* Testimonial Side - White */}
          <div className="lg:col-span-2 bg-white text-black rounded-[30px] p-8 md:p-10 flex flex-col justify-between relative overflow-hidden h-full min-h-[400px] shadow-2xl">
             
             <div className="relative z-10">
                <p className="text-lg font-medium leading-relaxed mb-8">
                  Titan Leap provided us with the talented engineers necessary to achieve our ambitious objectives. Their account manager was proactive in addressing any concerns, ensuring our expectations were consistently met.
                </p>
             </div>

             <div className="relative z-10 mt-auto">
                <div className="flex items-center gap-4 mb-6">
                   <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80" alt="Sir Manny" className="w-12 h-12 rounded-full object-cover border-2 border-gray-200" />
                   <div>
                      <div className="font-bold text-sm">Sir Manny</div>
                      <div className="text-xs text-gray-500">CEO, Futurelabs</div>
                      <div className="text-[10px] font-bold text-orange-500 mt-1 uppercase tracking-wide">FUTURELABS</div>
                   </div>
                </div>
                
                <div className="flex gap-3 justify-end">
                   <button className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-100 transition-colors"><ArrowLeft size={16} /></button>
                   <button className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-100 transition-colors"><ArrowRight size={16} /></button>
                </div>
             </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;