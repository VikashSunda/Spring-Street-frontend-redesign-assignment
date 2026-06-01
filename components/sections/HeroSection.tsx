"use client";

import { motion } from "framer-motion";
import { HeroHeadline } from "./HeroHeadline";
import { WealthGrowthChart } from "./WealthGrowthChart";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { fadeUp, scaleIn } from "@/lib/animations";
import { cn } from "@/lib/utils/cn";

export function HeroSection() {
  return (
    <section className="relative w-full min-h-[90vh] flex flex-col justify-center pt-32 pb-16 overflow-hidden bg-canvas">
      {/* Background Gradient - Pure CSS, no particles */}
      <div className="absolute inset-0 z-0 pointer-events-none gradient-hero opacity-60" />
      
      {/* Container */}
      <div className="relative z-10 w-full max-w-content-xl mx-auto px-page-margin-sm md:px-page-margin-md lg:px-page-margin flex flex-col lg:flex-row items-center gap-10">
        
        {/* Left Column: Narrative (55% on large screens) */}
        <div className="w-full lg:w-[55%] flex flex-col justify-center max-w-hero-text">
          <HeroHeadline className="mb-6 md:mb-8" />
          
          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            // Start fading in subhead after the headline pause
            transition={{ delay: 1.0, duration: 0.4 }}
            className="text-body-lg md:text-body-xl text-primary/80 mb-10 max-w-xl text-pretty text-balance leading-tight"
          >
            Global investing portfolios built on evidence, disciplined diversification, and long-term conviction.
          </motion.p>
          
          {/* Actions & Trust */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ delay: 1.2, duration: 0.4 }}
            className="flex flex-col space-y-6"
          >
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <Button size="lg" className="w-full sm:w-auto">
                Start Investing &rarr;
              </Button>
              <Button size="lg" variant="ghost" className="w-full sm:w-auto">
                Schedule a Call
              </Button>
            </div>
            
            <div className="flex flex-wrap items-center gap-3">
              <Badge variant="ticker">SEBI REGISTERED</Badge>
              <Badge variant="ticker">LRS COMPLIANT</Badge>
            </div>
          </motion.div>
        </div>

        {/* Right Column: Data Visualization (45% on large screens) */}
        <div className="w-full lg:w-[45%] lg:h-[560px] mt-8 lg:mt-0 relative">
          <motion.div
            variants={scaleIn}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.9, duration: 0.5 }}
            className="w-full h-full"
          >
            <WealthGrowthChart />
          </motion.div>
        </div>
        
      </div>

      {/* Trust Banner */}
      <motion.div 
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        transition={{ delay: 0.6 }}
        className="w-full max-w-content-xl mx-auto px-page-margin-sm md:px-page-margin mt-16 lg:mt-24"
      >
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-center gap-6 md:gap-12 text-secondary text-sm font-medium">
          <div className="flex items-center gap-2">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
            <span>Bank-grade Security</span>
          </div>
          <div className="hidden md:block w-1 h-1 rounded-full bg-white/20" />
          <div className="flex items-center gap-2">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
            <span>SIPC Protected up to $500k</span>
          </div>
          <div className="hidden md:block w-1 h-1 rounded-full bg-white/20" />
          <div className="flex items-center gap-2">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
            <span>Regulated US Brokerage</span>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
