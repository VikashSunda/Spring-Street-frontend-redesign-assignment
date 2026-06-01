"use client";

import { motion } from "framer-motion";
import { useAnimatedCounter } from "@/hooks/useAnimatedCounter";

export function MarketCapVisualization() {
  const { ref: percentRef, formatted: percentFormatted } = useAnimatedCounter({
    start: 0,
    end: 97,
    duration: 1500,
    suffix: "%",
  });

  // 100 grid cells. Last 3 are India.
  const cells = Array.from({ length: 100 }, (_, i) => {
    // 0-96 = Rest of World (97 cells)
    // 97-99 = India (3 cells)
    const isIndia = i >= 97;
    return { id: i, isIndia };
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.015,
        delayChildren: 0.3,
      },
    },
  };

  const cellVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.4 },
    },
  };

  return (
    <div className="card-base p-8 lg:p-10 flex flex-col h-full justify-between relative overflow-hidden">
      
      {/* Background decorative mesh to make it feel premium */}
      <div className="absolute inset-0 pointer-events-none gradient-mesh opacity-30" />

      {/* Top Header */}
      <div className="relative z-10">
        <h3 className="text-secondary text-sm font-medium uppercase tracking-[0.08em] mb-2">
          Global Equity Market Cap
        </h3>
        <div className="flex items-baseline gap-2">
          <span 
            ref={percentRef} 
            className="font-data text-6xl md:text-7xl lg:text-display-xl font-light tracking-tight text-primary opacity-0 animate-number-enter"
            style={{ animationDelay: '200ms' }}
          >
            {percentFormatted}
          </span>
          <span className="text-body-lg text-secondary">
            exists outside India
          </span>
        </div>
      </div>

      {/* Geometric Composition (100-cell grid) */}
      <div className="mt-12 relative z-10 flex-grow flex flex-col justify-end">
        <motion.div 
          className="grid grid-cols-10 gap-1 sm:gap-1.5 md:gap-2 lg:gap-1.5 w-full aspect-square max-w-[400px] mx-auto md:ml-0"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {cells.map((cell) => (
            <motion.div
              key={cell.id}
              variants={cellVariants}
              className={`w-full h-full rounded-sm ${
                cell.isIndia
                  ? "bg-gold-600 shadow-gold-glow-sm"
                  : "bg-surface border border-white/5"
              }`}
            />
          ))}
        </motion.div>

        {/* Legend */}
        <div className="flex items-center gap-6 mt-8">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-sm bg-surface border border-white/20" />
            <span className="text-sm font-medium text-secondary">Rest of World (97%)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-sm bg-gold-600 shadow-gold-glow-sm" />
            <span className="text-sm font-medium text-primary">India (3%)</span>
          </div>
        </div>
      </div>
    </div>
  );
}
