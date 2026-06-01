"use client";

import { motion } from "framer-motion";
import { heroHeadlineContainer, heroWord } from "@/lib/animations";
import { cn } from "@/lib/utils/cn";

export function HeroHeadline({ className }: { className?: string }) {
  // We split the headline into two sentences for the deliberate pause
  const sentence1 = "Your wealth grew Indian.";
  const sentence2 = "The world moved on.";
  
  const renderWords = (text: string, startIndex: number = 0) => {
    return text.split(" ").map((word, index) => (
      <motion.span
        key={`${word}-${index}`}
        variants={heroWord}
        className="inline-block mr-[0.3em] last:mr-0"
      >
        {word}
      </motion.span>
    ));
  };

  return (
    <motion.h1
      variants={heroHeadlineContainer}
      initial="hidden"
      animate="visible"
      className={cn(
        "font-display text-display-xl-mobile md:text-display-xl lg:text-display-2xl font-medium tracking-tight-display leading-[1.05] text-primary text-balance",
        className
      )}
    >
      <span className="block mb-2 md:mb-4">{renderWords(sentence1)}</span>
      {/* 
        To create the deliberate pause between sentences, we could stagger the container,
        but a simpler robust way within framer-motion is to delay the second sentence container slightly 
      */}
      <motion.span 
        className="block text-gold-600"
        initial="hidden"
        animate="visible"
        variants={{
          hidden: { opacity: 0 },
          visible: {
            opacity: 1,
            transition: { 
              delayChildren: 0.8, // The pause
              staggerChildren: 0.05 
            }
          }
        }}
      >
        {renderWords(sentence2)}
      </motion.span>
    </motion.h1>
  );
}
