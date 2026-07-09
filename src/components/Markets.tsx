import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

const mockChartData = [
  "M0 20 Q 10 15 20 20 T 40 10 T 60 15 T 80 5 T 100 0",
  "M0 15 Q 10 20 20 15 T 40 25 T 60 10 T 80 15 T 100 5",
  "M0 25 Q 10 15 20 20 T 40 10 T 60 5 T 80 15 T 100 0",
  "M0 10 Q 10 15 20 10 T 40 20 T 60 15 T 80 5 T 100 10",
  "M0 20 Q 10 25 20 15 T 40 5 T 60 10 T 80 0 T 100 15",
];

export default function Markets() {
  const markets = [
    { id: 1, name: "Bitcoin", symbol: "BTC", price: "$68,247.12", change: "+4.35%", cap: "$1.34T", chart: mockChartData[0] },
    { id: 2, name: "Ethereum", symbol: "ETH", price: "$3,412.75", change: "+3.21%", cap: "$410.2B", chart: mockChartData[1] },
    { id: 3, name: "Solana", symbol: "SOL", price: "$164.32", change: "+5.18%", cap: "$77.2B", chart: mockChartData[2] },
    { id: 4, name: "BNB", symbol: "BNB", price: "$573.65", change: "+2.41%", cap: "$83.6B", chart: mockChartData[3] },
    { id: 5, name: "Cardano", symbol: "ADA", price: "$0.62", change: "+2.07%", cap: "$22.1B", chart: mockChartData[4] },
  ];

  return (
    <section className="py-24 relative z-10 bg-[#050507]">
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between mb-12">
          <h2 className="text-3xl font-bold text-white">Explore the Markets</h2>
          <button className="flex items-center gap-2 text-[#4E95FF] text-sm font-medium hover:text-white transition-colors">
            View all markets <ArrowRight size={16} />
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="text-gray-400 text-sm border-b border-white/5">
                <th className="pb-4 font-normal pl-4">#</th>
                <th className="pb-4 font-normal">Name</th>
                <th className="pb-4 font-normal">Price</th>
                <th className="pb-4 font-normal">24h Change</th>
                <th className="pb-4 font-normal">Market Cap</th>
                <th className="pb-4 font-normal">Chart</th>
                <th className="pb-4 font-normal text-right pr-4">Trade</th>
              </tr>
            </thead>
            <tbody>
              {markets.map((market, index) => (
                <motion.tr
                  key={market.id}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="border-b border-white/5 hover:bg-white/[0.02] transition-colors group"
                >
                  <td className="py-5 pl-4 text-gray-400 text-sm">{market.id}</td>
                  <td className="py-5">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-gray-700 to-gray-900 flex items-center justify-center text-xs font-bold text-white">
                        {market.symbol.charAt(0)}
                      </div>
                      <span className="font-semibold text-white">{market.name}</span>
                      <span className="text-gray-500 text-xs">{market.symbol}</span>
                    </div>
                  </td>
                  <td className="py-5 text-white font-medium">{market.price}</td>
                  <td className="py-5 text-[#22C55E] font-medium">{market.change}</td>
                  <td className="py-5 text-white font-medium">{market.cap}</td>
                  <td className="py-5">
                    <svg width="100" height="30" viewBox="0 0 100 30" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d={market.chart} stroke="#22C55E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      <path d={`${market.chart} L100 30 L0 30 Z`} fill="url(#paint0_linear)" opacity="0.2" />
                      <defs>
                        <linearGradient id="paint0_linear" x1="50" y1="0" x2="50" y2="30" gradientUnits="userSpaceOnUse">
                          <stop stopColor="#22C55E" />
                          <stop offset="1" stopColor="#22C55E" stopOpacity="0" />
                        </linearGradient>
                      </defs>
                    </svg>
                  </td>
                  <td className="py-5 text-right pr-4">
                    <button className="px-4 py-1.5 rounded-full border border-blue-500/30 text-[#4E95FF] text-sm font-medium hover:bg-blue-500/10 transition-colors">
                      Trade
                    </button>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-gray-500 text-xs mt-4">Prices are subject to market changes.</p>
      </div>
    </section>
  );
}
