import * as React from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "accent" | "secondary" | "ghost" | "destructive";
  size?: "default" | "sm" | "lg" | "icon";
}

const variantClasses: Record<NonNullable<ButtonProps["variant"]>, string> = {
  default:
    "bg-foreground text-background hover:opacity-90 shadow-xs",
  accent:
    "bg-[#f15153] text-white hover:bg-[#d93d3f] shadow-xs",
  secondary:
    "bg-secondary/80 dark:bg-zinc-800/80 text-foreground hover:bg-secondary dark:hover:bg-zinc-700/80",
  ghost:
    "bg-transparent text-muted-foreground hover:text-foreground hover:bg-secondary/60 dark:hover:bg-zinc-800/60",
  destructive:
    "bg-rose-500/15 text-rose-600 dark:text-rose-400 hover:bg-rose-500/25",
};

const sizeClasses: Record<NonNullable<ButtonProps["size"]>, string> = {
  default: "h-9 px-4 py-2 text-xs font-bold rounded-xl",
  sm: "h-8 px-3 text-xs font-semibold rounded-lg",
  lg: "h-11 px-6 text-sm font-bold rounded-xl",
  icon: "h-8 w-8 p-0 rounded-lg",
};

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "default", type = "button", ...props }, ref) => {
    return (
      <button
        ref={ref}
        type={type}
        className={cn(
          "inline-flex items-center justify-center gap-1.5 whitespace-nowrap border-0 transition-all cursor-pointer disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f15153]/40",
          variantClasses[variant],
          sizeClasses[size],
          className
        )}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";
