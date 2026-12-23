"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { INDUSTRIES } from "@/data/industries";
import { cn } from "@/lib/utils";

export function IndustriesSection() {
  const [activeId, setActiveId] = useState(INDUSTRIES[0].id);
  const active = INDUSTRIES.find((i) => i.id === activeId) || INDUSTRIES[0];

  return (
    <section className="bg-warm py-24 sm:py-32 lg:py-40">
      <div className="container-editorial">
        <div className="mb-14 flex flex-col justify-between gap-6 sm:flex-row sm:items-end lg:mb-20">
          <div>
            <p className="label-mono text-steel">Industries</p>
            <h2 className="mt-4 font-display text-3xl font-light tracking-[-0.03em] text-charcoal sm:text-5xl">
              Built for demanding environments.
            </h2>
          </div>
          <Link
            href="/industries"
            className="editorial-link font-mono text-[11px] uppercase tracking-[0.2em] text-charcoal"
          >
            All Applications
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16 lg:items-start">
          {/* Interactive Editorial Index List */}
          <div className="lg:col-span-6 border-t border-charcoal/15">
            {INDUSTRIES.map((industry) => {
              const isSelected = industry.id === active.id;
              return (
                <button
                  key={industry.id}
                  type="button"
                  onMouseEnter={() => setActiveId(industry.id)}
                  onClick={() => setActiveId(industry.id)}
                  className={cn(
                    "group flex w-full items-center justify-between border-b border-charcoal/15 py-5 text-left transition-colors",
                    isSelected ? "text-charcoal" : "text-charcoal/45 hover:text-charcoal/80"
                  )}
                >
                  <div className="flex items-baseline gap-6">
                    <span className="font-mono text-[11px] tracking-[0.18em]">
                      {industry.index}
                    </span>
                    <span className="font-display text-2xl font-light tracking-[-0.025em] sm:text-3xl">
                      {industry.name}
                    </span>
                  </div>
                  <ArrowUpRight
                    className={cn(
                      "h-5 w-5 shrink-0 transition-transform duration-300",
                      isSelected
                        ? "opacity-100 translate-x-0"
                        : "opacity-0 -translate-x-2"
                    )}
                  />
                </button>
              );
            })}
          </div>

          {/* Synchronized Editorial Photograph & Context */}
          <div className="lg:col-span-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-warm-muted">
                  <img
                    src={active.image}
                    alt={active.name}
                    className="h-full w-full object-cover photo-grade"
                  />
                </div>
                <div className="mt-6 space-y-4">
                  <p className="text-base leading-relaxed text-charcoal/85">
                    {active.summary}
                  </p>
                  <p className="font-mono text-[11px] leading-relaxed text-steel">
                    {active.context}
                  </p>
                  <div className="pt-2">
                    <Link
                      href={`/products/${active.featuredProducts[0]}`}
                      className="editorial-link font-mono text-[11px] uppercase tracking-[0.2em] text-charcoal"
                    >
                      View Featured System
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
