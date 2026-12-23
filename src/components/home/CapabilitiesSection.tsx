"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PILLAR_CAPABILITIES } from "@/data/services";
import { ClipReveal, EditorialReveal } from "@/components/ui/MotionPrimitives";

export function CapabilitiesSection() {
  const [c1, c2, c3, c4] = PILLAR_CAPABILITIES;

  return (
    <section
      id="capabilities"
      className="bg-warm pb-24 sm:pb-32 lg:pb-40 border-t border-charcoal/10 pt-20 lg:pt-28"
    >
      <div className="container-editorial">
        <div className="mb-16 flex flex-col justify-between gap-6 sm:flex-row sm:items-end lg:mb-24">
          <div>
            <p className="label-mono text-steel">Capabilities</p>
            <h2 className="mt-4 font-display text-3xl font-light tracking-[-0.03em] text-charcoal sm:text-5xl">
              Four disciplines. One standard.
            </h2>
          </div>
          <Link
            href="/services"
            className="editorial-link font-mono text-[11px] uppercase tracking-[0.2em] text-charcoal"
          >
            All Eight Services
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Asymmetric Row 1: Wide (7) + Tall Offset (4, start 9) */}
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <Link href={c1.href} className="group block" data-cursor="View">
              <ClipReveal className="aspect-[16/10] w-full bg-warm-muted">
                <img
                  src={c1.image}
                  alt={c1.imageAlt}
                  loading="lazy"
                  className="h-full w-full object-cover photo-grade transition-transform duration-1000 ease-cinema group-hover:scale-[1.04]"
                />
              </ClipReveal>
              <EditorialReveal className="mt-6 flex items-start justify-between gap-6 border-b border-charcoal/12 pb-6">
                <div>
                  <p className="label-mono text-steel">
                    {c1.index} — {c1.label}
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-normal tracking-[-0.025em] text-charcoal sm:text-3xl">
                    {c1.title}
                  </h3>
                  <p className="mt-3 max-w-xl text-sm leading-relaxed text-steel-dark sm:text-[15px]">
                    {c1.description}
                  </p>
                </div>
                <ArrowUpRight className="mt-1 h-5 w-5 shrink-0 text-charcoal/60 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-charcoal" />
              </EditorialReveal>
            </Link>
          </div>

          <div className="lg:col-span-4 lg:col-start-9 lg:pt-24">
            <Link href={c2.href} className="group block" data-cursor="View">
              <ClipReveal delay={0.12} className="aspect-[4/5] w-full bg-warm-muted">
                <img
                  src={c2.image}
                  alt={c2.imageAlt}
                  loading="lazy"
                  className="h-full w-full object-cover photo-grade transition-transform duration-1000 ease-cinema group-hover:scale-[1.04]"
                />
              </ClipReveal>
              <EditorialReveal delay={0.1} className="mt-6 border-b border-charcoal/12 pb-6">
                <div className="flex items-start justify-between gap-4">
                  <p className="label-mono text-steel">
                    {c2.index} — {c2.label}
                  </p>
                  <ArrowUpRight className="h-4 w-4 text-charcoal/60 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-charcoal" />
                </div>
                <h3 className="mt-2 font-display text-2xl font-normal tracking-[-0.025em] text-charcoal">
                  {c2.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-steel-dark">
                  {c2.description}
                </p>
              </EditorialReveal>
            </Link>
          </div>
        </div>

        {/* Asymmetric Row 2: Medium Left (5) + Wide Right (6, start 7) */}
        <div className="mt-20 grid grid-cols-1 gap-16 lg:mt-28 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5 lg:pt-20">
            <Link href={c3.href} className="group block" data-cursor="View">
              <ClipReveal className="aspect-[4/3] w-full bg-warm-muted">
                <img
                  src={c3.image}
                  alt={c3.imageAlt}
                  loading="lazy"
                  className="h-full w-full object-cover photo-grade transition-transform duration-1000 ease-cinema group-hover:scale-[1.04]"
                />
              </ClipReveal>
              <EditorialReveal className="mt-6 border-b border-charcoal/12 pb-6">
                <div className="flex items-start justify-between gap-4">
                  <p className="label-mono text-steel">
                    {c3.index} — {c3.label}
                  </p>
                  <ArrowUpRight className="h-4 w-4 text-charcoal/60 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-charcoal" />
                </div>
                <h3 className="mt-2 font-display text-2xl font-normal tracking-[-0.025em] text-charcoal sm:text-3xl">
                  {c3.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-steel-dark">
                  {c3.description}
                </p>
              </EditorialReveal>
            </Link>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <Link href={c4.href} className="group block" data-cursor="View">
              <ClipReveal delay={0.12} className="aspect-[16/11] w-full bg-warm-muted">
                <img
                  src={c4.image}
                  alt={c4.imageAlt}
                  loading="lazy"
                  className="h-full w-full object-cover photo-grade transition-transform duration-1000 ease-cinema group-hover:scale-[1.04]"
                />
              </ClipReveal>
              <EditorialReveal delay={0.1} className="mt-6 flex items-start justify-between gap-6 border-b border-charcoal/12 pb-6">
                <div>
                  <p className="label-mono text-steel">
                    {c4.index} — {c4.label}
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-normal tracking-[-0.025em] text-charcoal sm:text-3xl">
                    {c4.title}
                  </h3>
                  <p className="mt-3 max-w-xl text-sm leading-relaxed text-steel-dark sm:text-[15px]">
                    {c4.description}
                  </p>
                </div>
                <ArrowUpRight className="mt-1 h-5 w-5 shrink-0 text-charcoal/60 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-charcoal" />
              </EditorialReveal>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
