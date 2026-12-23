import React from "react";
import { cn } from "@/lib/utils";

interface LogoProps {
  variant?: "light" | "dark";
  className?: string;
}

export function Logo({ variant = "dark", className }: LogoProps) {
  const isLight = variant === "light";

  return (
    <span className={cn("inline-flex items-baseline gap-1.5 select-none", className)}>
      <span
        className={cn(
          "font-display text-[19px] font-semibold tracking-[-0.04em] leading-none",
          isLight ? "text-warm" : "text-charcoal"
        )}
      >
        ADDsoft
      </span>
      <span
        className={cn(
          "font-mono text-[10px] uppercase tracking-[0.18em] leading-none",
          isLight ? "text-warm/55" : "text-steel"
        )}
      >
        ®
      </span>
    </span>
  );
}
