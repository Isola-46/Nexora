import { motion } from 'motion/react';

export default function Partners() {
  const partners = [
    { name: "Coinbase", logo: "Coinbase" },
    { name: "Trustpilot", logo: "★ Trustpilot" },
    { name: "CoinMarketCap", logo: "Ⓜ CoinMarketCap" },
    { name: "Binance", logo: "◆ BINANCE" },
    { name: "Ledger", logo: "▤ ledger" },
  ];

  return (
    <section className="py-12 border-b border-white/5 relative z-10 bg-[#050507]">
      <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="md:w-1/4">
          <p className="text-gray-400 text-sm font-medium leading-relaxed">
            Trusted and secure platform<br />
            used by leading companies
          </p>
        </div>
        <div className="md:w-3/4 flex flex-wrap justify-between items-center gap-6 w-full opacity-60">
          {partners.map((partner, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="text-white text-xl font-bold tracking-wider"
            >
              {partner.logo}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
