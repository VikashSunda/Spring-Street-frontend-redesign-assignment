"use client";

import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "@/lib/animations";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { MetricCard } from "@/components/ui/MetricCard";
import { PerformanceChart } from "./PerformanceChart";

export function PrismaPerformanceSection() {
  return (
    <section className="relative w-full py-section md:py-section-md lg:py-section bg-surface overflow-hidden border-t border-white/5">
      
      {/* 1. Header / Narrative */}
      <div className="w-full max-w-content-xl mx-auto px-page-margin-sm md:px-page-margin-md lg:px-page-margin mb-12 lg:mb-16">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="flex flex-col space-y-display-gap max-w-2xl"
          >
            <SectionLabel>Track Record</SectionLabel>
            <h2 className="font-display text-display-md-mobile md:text-display-md lg:text-display-lg font-medium tracking-tight-display text-primary leading-tight text-balance">
              Evidence-based returns. <br className="hidden md:block" />
              Institutional risk control.
            </h2>
          </motion.div>
          
          <motion.p
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: 0.2 }}
            className="text-body-md text-secondary max-w-md lg:pb-2 text-pretty"
          >
            Performance is evaluated across full market cycles. The strategy aims to capture global equity upside while systematically reducing drawdown severity during periods of structural stress.
          </motion.p>
        </div>
      </div>

      {/* 2. Main Performance Container (Grid) */}
      <div className="w-full max-w-content-xl mx-auto px-page-margin-sm md:px-page-margin-md lg:px-page-margin">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          
          {/* Left Column: Metrics Panel (4/12) */}
          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="lg:col-span-4 flex flex-col gap-4"
          >
            <motion.div variants={fadeUp}>
              <MetricCard 
                label="Annualized Return (CAGR)"
                value="14.2%"
                delta={2.1}
                deltaLabel="vs Benchmark"
                className="bg-raised shadow-none border-white/5"
              />
            </motion.div>
            
            <motion.div variants={fadeUp}>
              <MetricCard 
                label="Annualized Volatility"
                value="12.8%"
                sublabel="Lower is better"
                className="bg-raised shadow-none border-white/5"
              />
            </motion.div>
            
            <motion.div variants={fadeUp}>
              <MetricCard 
                label="Sharpe Ratio"
                value="0.84"
                sublabel="Risk-adjusted return"
                isMonospace={true}
                className="bg-raised shadow-none border-white/5"
              />
            </motion.div>
            
            <motion.div variants={fadeUp}>
              <MetricCard 
                label="Maximum Drawdown"
                value="-21.1%"
                sublabel="COVID-19 Crash (Mar 2020)"
                className="bg-raised shadow-none border-white/5"
              />
            </motion.div>

            <motion.div variants={fadeUp} className="mt-4 p-4 border border-white/5 rounded-card-sm bg-white/[0.02]">
              <p className="text-xs text-tertiary leading-relaxed">
                * Simulated historical performance net of 0.50% advisory fees. Benchmark is MSCI ACWI Net Total Return Index. Past performance is not indicative of future results.
              </p>
            </motion.div>
          </motion.div>

          {/* Right Column: Chart (8/12) */}
          <motion.div 
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: 0.3 }}
            className="lg:col-span-8 card-base p-6 lg:p-8 flex flex-col"
          >
            <PerformanceChart />
          </motion.div>

        </div>
      </div>

    </section>
  );
}
