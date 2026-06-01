"use client";

import * as React from "react";
import { useAnimatedCounter } from "@/hooks/useAnimatedCounter";
import { cn } from "@/lib/utils/cn";

export interface AnimatedCounterProps {
  end: number;
  start?: number;
  duration?: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  className?: string;
}

export function AnimatedCounter({
  end,
  start,
  duration = 1200,
  decimals = 0,
  prefix = "",
  suffix = "",
  className,
}: AnimatedCounterProps) {
  const { ref, formatted } = useAnimatedCounter({
    end,
    start,
    duration,
    decimals,
    prefix,
    suffix,
  });

  return (
    <span
      ref={ref}
      className={cn(
        "inline-block font-data tabular-nums opacity-0 animate-number-enter",
        className
      )}
    >
      {formatted}
    </span>
  );
}
