import type { Variants } from "framer-motion";

// ─── SCROLL REVEAL VARIANTS ─────────────────────────────────────────

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1, 
    y: 0,
    transition: { duration: 0.35, ease: [0, 0, 0.2, 1] }
  }
};

export const fadeUpSm: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1, 
    y: 0,
    transition: { duration: 0.28, ease: [0, 0, 0.2, 1] }
  }
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.28, ease: [0.4, 0, 0.2, 1] }
  }
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.96 },
  visible: {
    opacity: 1, 
    scale: 1,
    transition: { duration: 0.28, ease: [0.34, 1.56, 0.64, 1] }
  }
};

export const slideInFromLeft: Variants = {
  hidden: { opacity: 0, x: -40 },
  visible: {
    opacity: 1, 
    x: 0,
    transition: { duration: 0.35, ease: [0, 0, 0.2, 1] }
  }
};

// ─── STAGGER CONTAINER VARIANTS ─────────────────────────────────────

export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1
    }
  }
};

export const staggerContainerSlow: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2
    }
  }
};

// ─── HERO ENTRANCE VARIANTS ─────────────────────────────────────────

export const heroWord: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1, 
    y: 0,
    transition: { duration: 0.4, ease: [0, 0, 0.2, 1] }
  }
};

// Used for hero headline — wrap each word in motion.span
export const heroHeadlineContainer: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.05 }
  }
};

// ─── PAGE TRANSITION VARIANTS ────────────────────────────────────────

export const pageTransitionVariants: Variants = {
  initial:  { opacity: 0, y: 8 },
  animate:  { opacity: 1, y: 0, transition: { duration: 0.35, ease: [0, 0, 0.2, 1] } },
  exit:     { opacity: 0, y: -8, transition: { duration: 0.2, ease: [0.4, 0, 1, 1] } }
};

// ─── CHART-SPECIFIC VARIANTS ─────────────────────────────────────────

export const chartBarVariants: Variants = {
  hidden: { scaleY: 0, originY: 1 },
  visible: (i: number) => ({
    scaleY: 1,
    transition: {
      duration: 0.5,
      delay: i * 0.06,
      ease: [0.34, 1.56, 0.64, 1]  // spring
    }
  })
};

export const donutSegmentVariants: Variants = {
  hidden: { opacity: 0 },
  visible: (i: number) => ({
    opacity: 1,
    transition: {
      duration: 0.35,
      delay: i * 0.08,
      ease: [0, 0, 0.2, 1]
    }
  })
};

// ─── METRIC CARD VARIANTS ────────────────────────────────────────────

export const metricCardVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: (i: number) => ({
    opacity: 1, 
    y: 0,
    transition: {
      duration: 0.35,
      delay: i * 0.08,
      ease: [0, 0, 0.2, 1]
    }
  })
};
