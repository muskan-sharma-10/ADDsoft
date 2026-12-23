import React from "react";
import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "light" | "dark" | "electric" | "outline";
  className?: string;
}

export function Badge({ children, variant = "electric", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold tracking-wide",
        variant === "electric" && "bg-electric/10 text-electric-600 border border-electric/20",
        variant === "light" && "bg-white/10 text-white border border-white/15 backdrop-blur-md",
        variant === "dark" && "bg-navy/5 text-navy border border-navy/10",
        variant === "outline" && "border border-slate-200 text-ink-muted bg-white",
        className
      )}
    >
      {children}
    </span>
  );
}
