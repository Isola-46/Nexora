import { Twitter, DiscIcon as Discord, Send, Youtube, Globe } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#030305] pt-20 pb-8 border-t border-white/5 relative z-10">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-10 mb-16">
          <div className="col-span-2 md:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <svg width="24" height="24" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M16 2L2 26H12L16 18L20 26H30L16 2Z" fill="url(#paint0_linear_footer)"/>
                <path d="M16 18L12 26H20L16 18Z" fill="#8B5CF6"/>
                <defs>
                  <linearGradient id="paint0_linear_footer" x1="16" y1="2" x2="16" y2="26" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#4E95FF"/>
                    <stop offset="1" stopColor="#8B5CF6"/>
                  </linearGradient>
                </defs>
              </svg>
              <span className="text-white text-xl font-bold tracking-tight">Nexora</span>
            </div>
            <p className="text-gray-400 text-sm mb-6 max-w-xs leading-relaxed">
              The all-in-one platform for trading, investing, and building wealth with crypto.
            </p>
            <div className="flex gap-4 text-gray-400">
              <a href="#" className="hover:text-white transition-colors"><Twitter size={20} /></a>
              <a href="#" className="hover:text-white transition-colors"><Discord size={20} /></a>
              <a href="#" className="hover:text-white transition-colors"><Send size={20} /></a>
              <a href="#" className="hover:text-white transition-colors"><Youtube size={20} /></a>
            </div>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-6">Products</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">Trade</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">Markets</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">Earn</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">API</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-6">Company</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">About Us</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">Careers</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">Press</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">Contact</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-6">Resources</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">Help Center</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">Guides</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">Blog</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">Status</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-6">Legal</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">Terms of Service</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">Risk Disclosure</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">AML Policy</a></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">© 2024 Nexora. All rights reserved.</p>
          <button className="flex items-center gap-2 text-gray-400 hover:text-white text-sm transition-colors">
            <Globe size={16} /> English
          </button>
        </div>
      </div>
    </footer>
  );
}
