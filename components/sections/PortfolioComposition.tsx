"use client";

import { motion } from "framer-motion";
import { fadeUp } from "@/lib/animations";

const COMPOSITION = [
  {
    category: "Asset Class",
    items: [
      { name: "Global Equities", value: 85, color: "bg-gold-600" },
      { name: "US Treasuries", value: 10, color: "bg-[#5A6478]" },
      { name: "Cash Equivalent", value: 5, color: "bg-white/20" },
    ]
  },
  {
    category: "Market Classification",
    items: [
      { name: "Developed Markets", value: 88, color: "bg-gold-600" },
      { name: "Emerging Markets", value: 12, color: "bg-[#5A6478]" },
    ]
  },
  {
    category: "Market Cap",
    items: [
      { name: "Large / Mega Cap", value: 76, color: "bg-gold-600" },
      { name: "Mid Cap", value: 18, color: "bg-[#5A6478]" },
      { name: "Small Cap", value: 6, color: "bg-white/20" },
    ]
  }
];

export function PortfolioComposition() {
  return (
    <motion.div 
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      className="card-base p-6 lg:p-8"
    >
      <h3 className="font-display text-lg text-primary font-medium tracking-tight mb-8">
        Portfolio Composition
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">
        {COMPOSITION.map((block) => (
          <div key={block.category} className="flex flex-col">
            <h4 className="text-xs font-semibold text-secondary uppercase tracking-[0.08em] mb-4 pb-2 border-b border-white/5">
              {block.category}
            </h4>
            
            <div className="flex flex-col gap-3">
              {block.items.map((item) => (
                <div key={item.name} className="flex flex-col gap-1.5">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-secondary">{item.name}</span>
                    <span className="font-data font-medium text-primary">{item.value}%</span>
                  </div>
                  {/* Progress Bar */}
                  <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                    <motion.div 
                      className={`h-full ${item.color} rounded-full`}
                      initial={{ width: 0 }}
                      whileInView={{ width: `${item.value}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
