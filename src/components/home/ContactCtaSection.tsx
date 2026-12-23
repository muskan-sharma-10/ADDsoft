"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { COMPANY } from "@/data/company";
import { Reveal } from "@/components/ui/MotionPrimitives";

export function ContactCtaSection() {
  return (
    <section className="relative bg-white py-16 lg:py-24">
      <div className="container-wide">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] bg-navy px-7 py-14 sm:px-12 sm:py-16 lg:px-16 lg:py-20 shadow-elevated">
            <div className="pointer-events-none absolute inset-0 surface-grid-dark opacity-70" />
            <div className="pointer-events-none absolute -top-24 right-[-5%] h-[360px] w-[360px] rounded-full bg-electric/30 blur-[120px]" />
            <div className="pointer-events-none absolute -bottom-24 left-[10%] h-[280px] w-[280px] rounded-full bg-violet/25 blur-[110px]" />

            <div className="relative z-10 flex flex-col items-start justify-between gap-10 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-electric-300">
                  <span className="h-px w-6 bg-electric-400" />
                  Start a Conversation
                </p>
                <h2 className="mt-4 font-display text-3xl font-bold tracking-[-0.025em] text-white sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12] text-balance">
                  Have a Project in Mind? Let&apos;s Build Something Smarter.
                </h2>
                <p className="mt-4 text-base leading-relaxed text-slate-300">
                  Speak with our engineering and solution specialists about custom self-service kiosks, digital signage rollouts, IT infrastructure, or enterprise software.
                </p>
                <div className="mt-5 inline-flex items-center gap-2 text-sm text-slate-300">
                  <Phone className="h-4 w-4 text-electric-300" />
                  <span>
                    Toll-Free:{" "}
                    <a
                      href={`tel:${COMPANY.tollFree}`}
                      className="font-semibold text-white hover:text-electric-300 transition-colors"
                    >
                      {COMPANY.tollFree}
                    </a>
                  </span>
                </div>
              </div>

              <div className="flex w-full flex-col gap-3.5 sm:w-auto sm:flex-row lg:flex-col xl:flex-row shrink-0">
                <Link
                  href="/contact"
                  className="group inline-flex items-center justify-center gap-2 rounded-full bg-brand-gradient px-7 py-3.5 text-sm font-semibold text-white shadow-glow transition-all hover:brightness-110"
                >
                  Get a Quote
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <Link
                  href="/contact#offices"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/[0.06] px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition-colors hover:bg-white/12"
                >
                  Contact Our Team
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
