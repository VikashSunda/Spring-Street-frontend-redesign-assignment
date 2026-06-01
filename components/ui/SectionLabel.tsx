import * as React from "react";
import { cn } from "@/lib/utils/cn";

export interface SectionLabelProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  muted?: boolean;
}

export function SectionLabel({ className, children, muted = false, ...props }: SectionLabelProps) {
  return (
    <div 
      className={cn(muted ? "section-label-muted" : "section-label", className)} 
      {...props}
    >
      {children}
    </div>
  );
}
