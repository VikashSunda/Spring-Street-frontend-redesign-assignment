import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";

interface UseAnimatedCounterOptions {
  end: number;
  start?: number;
  duration?: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  easing?: (t: number) => number;
}

// Ease-out cubic
const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

export function useAnimatedCounter({
  end,
  start,
  duration = 1200,
  decimals = 0,
  prefix = "",
  suffix = "",
  easing = easeOutCubic,
}: UseAnimatedCounterOptions) {
  const startValue = start ?? end * 0.72;
  const [displayValue, setDisplayValue] = useState(startValue);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const frameRef = useRef<number | null>(null);
  const startTimeRef = useRef<number | null>(null);

  useEffect(() => {
    if (!isInView) return;

    const animate = (timestamp: number) => {
      if (!startTimeRef.current) startTimeRef.current = timestamp;
      const elapsed = timestamp - startTimeRef.current;
      const progress = Math.min(elapsed / duration, 1);
      const easedProgress = easing(progress);
      const currentValue = startValue + (end - startValue) * easedProgress;

      setDisplayValue(currentValue);

      if (progress < 1) {
        frameRef.current = requestAnimationFrame(animate);
      }
    };

    frameRef.current = requestAnimationFrame(animate);
    return () => {
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
    };
  }, [isInView, end, startValue, duration, easing]);

  const formattedValue = displayValue.toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
  const formatted = `${prefix}${formattedValue}${suffix}`;

  return { ref, formatted };
}
