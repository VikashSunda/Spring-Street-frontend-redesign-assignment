import * as React from "react";
import { cn } from "@/lib/utils/cn";
import { Badge } from "./Badge";

export interface MetricCardProps extends React.HTMLAttributes<HTMLDivElement> {
  label: string;
  value: string | React.ReactNode;
  delta?: number;
  deltaLabel?: string;
  sublabel?: string;
  isMonospace?: boolean;
}

export function MetricCard({
  label,
  value,
  delta,
  deltaLabel,
  sublabel,
  isMonospace = true,
  className,
  ...props
}: MetricCardProps) {
  
  const hasDelta = delta !== undefined;
  const isPositive = hasDelta && delta > 0;
  const isNegative = hasDelta && delta < 0;

  return (
    <div className={cn("metric-card flex flex-col space-y-2", className)} {...props}>
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-secondary">{label}</span>
        {hasDelta && (
          <Badge variant={isPositive ? "gain" : isNegative ? "loss" : "neutral"}>
            {isPositive ? "+" : ""}{delta}%
          </Badge>
        )}
      </div>
      
      <div className="flex flex-col space-y-1">
        <div className={cn("text-2xl font-bold text-primary tracking-tight", isMonospace && "font-data")}>
          {value}
        </div>
        
        {(deltaLabel || sublabel) && (
          <div className="text-xs text-tertiary">
            {deltaLabel && <span className="mr-1">{deltaLabel}</span>}
            {sublabel && <span>{sublabel}</span>}
          </div>
        )}
      </div>
    </div>
  );
}
