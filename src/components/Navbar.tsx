import { motion } from 'motion/react';
import { ChevronDown } from 'lucide-react';

export default function Navbar() {
  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 lg:px-12 py-6 bg-transparent"
    >
      <div className="flex items-center gap-3">
        {/* Logo */}
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M16 2L2 26H12L16 18L20 26H30L16 2Z" fill="url(#paint0_linear)"/>
          <path d="M16 18L12 26H20L16 18Z" fill="#8B5CF6"/>
          <defs>
            <linearGradient id="paint0_linear" x1="16" y1="2" x2="16" y2="26" gradientUnits="userSpaceOnUse">
              <stop stopColor="#4E95FF"/>
              <stop offset="1" stopColor="#8B5CF6"/>
            </linearGradient>
          </defs>
        </svg>
        <span className="text-white text-2xl font-bold tracking-tight">Nexora</span>
      </div>

      {/* Desktop Links */}
      <div className="hidden lg:flex items-center gap-8">
        <a href="#" className="text-gray-300 hover:text-white text-sm font-medium transition-colors">Trade</a>
        <a href="#" className="text-gray-300 hover:text-white text-sm font-medium transition-colors">Markets</a>
        <a href="#" className="text-gray-300 hover:text-white text-sm font-medium transition-colors">Features</a>
        <a href="#" className="text-gray-300 hover:text-white text-sm font-medium transition-colors">Earn</a>
        <a href="#" className="text-gray-300 hover:text-white text-sm font-medium flex items-center gap-1 transition-colors group">
          Resources <ChevronDown size={14} className="opacity-70 group-hover:opacity-100 transition-opacity" />
        </a>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-6">
        <a href="#" className="hidden lg:block text-gray-300 hover:text-white text-sm font-medium transition-colors">Log in</a>
        <button className="bg-gradient-to-r from-[#4E95FF] to-[#8B5CF6] hover:from-[#3B82F6] hover:to-[#7C3AED] text-white px-6 py-2.5 rounded-xl text-sm font-semibold transition-all shadow-[0_0_20px_rgba(139,92,246,0.3)] hover:shadow-[0_0_30px_rgba(139,92,246,0.5)]">
          Get Started
        </button>
      </div>
    </motion.nav>
  );
}
