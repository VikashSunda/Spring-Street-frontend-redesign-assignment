"use client";

import { motion } from "framer-motion";
import { fadeUp } from "@/lib/animations";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Button } from "@/components/ui/Button";
import { TickerMatrix } from "./TickerMatrix";

export function OpportunitySection() {
  return (
    <section className="relative w-full py-section md:py-section-md lg:py-section bg-canvas overflow-hidden">
      
      {/* 1. Global Opportunity Narrative */}
      <div className="w-full max-w-content-md mx-auto px-page-margin-sm md:px-page-margin-md text-center mb-12">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="flex flex-col items-center space-y-display-gap"
        >
          <SectionLabel>The Global Opportunity</SectionLabel>
          
          <h2 className="font-display text-display-md-mobile md:text-display-md lg:text-display-lg font-medium tracking-tight-display text-primary text-balance leading-tight text-balance">
            Access the industries building the future.
          </h2>
          
          <p className="mt-headline-gap text-body-lg text-secondary max-w-2xl mx-auto text-pretty">
            The most significant technological and demographic shifts—from advanced semiconductors and artificial intelligence to global luxury and breakthrough healthcare—are happening outside domestic borders.
          </p>
        </motion.div>
      </div>

      {/* 2. Ticker Matrix */}
      <div className="w-full max-w-content-xl mx-auto px-page-margin-sm md:px-page-margin-md lg:px-page-margin">
        <TickerMatrix />
      </div>

      {/* 3. Funnel / Transition into Prisma */}
      <div className="relative mt-8 md:mt-16 w-full flex flex-col items-center">
        
        {/* Animated Connecting SVG Line */}
        <motion.div 
          className="h-24 md:h-32 w-px bg-gradient-to-b from-transparent via-gold-600/50 to-gold-600/0 mb-8"
          initial={{ scaleY: 0, originY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.2 }}
        />

        {/* Prisma Introduction Card */}
        <div className="w-full max-w-content-md mx-auto px-page-margin-sm md:px-page-margin-md">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: 0.4 }}
            className="card-base p-8 md:p-12 flex flex-col items-center text-center relative overflow-hidden"
          >
            {/* Subtle glow behind Prisma intro */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-32 bg-gold-600/5 blur-3xl pointer-events-none rounded-full" />
            
            <h3 className="font-display text-3xl md:text-4xl text-primary font-medium tracking-tight mb-6">
              Enter <span className="text-gold-600">Prisma.</span>
            </h3>
            
            <p className="text-body-md text-secondary mb-8">
              Prisma is an institutional-grade, globally diversified portfolio designed specifically for the resident Indian investor. It solves the complexity of international markets by providing a systematic, evidence-based allocation that completely removes concentration risk, letting you capture global growth with long-term conviction.
            </p>
            
            <Button size="lg" className="w-full sm:w-auto">
              Explore Prisma Strategy &rarr;
            </Button>
          </motion.div>
        </div>
      </div>

    </section>
  );
}
