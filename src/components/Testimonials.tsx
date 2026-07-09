import { motion } from 'motion/react';
import { Star } from 'lucide-react';

export default function Testimonials() {
  const testimonials = [
    {
      quote: "Nexora has completely transformed the way I trade crypto. Fast, secure, and incredibly intuitive.",
      author: "Sarah J.",
      role: "Active Trader",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=64&h=64"
    },
    {
      quote: "The best platform for both beginners and pros. Love the advanced tools and clean interface!",
      author: "Michael T.",
      role: "Crypto Investor",
      avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=64&h=64"
    },
    {
      quote: "Support is always there when I need it. Deposits and withdrawals are lightning fast.",
      author: "David L.",
      role: "Day Trader",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=64&h=64"
    }
  ];

  return (
    <section className="py-24 relative z-10 bg-[#050507]">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-white text-center mb-16">What our users say</h2>
        
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-[#0A0F1F]/50 backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:border-blue-500/30 transition-colors"
            >
              <div className="flex gap-1 mb-6">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} size={16} className="fill-[#F59E0B] text-[#F59E0B]" />
                ))}
              </div>
              <p className="text-gray-300 mb-8 leading-relaxed">
                "{t.quote}"
              </p>
              <div className="flex items-center gap-4">
                <img src={t.avatar} alt={t.author} className="w-12 h-12 rounded-full object-cover" />
                <div>
                  <h4 className="text-white font-semibold">{t.author}</h4>
                  <p className="text-sm text-gray-500">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="flex justify-center mt-8 gap-2">
          <div className="w-2 h-2 rounded-full bg-[#8B5CF6]" />
          <div className="w-2 h-2 rounded-full bg-white/20" />
          <div className="w-2 h-2 rounded-full bg-white/20" />
          <div className="w-2 h-2 rounded-full bg-white/20" />
        </div>
      </div>
    </section>
  );
}
