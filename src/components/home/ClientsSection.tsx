"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Building2, CheckCircle2 } from "lucide-react";
import { COMPANY } from "@/data/company";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/MotionPrimitives";

const CLIENT_LOGO_PLACEHOLDERS = [
  "Verified Client Logo 01",
  "Verified Client Logo 02",
  "Verified Client Logo 03",
  "Verified Client Logo 04",
  "Verified Client Logo 05",
  "Verified Client Logo 06",
];

export function ClientsSection() {
  return (
    <section className="relative bg-cloud/70 py-20 lg:py-24 border-y border-slate-200/70">
      <div className="container-wide">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Clients & Procurement Channels"
            title="Serving Public Sector, Railways & Enterprise Organizations"
            description="We highlight only verified institutional channels and reserve dedicated logo slots for approved client brand assets—no fabricated logos."
          />
          <Link
            href="/clients"
            className="inline-flex shrink-0 items-center gap-2 self-start text-sm font-semibold text-electric-600 hover:text-navy transition-colors md:self-auto"
          >
            View Clients Page
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Verified Public Sector & Procurement Channels */}
        <Reveal className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {COMPANY.procurementChannels.map((channel) => (
            <div
              key={channel.name}
              className="rounded-2xl border border-electric/20 bg-white p-6 shadow-soft"
            >
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-electric-600">
                <CheckCircle2 className="h-4 w-4" />
                Verified Channel / Domain
              </div>
              <h3 className="mt-3 font-display text-lg font-bold text-navy">
                {channel.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                {channel.note}
              </p>
            </div>
          ))}
        </Reveal>

        {/* Honest Client Logo Placeholder Slots */}
        <Reveal delay={0.08} className="mt-10">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-ink-subtle">
            Approved Client Logo Showcase (Replace with Verified Assets from addsofttech.com/clients)
          </p>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {CLIENT_LOGO_PLACEHOLDERS.map((slot) => (
              <div
                key={slot}
                className="flex h-20 flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-white/70 px-3 text-center"
              >
                <Building2 className="h-4 w-4 text-slate-400" />
                <span className="mt-1.5 text-[11px] font-medium text-slate-500">
                  {slot}
                </span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
