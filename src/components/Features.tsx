import { motion } from 'motion/react';
import { LineChart, Zap, HandCoins, Shield, Terminal } from 'lucide-react';

export default function Features() {
  const features = [
    {
      icon: <LineChart size={24} className="text-[#4E95FF]" />,
      title: "Advanced Trading",
      description: "Spot, margin, and derivatives trading with pro tools.",
    },
    {
      icon: <Zap size={24} className="text-[#8B5CF6]" />,
      title: "High Liquidity",
      description: "Deep liquidity across hundreds of trading pairs.",
    },
    {
      icon: <HandCoins size={24} className="text-[#4E95FF]" />,
      title: "Earn & Grow",
      description: "Stake, lend, and earn passive income on your assets.",
    },
    {
      icon: <Shield size={24} className="text-[#8B5CF6]" />,
      title: "Secure by Design",
      description: "Multi-layer security with cold storage protection.",
    },
    {
      icon: <Terminal size={24} className="text-[#4E95FF]" />,
      title: "API Access",
      description: "Power your strategies with our robust trading API.",
    }
  ];

  return (
    <section className="py-24 relative z-10 bg-[#050507]">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-[#8B5CF6] text-xs font-bold tracking-widest uppercase mb-4">Built for Every Trader</p>
          <h2 className="text-3xl md:text-4xl font-bold text-white">Powerful features. Seamless experience.</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-12">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-[#0A0F1F]/50 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:border-[#4E95FF]/30 transition-all hover:bg-[#0A0F1F]"
            >
              <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center mb-6">
                {feature.icon}
              </div>
              <h3 className="text-lg font-semibold text-white mb-3">{feature.title}</h3>
              <p className="text-sm text-gray-400 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>

        <div className="flex justify-center">
          <button className="px-6 py-3 rounded-full border border-white/10 text-white font-medium hover:bg-white/5 transition-colors text-sm">
            View All Features
          </button>
        </div>
      </div>
    </section>
  );
}
