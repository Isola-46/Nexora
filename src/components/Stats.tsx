import { motion } from 'motion/react';
import { Users, BarChart3, Database, ShieldCheck } from 'lucide-react';

export default function Stats() {
  const stats = [
    {
      icon: <Users size={24} className="text-[#4E95FF]" />,
      value: "10M+",
      label: "Total Users"
    },
    {
      icon: <BarChart3 size={24} className="text-[#8B5CF6]" />,
      value: "$8B+",
      label: "24h Trading Volume"
    },
    {
      icon: <Database size={24} className="text-[#4E95FF]" />,
      value: "250+",
      label: "Cryptocurrencies"
    },
    {
      icon: <ShieldCheck size={24} className="text-[#8B5CF6]" />,
      value: "99.99%",
      label: "Uptime"
    }
  ];

  return (
    <section className="py-20 border-b border-white/5 relative z-10 bg-[#050507]">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-[#0A0F1F]/50 backdrop-blur-sm border border-white/10 rounded-2xl p-6 flex flex-col hover:border-blue-500/30 transition-colors"
            >
              <div className="mb-4">{stat.icon}</div>
              <h3 className="text-3xl lg:text-4xl font-bold text-white mb-1">{stat.value}</h3>
              <p className="text-sm text-gray-400">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
