import { motion, useInView } from "framer-motion";
import { useRef, ReactNode } from "react";
import { fadeUp } from "@/lib/animations";
import type { Variants } from "framer-motion";

interface ScrollRevealProps {
  children: ReactNode;
  variants?: Variants;
  className?: string;
  threshold?: number;
  once?: boolean;
  delay?: number;
}

export function ScrollReveal({
  children,
  variants = fadeUp,
  className,
  threshold = 0.15,
  once = true,
  delay = 0,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { amount: threshold, once });

  return (
    <motion.div
      ref={ref}
      variants={variants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      className={className}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </motion.div>
  );
}
