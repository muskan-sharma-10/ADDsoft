import React from "react";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  theme?: "light" | "dark";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  theme = "light",
  className,
}: SectionHeadingProps) {
  const isDark = theme === "dark";

  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      {eyebrow && (
        <div
          className={cn(
            "mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em]",
            isDark ? "text-electric-300" : "text-electric-600",
            align === "center" && "justify-center"
          )}
        >
          <span
            className={cn(
              "h-px w-6 rounded-full",
              isDark ? "bg-electric-400" : "bg-electric"
            )}
          />
          {eyebrow}
        </div>
      )}
      <h2
        className={cn(
          "font-display text-3xl font-bold tracking-[-0.025em] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12] text-balance",
          isDark ? "text-white" : "text-navy"
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-4 text-base leading-relaxed sm:text-lg",
            isDark ? "text-slate-300" : "text-ink-muted"
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
