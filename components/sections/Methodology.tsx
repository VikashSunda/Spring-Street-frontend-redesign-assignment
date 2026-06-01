"use client";

import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "@/lib/animations";

const METHODOLOGY_STEPS = [
  {
    step: "01",
    title: "Asset Allocation",
    desc: "A systematic approach to balancing global equity, fixed income, and alternative assets based on macroeconomic regimes and historical risk premia."
  },
  {
    step: "02",
    title: "Security Selection",
    desc: "Utilizing low-cost, highly liquid ETFs from Vanguard, BlackRock, and State Street to capture targeted geographical and sector exposures efficiently."
  },
  {
    step: "03",
    title: "Dynamic Rebalancing",
    desc: "Quarterly algorithmic rebalancing to maintain target risk profiles, automatically selling overweight positions and buying underpriced assets."
  }
];

export function Methodology() {
  return (
    <motion.div 
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      className="mt-12 lg:mt-16 border-t border-white/5 pt-12"
    >
      <h3 className="font-display text-2xl text-primary font-medium tracking-tight mb-8">
        Investment Methodology
      </h3>
      
      <motion.div 
        variants={staggerContainer}
        className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12"
      >
        {METHODOLOGY_STEPS.map((item) => (
          <motion.div key={item.step} variants={fadeUp} className="flex flex-col relative">
            <div className="flex items-end gap-3 mb-4">
              <span className="font-data text-4xl text-gold-600/30 font-light leading-none">
                {item.step}
              </span>
              <h4 className="font-medium text-primary pb-1">
                {item.title}
              </h4>
            </div>
            
            <p className="text-sm text-secondary leading-relaxed border-t border-white/5 pt-4">
              {item.desc}
            </p>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );
}
