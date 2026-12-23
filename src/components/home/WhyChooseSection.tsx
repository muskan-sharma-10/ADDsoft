"use client";

import React from "react";
import { Check } from "lucide-react";
import { WHY_CHOOSE_STRENGTHS } from "@/data/company";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StaggerContainer, StaggerItem } from "@/components/ui/MotionPrimitives";

export function WhyChooseSection() {
  return (
    <section className="relative overflow-hidden bg-navy py-20 lg:py-28">
      <div className="pointer-events-none absolute inset-0 surface-grid-dark opacity-60" />
      <div className="pointer-events-none absolute top-0 left-1/3 h-[380px] w-[380px] rounded-full bg-electric/15 blur-[130px]" />
      <div className="pointer-events-none absolute bottom-0 right-[-5%] h-[360px] w-[360px] rounded-full bg-violet/15 blur-[130px]" />

      <div className="container-wide relative z-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading
              theme="dark"
              eyebrow="Why Choose ADDsoft"
              title="Built to Perform. Engineered Under One Roof."
              description="Combining in-house steel fabrication, enterprise software engineering, ISO-certified quality frameworks, and a 10-city Indian presence gives our clients single-source accountability."
            />

            <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-md">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-electric-300">
                Corporate Assurance
              </p>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                From prototype enclosure CAD and specialized powder coating to remote signage management and AMC field support, ADDsoft delivers complete, cohesive systems built for longevity.
              </p>
            </div>
          </div>

          <StaggerContainer className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            {WHY_CHOOSE_STRENGTHS.map((item, idx) => (
              <StaggerItem key={item.title}>
                <div className="group h-full rounded-2xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-sm transition-all duration-300 hover:border-electric/40 hover:bg-white/[0.07]">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-electric/20 text-electric-300">
                      <Check className="h-4 w-4" />
                    </span>
                    <span className="font-mono text-xs text-slate-500">
                      0{idx + 1}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {item.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </div>
    </section>
  );
}
