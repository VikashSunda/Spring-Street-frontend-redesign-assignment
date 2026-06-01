import * as React from "react";
import { cn } from "@/lib/utils/cn";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "ghost" | "outline" | "link";
  size?: "sm" | "md" | "lg" | "icon";
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", asChild = false, ...props }, ref) => {
    
    // Base classes
    const baseClasses = "inline-flex items-center justify-center whitespace-nowrap rounded-button text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-600 focus-visible:ring-offset-2 focus-visible:ring-offset-canvas disabled:pointer-events-none disabled:opacity-50";
    
    // Variant classes
    const variantClasses = {
      primary: "bg-gold-600 text-inverse hover:bg-gold-800 shadow-[0_4px_16px_rgba(201,169,110,0.25),_0_1px_4px_rgba(0,0,0,0.20)] hover:shadow-[0_8px_24px_rgba(201,169,110,0.35),_0_2px_8px_rgba(0,0,0,0.30)] transition-all",
      ghost: "text-primary hover:bg-white/5 hover:text-gold-600",
      outline: "border border-gold-600/30 text-gold-600 bg-transparent hover:bg-gold-600/10",
      link: "text-gold-600 underline-offset-4 hover:underline",
    };

    // Size classes
    const sizeClasses = {
      sm: "h-9 px-3 text-xs",
      md: "h-10 px-4 py-2",
      lg: "h-12 px-8 text-base",
      icon: "h-10 w-10",
    };

    return (
      <button
        className={cn(baseClasses, variantClasses[variant], sizeClasses[size], className)}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button };
