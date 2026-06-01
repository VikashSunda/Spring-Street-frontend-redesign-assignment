"use client";

import { motion } from "framer-motion";
import { fadeUp } from "@/lib/animations";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { HoldingsTable } from "./HoldingsTable";
import { AllocationCharts } from "./AllocationCharts";
import { PortfolioComposition } from "./PortfolioComposition";
import { Methodology } from "./Methodology";

export function PrismaDetailsSection() {
  return (
    <section className="relative w-full py-section md:py-section-md lg:py-section bg-canvas overflow-hidden border-t border-white/5">
      
      {/* 1. Header / Narrative */}
      <div className="w-full max-w-content-xl mx-auto px-page-margin-sm md:px-page-margin-md lg:px-page-margin mb-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="flex flex-col space-y-display-gap max-w-2xl"
          >
            <SectionLabel>Portfolio Architecture</SectionLabel>
            <h2 className="font-display text-display-md-mobile md:text-display-md lg:text-display-lg font-medium tracking-tight-display text-primary leading-tight">
              Radical transparency. <br className="hidden md:block" />
              Institutional construction.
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
            We do not believe in black boxes. Prisma is built exclusively using low-cost, highly liquid index funds. Every holding, allocation, and fee is fully visible.
          </motion.p>
        </div>
      </div>

      <div className="w-full max-w-content-xl mx-auto px-page-margin-sm md:px-page-margin-md lg:px-page-margin flex flex-col gap-12 lg:gap-16">
        
        {/* 2. Holdings Table */}
        <HoldingsTable />

        {/* 3. Geographic & Sector Allocation */}
        <AllocationCharts />

        {/* 4. Portfolio Composition */}
        <PortfolioComposition />

        {/* 5. Methodology */}
        <Methodology />

      </div>
    </section>
  );
}
