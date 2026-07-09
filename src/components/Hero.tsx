import { motion } from 'motion/react';
import { Zap, ArrowUpRight, ShieldCheck, Headphones, Globe } from 'lucide-react';

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  const avatars = [
    "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=64&h=64",
    "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=64&h=64",
    "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=64&h=64",
    "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=64&h=64",
    "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=64&h=64"
  ];

  return (
    <div className="relative min-h-screen flex items-center pt-24 pb-12 overflow-hidden">
      {/* Background Video & Overlays */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute top-0 right-0 w-full h-full object-cover object-center mix-blend-screen"
          src="https://res.cloudinary.com/diyyslvmm/video/upload/v1783495746/ezgif-2704d07a4bd16d16_jqseke.webm"
        />
      </div>

      <div className="container mx-auto px-6 relative z-10 grid lg:grid-cols-2 gap-12 items-center">
        {/* Left Column Content */}
        <motion.div 
          className="max-w-2xl"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-blue-500/20 bg-blue-500/10 text-sm text-gray-200 backdrop-blur-sm mb-8">
            <Zap size={16} className="text-[#4E95FF]" />
            Trade. Invest. Grow.
          </motion.div>

          <motion.h1 variants={itemVariants} className="text-5xl md:text-6xl lg:text-[5rem] font-bold leading-[1.1] tracking-tight">
            Trade Crypto.<br />
            Own the <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#4E95FF] to-[#8B5CF6]">Future.</span>
          </motion.h1>

          <motion.p variants={itemVariants} className="mt-6 text-gray-400 text-lg md:text-xl max-w-lg leading-relaxed">
            Buy, sell, and grow your digital assets with speed, security, and confidence.
          </motion.p>

          <motion.div variants={itemVariants} className="mt-10 flex flex-col sm:flex-row items-center gap-4">
            <button className="w-full sm:w-auto bg-gradient-to-r from-[#4E95FF] to-[#8B5CF6] hover:from-[#3B82F6] hover:to-[#7C3AED] text-white px-8 py-4 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all shadow-[0_0_30px_rgba(78,149,255,0.25)] hover:shadow-[0_0_40px_rgba(78,149,255,0.4)]">
              Start Trading <ArrowUpRight size={20} />
            </button>
            <button className="w-full sm:w-auto bg-white/5 hover:bg-white/10 border border-white/10 text-white px-8 py-4 rounded-xl font-semibold transition-all backdrop-blur-sm">
              Explore Markets
            </button>
          </motion.div>

          <motion.div variants={itemVariants} className="mt-12 flex flex-wrap items-center gap-6 md:gap-8">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 text-[#4E95FF]">
                <ShieldCheck size={20} />
              </div>
              <span className="text-sm font-medium text-gray-300 leading-tight">Bank-level<br/>Security</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 text-[#4E95FF]">
                <Zap size={20} />
              </div>
              <span className="text-sm font-medium text-gray-300 leading-tight">Fast<br/>Transactions</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 text-[#4E95FF]">
                <Headphones size={20} />
              </div>
              <span className="text-sm font-medium text-gray-300 leading-tight">24/7<br/>Support</span>
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="mt-16 flex flex-col gap-4">
            <p className="text-sm text-[#8B9BB4] font-medium">Trusted by 100K+ traders worldwide</p>
            <div className="flex items-center gap-4">
              <div className="flex items-center">
                {avatars.map((url, i) => (
                  <img 
                    key={i} 
                    src={url} 
                    alt="Trader avatar"
                    className="w-10 h-10 rounded-full border-2 border-[#050507] object-cover -ml-3 first:ml-0 relative" 
                    style={{ zIndex: 10 - i }} 
                  />
                ))}
                <div className="w-10 h-10 rounded-full border-2 border-[#050507] bg-[#8B5CF6] text-white flex items-center justify-center text-lg font-bold -ml-3 relative z-20 shadow-lg">
                  +
                </div>
              </div>
              <span className="text-white font-semibold text-lg tracking-wide">100K+</span>
            </div>
          </motion.div>
        </motion.div>

        {/* Right Column Glass Card */}
        <div className="hidden lg:flex flex-col justify-center items-end h-full relative">
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.8, ease: "easeOut" }}
            className="flex flex-col gap-6 bg-[#0A0F1F]/60 backdrop-blur-xl border border-blue-500/20 p-6 rounded-2xl w-[280px] shadow-[0_20px_40px_-15px_rgba(0,0,0,0.5)] xl:mr-10"
          >
            <div className="flex gap-4 items-start">
              <div className="mt-1 w-10 h-10 shrink-0 rounded-xl border border-blue-500/20 bg-blue-500/10 flex items-center justify-center text-[#4E95FF]">
                 <ShieldCheck size={20} />
              </div>
              <div>
                 <h4 className="text-white font-semibold text-sm">Secure</h4>
                 <p className="text-gray-400 text-xs mt-1 leading-relaxed">100% asset<br/>protection</p>
              </div>
            </div>
            
            <div className="w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
            
            <div className="flex gap-4 items-start">
              <div className="mt-1 w-10 h-10 shrink-0 rounded-xl border border-blue-500/20 bg-blue-500/10 flex items-center justify-center text-[#4E95FF]">
                 <Globe size={20} />
              </div>
              <div>
                 <h4 className="text-white font-semibold text-sm">Global</h4>
                 <p className="text-gray-400 text-xs mt-1 leading-relaxed">150+ countries<br/>supported</p>
              </div>
            </div>
            
            <div className="w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
            
            <div className="flex gap-4 items-start">
              <div className="mt-1 w-10 h-10 shrink-0 rounded-xl border border-blue-500/20 bg-blue-500/10 flex items-center justify-center text-[#4E95FF]">
                 <Zap size={20} />
              </div>
              <div>
                 <h4 className="text-white font-semibold text-sm">Lightning Fast</h4>
                 <p className="text-gray-400 text-xs mt-1 leading-relaxed">Instant deposits<br/>& withdrawals</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
