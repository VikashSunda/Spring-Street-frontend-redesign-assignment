"use client";

import { motion } from "framer-motion";
import { fadeUp } from "@/lib/animations";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { MarketCapVisualization } from "./MarketCapVisualization";

export function ProblemSection() {
  return (
    <section className="relative w-full py-section-sm md:py-section-md lg:py-section bg-surface overflow-hidden">
      
      <div className="w-full max-w-content-xl mx-auto px-page-margin-sm md:px-page-margin-md lg:px-page-margin flex flex-col lg:flex-row gap-12 lg:gap-20">
        
        {/* Narrative Column (5/12) */}
        <div className="w-full lg:w-5/12 flex flex-col justify-center">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="flex flex-col space-y-display-gap"
          >
            <SectionLabel>Concentration Risk</SectionLabel>
            
            <h2 className="font-display text-display-md-mobile md:text-display-md lg:text-display-lg font-medium tracking-tight-display text-primary text-balance leading-tight">
              Your wealth is tied to a single economy.
            </h2>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: 0.2 }}
            className="mt-headline-gap space-y-6 text-body-lg text-secondary"
          >
            <p>
              India remains a powerful growth engine and a core allocation for any investor. However, holding 100% of your wealth in one country and one currency creates structural concentration risk.
            </p>
            <p>
              Global investing isn't about replacing your domestic portfolio—it's about adding geographic resilience, currency diversification, and access to the 97% of industries and opportunities that simply aren't represented locally.
            </p>
          </motion.div>
        </div>

        {/* Visualization Column (7/12) */}
        <div className="w-full lg:w-7/12 lg:min-h-[560px]">
          <MarketCapVisualization />
        </div>
        
      </div>
    </section>
  );
}
