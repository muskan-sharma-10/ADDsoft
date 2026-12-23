"use client";

import React from "react";
import { IMPACT_METRICS } from "@/data/company";
import { AnimatedCounter, StaggerContainer, StaggerItem } from "@/components/ui/MotionPrimitives";

export function ImpactSection() {
  return (
    <section aria-label="Company Impact" className="relative bg-white border-b border-slate-200/80">
      <div className="container-wide py-12 lg:py-16">
        <StaggerContainer className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {IMPACT_METRICS.map((metric) => (
            <StaggerItem
              key={metric.label}
              className="relative flex flex-col border-l-2 border-slate-200 pl-6 transition-colors hover:border-electric"
            >
              <div className="flex items-baseline gap-2">
                {metric.isVerified && metric.numericCount !== null ? (
                  <AnimatedCounter
                    value={metric.numericCount}
                    suffix={metric.suffix}
                    className="font-display text-4xl font-bold tracking-[-0.03em] text-navy lg:text-[2.75rem]"
                  />
                ) : (
                  <span
                    className={
                      metric.isVerified
                        ? "font-display text-4xl font-bold tracking-[-0.03em] text-navy lg:text-[2.75rem]"
                        : "font-display text-3xl font-bold tracking-[-0.02em] text-slate-400 lg:text-[2.25rem]"
                    }
                  >
                    {metric.value}
                  </span>
                )}
                {!metric.isVerified && (
                  <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-ink-subtle">
                    Placeholder
                  </span>
                )}
              </div>
              <p className="mt-1.5 text-sm font-semibold text-navy">{metric.label}</p>
              <p className="mt-1 text-xs leading-relaxed text-ink-muted">{metric.detail}</p>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
