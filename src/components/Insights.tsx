import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

export default function Insights() {
  const articles = [
    {
      category: "Market Update",
      date: "May 24, 2024",
      title: "Bitcoin Breaks $68K - What's Next for the Market?",
      image: "https://images.unsplash.com/photo-1621416894569-0f39ed31d247?auto=format&fit=crop&w=600&q=80",
      color: "blue"
    },
    {
      category: "Education",
      date: "May 20, 2024",
      title: "Understanding Ethereum ETF: A Complete Guide",
      image: "https://images.unsplash.com/photo-1622737133809-d95047b9e673?auto=format&fit=crop&w=600&q=80",
      color: "purple"
    },
    {
      category: "Platform Update",
      date: "May 18, 2024",
      title: "Nexora Launches New Advanced Trading Dashboard",
      image: "https://images.unsplash.com/photo-1642104704074-907c0698cbd9?auto=format&fit=crop&w=600&q=80",
      color: "blue"
    }
  ];

  return (
    <section className="py-24 relative z-10 bg-[#050507]">
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between mb-12">
          <h2 className="text-3xl font-bold text-white">Insights & Updates</h2>
          <button className="flex items-center gap-2 text-[#4E95FF] text-sm font-medium hover:text-white transition-colors">
            View all articles <ArrowRight size={16} />
          </button>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {articles.map((article, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-[#0A0F1F]/50 backdrop-blur-sm border border-white/10 rounded-2xl overflow-hidden hover:border-blue-500/30 transition-colors group cursor-pointer flex flex-col"
            >
              <div className="h-48 overflow-hidden relative">
                 <img src={article.image} alt={article.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-80" />
                 <div className="absolute inset-0 bg-gradient-to-t from-[#0A0F1F] to-transparent opacity-80" />
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <div className="flex justify-between items-center mb-4">
                  <span className={`text-xs font-semibold px-2 py-1 rounded bg-${article.color}-500/20 text-${article.color}-400`}>
                    {article.category}
                  </span>
                  <span className="text-xs text-gray-500">{article.date}</span>
                </div>
                <h3 className="text-xl font-bold text-white mb-6 leading-tight group-hover:text-[#4E95FF] transition-colors">{article.title}</h3>
                <div className="mt-auto">
                  <button className="flex items-center gap-2 text-[#4E95FF] text-sm font-medium group-hover:gap-3 transition-all">
                    Read more <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
