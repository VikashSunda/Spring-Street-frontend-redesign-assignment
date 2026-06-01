"use client";

import { motion } from "framer-motion";
import { fadeUp } from "@/lib/animations";

export function ProductsHero() {
  return (
    <section className="relative w-full pt-32 pb-16 bg-canvas border-b border-white/5">
      <div className="w-full max-w-content-xl mx-auto px-page-margin-sm md:px-page-margin-md lg:px-page-margin">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="max-w-3xl"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-2 h-2 bg-gold-500 rounded-sm" />
            <span className="text-xs font-semibold text-secondary uppercase tracking-[0.08em]">
              Product Universe
            </span>
          </div>
          
          <h1 className="font-playfair text-display-lg-mobile md:text-display-lg lg:text-display-xl font-medium tracking-tight-display text-primary leading-tight text-balance mb-6">
            The Prisma Portfolios
          </h1>
          
          <p className="text-body-lg text-secondary text-balance">
            Systematic, globally diversified investment strategies engineered for distinct risk profiles. 
            Built on academic evidence. Managed with uncompromising discipline.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
