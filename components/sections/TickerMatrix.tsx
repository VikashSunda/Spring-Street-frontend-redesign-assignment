"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils/cn";

const GLOBAL_COMPANIES = [
  { ticker: "NVDA", name: "NVIDIA Corp.", sector: "Semiconductors" },
  { ticker: "TSM", name: "Taiwan Semiconductor", sector: "Foundry" },
  { ticker: "ASML", name: "ASML Holding", sector: "Semi Equipment" },
  { ticker: "MSFT", name: "Microsoft", sector: "Software" },
  { ticker: "AAPL", name: "Apple Inc.", sector: "Consumer Tech" },
  { ticker: "NVO", name: "Novo Nordisk", sector: "Pharmaceuticals" },
  { ticker: "LLY", name: "Eli Lilly", sector: "Pharmaceuticals" },
  { ticker: "LVMUY", name: "LVMH", sector: "Luxury" },
  { ticker: "META", name: "Meta Platforms", sector: "Communication" },
  { ticker: "GOOGL", name: "Alphabet", sector: "Software" },
  { ticker: "ISRG", name: "Intuitive Surgical", sector: "MedTech" },
  { ticker: "ADBE", name: "Adobe", sector: "Software" },
];

export function TickerMatrix() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const cellVariants = {
    hidden: { opacity: 0, scale: 0.95, filter: "blur(4px)" },
    visible: {
      opacity: 1,
      scale: 1,
      filter: "blur(0px)",
      transition: {
        duration: 0.6
      },
    },
  };

  return (
    <div className="w-full relative py-12">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
      >
        {GLOBAL_COMPANIES.map((company) => (
          <motion.div
            key={company.ticker}
            variants={cellVariants}
            className="group relative flex flex-col p-5 bg-surface border border-white/5 rounded-card transition-colors hover:bg-raised hover:border-gold-600/30 overflow-hidden"
          >
            {/* Subtle glow on hover */}
            <div className="absolute inset-0 bg-gold-600/0 group-hover:bg-gold-600/[0.03] transition-colors duration-500 pointer-events-none" />
            
            <div className="flex items-center justify-between mb-3 relative z-10">
              <span className="font-data font-semibold text-primary tracking-wide">
                {company.ticker}
              </span>
              <span className="text-[0.625rem] font-medium tracking-[0.06em] text-secondary uppercase bg-white/5 px-2 py-0.5 rounded-badge">
                {company.sector}
              </span>
            </div>
            
            <span className="text-sm text-secondary font-medium relative z-10 group-hover:text-primary transition-colors">
              {company.name}
            </span>
          </motion.div>
        ))}
      </motion.div>
      
      {/* Bottom gradient fade-out to transition into Prisma */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-canvas to-transparent pointer-events-none" />
    </div>
  );
}
