"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { COMPANY, HERITAGE_FACTS } from "@/data/company";
import { EditorialReveal } from "@/components/ui/MotionPrimitives";

export function HeritageSection() {
  return (
    <section className="bg-warm py-24 sm:py-32 lg:py-40 border-b border-charcoal/10">
      <div className="container-editorial">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="label-mono text-steel">Heritage</p>
            <h2 className="mt-4 font-display text-3xl font-light leading-[1.08] tracking-[-0.03em] text-charcoal sm:text-5xl">
              Two decades of quiet precision.
            </h2>
          </div>

          <div className="lg:col-span-8">
            <div className="grid grid-cols-1 gap-y-10 sm:grid-cols-2 sm:gap-x-12">
              {HERITAGE_FACTS.map((fact, idx) => (
                <EditorialReveal
                  key={fact.label}
                  delay={idx * 0.06}
                  className="border-t border-charcoal/15 pt-6"
                >
                  <p className="label-mono text-steel">{fact.label}</p>
                  <p className="mt-3 font-display text-4xl font-light tracking-[-0.03em] text-charcoal sm:text-5xl">
                    {fact.value}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-steel-dark">
                    {fact.detail}
                  </p>
                </EditorialReveal>
              ))}
            </div>
          </div>
        </div>

        {/* Editorial Vision & Mission Split */}
        <div className="mt-24 grid grid-cols-1 gap-12 border-t border-charcoal/12 pt-14 md:grid-cols-2 lg:gap-20">
          <EditorialReveal>
            <p className="label-mono text-steel">Vision</p>
            <p className="mt-4 font-display text-xl font-light leading-[1.45] text-charcoal sm:text-2xl">
              {COMPANY.vision}
            </p>
          </EditorialReveal>
          <EditorialReveal delay={0.1}>
            <p className="label-mono text-steel">Mission</p>
            <p className="mt-4 font-display text-xl font-light leading-[1.45] text-charcoal sm:text-2xl">
              {COMPANY.mission}
            </p>
            <Link
              href="/about"
              className="editorial-link mt-8 font-mono text-[11px] uppercase tracking-[0.2em] text-charcoal"
            >
              Explore Company & Offices
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </EditorialReveal>
        </div>
      </div>
    </section>
  );
}
