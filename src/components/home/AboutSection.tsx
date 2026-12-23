"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Compass, Target } from "lucide-react";
import { COMPANY } from "@/data/company";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function AboutSection() {
  return (
    <section className="relative bg-cloud/60 py-20 lg:py-28">
      <div className="container-wide">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left visual editorial frame */}
          <Reveal className="lg:col-span-6">
            <div className="relative">
              <div className="group relative aspect-[4/3] w-full overflow-hidden rounded-3xl bg-navy shadow-elevated">
                <Image
                  src="/images/about-manufacturing.jpg"
                  alt="ADDsoft Technologies in-house manufacturing and powder-coated enclosure assembly facility"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/50 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between rounded-2xl border border-white/15 bg-navy/75 px-5 py-3.5 text-white backdrop-blur-md">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-electric-300">
                      In-House Capability
                    </p>
                    <p className="mt-0.5 text-sm font-medium">
                      Software Development • QC • Steel Fabrication
                    </p>
                  </div>
                  <span className="hidden sm:inline-block rounded-lg bg-white/10 px-2.5 py-1 font-mono text-xs text-slate-200">
                    Since {COMPANY.foundedYear}
                  </span>
                </div>
              </div>
              <div className="pointer-events-none -z-10 hidden sm:block absolute -bottom-5 -left-5 h-32 w-32 rounded-3xl bg-electric/10" />
            </div>
          </Reveal>

          {/* Right company introduction */}
          <Reveal delay={0.1} className="lg:col-span-6">
            <SectionHeading
              eyebrow="About ADDsoft"
              title="Building Technology That Moves Businesses Forward."
            />
            <p className="mt-5 text-base leading-relaxed text-ink-muted">
              {COMPANY.aboutSummary}
            </p>

            {/* Vision & Mission */}
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-soft">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-electric/10 text-electric-600">
                  <Target className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-display text-base font-bold text-navy">Our Vision</h3>
                <p className="mt-2 text-xs leading-relaxed text-ink-muted">
                  {COMPANY.vision}
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-soft">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-violet/10 text-violet-600">
                  <Compass className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-display text-base font-bold text-navy">Our Mission</h3>
                <p className="mt-2 text-xs leading-relaxed text-ink-muted">
                  {COMPANY.mission}
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/about"
                className="group inline-flex items-center gap-2 rounded-full bg-navy px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-electric-600"
              >
                Read More About Us
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="/investors"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy/80 transition-colors hover:text-electric-600"
              >
                Corporate & Investor Profile
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
