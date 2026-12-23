"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { INDUSTRIES } from "@/data/industries";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { IndustryIcon } from "@/components/ui/IconMap";
import { cn } from "@/lib/utils";

export function IndustriesSection() {
  const [activeId, setActiveId] = useState(INDUSTRIES[0].id);
  const active = INDUSTRIES.find((i) => i.id === activeId) || INDUSTRIES[0];

  return (
    <section className="relative bg-white py-20 lg:py-28">
      <div className="container-wide">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Industry Solutions"
            title="Purpose-Built Systems for Key Sectors"
            description="Tailored hardware-software ecosystems aligned with the operational realities of Indian railways, banking, manufacturing, public infrastructure, healthcare, retail, and hospitality."
          />
          <Link
            href="/industries"
            className="inline-flex shrink-0 items-center gap-2 self-start text-sm font-semibold text-electric-600 hover:text-navy transition-colors md:self-auto"
          >
            Explore All Industries
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Selector pills */}
        <div className="mt-10 flex gap-2 overflow-x-auto pb-2" role="tablist" aria-label="Industries">
          {INDUSTRIES.map((industry) => {
            const isSelected = industry.id === active.id;
            return (
              <button
                key={industry.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveId(industry.id)}
                className={cn(
                  "inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-semibold transition-all duration-200",
                  isSelected
                    ? "border-navy bg-navy text-white shadow-soft"
                    : "border-slate-200 bg-white text-ink-muted hover:border-electric/40 hover:text-navy"
                )}
              >
                <IndustryIcon name={industry.iconName} className="h-4 w-4" />
                {industry.shortName}
              </button>
            );
          })}
        </div>

        {/* Active Industry Panel */}
        <div className="mt-8 overflow-hidden rounded-3xl border border-slate-200/90 bg-cloud/50 shadow-soft">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 lg:grid-cols-12"
            >
              <div className="relative min-h-[280px] lg:col-span-5 lg:min-h-[420px]">
                <Image
                  src={active.image}
                  alt={active.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/65 via-navy/10 to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 rounded-xl border border-white/15 bg-navy/75 px-4 py-3 text-xs leading-relaxed text-slate-200 backdrop-blur-md">
                  {active.verifiedContext}
                </div>
              </div>

              <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-7">
                <div>
                  <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-electric-600">
                    <IndustryIcon name={active.iconName} className="h-4 w-4" />
                    Sector Focus
                  </span>
                  <h3 className="mt-3 font-display text-2xl font-bold text-navy sm:text-3xl">
                    {active.name}
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-ink-muted">
                    {active.summary}
                  </p>

                  <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {active.solutions.map((solution) => (
                      <li
                        key={solution}
                        className="flex items-start gap-2.5 rounded-xl border border-slate-200/70 bg-white p-3.5 text-sm text-navy/90"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-electric" />
                        <span>{solution}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 rounded-full bg-navy px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-electric-600"
                  >
                    Discuss {active.shortName} Solutions
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href={`/products/${active.featuredProducts[0]}`}
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-sm font-semibold text-electric-600 hover:text-navy transition-colors"
                  >
                    View Related Product
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
