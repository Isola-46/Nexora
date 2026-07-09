import { motion } from 'motion/react';
import { Apple, Play } from 'lucide-react';

export default function AppCTA() {
  return (
    <section className="py-24 relative z-10 bg-[#050507]">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="bg-gradient-to-br from-[#0A0F1F] to-[#0D1633] rounded-3xl p-10 md:p-16 border border-blue-500/10 overflow-hidden relative"
        >
          {/* Abstract background waves */}
          <div className="absolute inset-0 opacity-30 pointer-events-none">
             <svg width="100%" height="100%" viewBox="0 0 1000 400" preserveAspectRatio="none">
               <path d="M0 200 Q 250 100 500 200 T 1000 200 L 1000 400 L 0 400 Z" fill="url(#grad1)" />
               <defs>
                 <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="0%">
                   <stop offset="0%" stopColor="#4E95FF" stopOpacity="0.2" />
                   <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.2" />
                 </linearGradient>
               </defs>
             </svg>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center relative z-10">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight mb-6">
                Trade on the go.<br/>Anywhere, anytime.
              </h2>
              <p className="text-gray-400 text-lg mb-10 max-w-md">
                Stay ahead of the market with the Nexora mobile app. Monitor, trade, and manage your portfolio from anywhere.
              </p>
              
              <div className="flex flex-wrap gap-4">
                <button className="flex items-center gap-3 bg-black hover:bg-gray-900 text-white px-6 py-3 rounded-xl border border-gray-800 transition-colors">
                  <Apple size={24} />
                  <div className="text-left">
                    <div className="text-[10px] text-gray-400 leading-none">Download on the</div>
                    <div className="text-sm font-semibold leading-tight">App Store</div>
                  </div>
                </button>
                <button className="flex items-center gap-3 bg-black hover:bg-gray-900 text-white px-6 py-3 rounded-xl border border-gray-800 transition-colors">
                  <Play size={24} className="fill-current" />
                  <div className="text-left">
                    <div className="text-[10px] text-gray-400 leading-none">GET IT ON</div>
                    <div className="text-sm font-semibold leading-tight">Google Play</div>
                  </div>
                </button>
              </div>
            </div>

            <div className="relative h-[400px] hidden md:block">
               {/* Decorative App Mockup Abstract Representation */}
               <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[280px] h-[550px] bg-[#050507] rounded-[40px] border-[8px] border-gray-900 shadow-2xl overflow-hidden rotate-[-15deg] translate-x-[-20px]">
                 <div className="w-full h-12 bg-gray-900/50 flex justify-center pt-2">
                   <div className="w-20 h-5 bg-black rounded-full" />
                 </div>
                 <div className="p-4">
                   <div className="w-32 h-4 bg-gray-800 rounded mb-6" />
                   <div className="text-3xl font-bold text-white mb-2">$24,530.68</div>
                   <div className="w-24 h-4 bg-green-500/20 rounded mb-8" />
                   <div className="w-full h-32 bg-gradient-to-t from-blue-500/20 to-transparent rounded-lg mb-6" />
                   <div className="space-y-3">
                     {[1,2,3,4].map(i => (
                       <div key={i} className="flex justify-between items-center bg-white/5 p-3 rounded-lg">
                         <div className="w-24 h-4 bg-gray-800 rounded" />
                         <div className="w-16 h-4 bg-gray-700 rounded" />
                       </div>
                     ))}
                   </div>
                 </div>
               </div>
               
               <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[260px] h-[500px] bg-[#0A0F1F] rounded-[30px] border border-blue-500/30 shadow-[0_0_50px_rgba(78,149,255,0.2)] overflow-hidden rotate-[5deg] translate-x-[40px] translate-y-[20px] backdrop-blur-xl">
                 <div className="p-5">
                   <div className="w-16 h-4 bg-gray-700 rounded mb-8" />
                   <div className="w-20 h-3 bg-gray-500 rounded mb-2" />
                   <div className="text-4xl font-bold text-white mb-8">1,000</div>
                   <div className="w-24 h-3 bg-gray-500 rounded mb-2" />
                   <div className="text-2xl font-semibold text-white mb-8">0.01456</div>
                   
                   <div className="grid grid-cols-3 gap-2 mb-6">
                     {[1,2,3,4,5,6,7,8,9,'.','0','<'].map((k, i) => (
                       <div key={i} className="aspect-square bg-white/5 rounded-full flex items-center justify-center text-lg font-medium text-gray-300">
                         {k}
                       </div>
                     ))}
                   </div>
                   
                   <div className="w-full h-12 bg-blue-600 rounded-xl mt-4" />
                 </div>
               </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
