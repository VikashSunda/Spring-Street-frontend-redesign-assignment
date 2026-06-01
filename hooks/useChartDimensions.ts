import { useEffect, useRef, useState } from "react";

interface ChartDimensions {
  width: number;
  height: number;
  boundedWidth: number;
  boundedHeight: number;
}

interface Margin {
  top: number;
  right: number;
  bottom: number;
  left: number;
}

const DEFAULT_MARGIN: Margin = { top: 20, right: 20, bottom: 40, left: 48 };

export function useChartDimensions(margin: Margin = DEFAULT_MARGIN) {
  const ref = useRef<HTMLDivElement>(null);
  const [dimensions, setDimensions] = useState<ChartDimensions>({
    width: 0,
    height: 0,
    boundedWidth: 0,
    boundedHeight: 0,
  });

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      setDimensions({
        width,
        height,
        boundedWidth: Math.max(0, width - margin.left - margin.right),
        boundedHeight: Math.max(0, height - margin.top - margin.bottom),
      });
    });

    observer.observe(element);
    return () => observer.disconnect();
  }, [margin]);

  return [ref, dimensions] as const;
}
