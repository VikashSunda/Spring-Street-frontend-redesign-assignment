import * as React from "react";
import { cn } from "@/lib/utils/cn";

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "gold" | "blue" | "violet" | "gain" | "loss" | "neutral" | "ticker";
}

function Badge({ className, variant = "default", ...props }: BadgeProps) {
  
  const baseClasses = "inline-flex items-center rounded-badge border px-2.5 py-0.5 font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-gold-600 focus:ring-offset-2";
  
  const variantClasses = {
    default: "border-transparent bg-white/10 text-primary",
    gold: "border-gold-600/30 bg-gold-600/12 text-gold-600 font-body text-[0.6875rem] uppercase tracking-[0.08em]",
    blue: "border-blue-400/30 bg-blue-600/12 text-blue-400 font-body text-[0.6875rem] uppercase tracking-[0.08em]",
    violet: "border-[#9B77CF]/30 bg-[#9B77CF]/12 text-[#9B77CF] font-body text-[0.6875rem] uppercase tracking-[0.08em]",
    gain: "border-gain-DEFAULT/25 bg-gain-muted/40 text-gain-DEFAULT font-data text-[0.8125rem]",
    loss: "border-loss-DEFAULT/25 bg-loss-muted/40 text-loss-DEFAULT font-data text-[0.8125rem]",
    neutral: "border-[#5A6478]/30 bg-[#5A6478]/25 text-[#A8B0C0] font-data text-[0.8125rem]",
    ticker: "border-white/10 bg-white/5 text-[#A8B0C0] font-data text-[0.75rem] tracking-[0.04em] hover:text-gold-600 hover:border-gold-600/40 hover:bg-gold-600/10 cursor-default",
  };

  return (
    <div className={cn(baseClasses, variantClasses[variant], className)} {...props} />
  );
}

export { Badge };
