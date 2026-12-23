import React from "react";
import { cn } from "@/lib/utils";

interface LogoProps {
  variant?: "light" | "dark";
  className?: string;
}

export function Logo({ variant = "dark", className }: LogoProps) {
  const isLight = variant === "light";

  return (
    <span className={cn("inline-flex items-center gap-2.5 select-none", className)}>
      <svg
        width="36"
        height="36"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="addsoftMark" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#526FFF" />
            <stop offset="100%" stopColor="#8B5CF6" />
          </linearGradient>
        </defs>
        <rect width="40" height="40" rx="10" fill={isLight ? "#142B4D" : "#080F20"} />
        <rect
          x="0.75"
          y="0.75"
          width="38.5"
          height="38.5"
          rx="9.25"
          stroke="url(#addsoftMark)"
          strokeOpacity="0.65"
          strokeWidth="1.5"
        />
        {/* Clean geometric 'A' + connected node mark */}
        <path
          d="M11.5 29L18.6 11.2C19.05 10.1 20.6 10.1 21.05 11.2L28.15 29"
          stroke="white"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M14.7 22.8H24.95"
          stroke="url(#addsoftMark)"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        <circle cx="29.5" cy="11.5" r="2.75" fill="#526FFF" />
      </svg>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-display text-[17px] font-bold tracking-[-0.02em]",
            isLight ? "text-white" : "text-navy"
          )}
        >
          ADD<span className={isLight ? "text-electric-300" : "text-electric"}>soft</span>
        </span>
        <span
          className={cn(
            "mt-0.5 text-[10px] font-medium uppercase tracking-[0.22em]",
            isLight ? "text-white/65" : "text-ink-subtle"
          )}
        >
          Technologies
        </span>
      </span>
    </span>
  );
}
