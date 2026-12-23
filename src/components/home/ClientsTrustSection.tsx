"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CLIENT_LOGOS, COMPANY, HISTORICAL_CERTIFICATIONS } from "@/data/company";
import { EditorialReveal } from "@/components/ui/MotionPrimitives";

export function ClientsTrustSection() {
  const curated = CLIENT_LOGOS.slice(0, 18);

  return (
    <section className="bg-warm-light py-24 sm:py-32 lg:py-36 border-t border-charcoal/10">
      <div className="container-editorial">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="label-mono text-steel">Selected Clients</p>
            <h2 className="mt-4 font-display text-3xl font-light tracking-[-0.03em] text-charcoal sm:text-5xl">
              Trusted across industry & public sector.
            </h2>
          </div>
          <Link
            href="/clients"
            className="editorial-link font-mono text-[11px] uppercase tracking-[0.2em] text-charcoal"
          >
            All Clients ({CLIENT_LOGOS.length})
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Genuine Client Logo Hairline Grid */}
        <EditorialReveal className="mt-14 grid grid-cols-2 border-l border-t border-charcoal/10 sm:grid-cols-3 md:grid-cols-6">
          {curated.map((client) => (
            <div
              key={client.name}
              className="group flex h-28 items-center justify-center border-r border-b border-charcoal/10 bg-white/60 p-6 transition-colors hover:bg-white"
              title={`${client.name} — ${client.sector}`}
            >
              <img
                src={client.src}
                alt={client.name}
                loading="lazy"
                className="max-h-11 max-w-full object-contain grayscale opacity-75 transition-all duration-300 group-hover:grayscale-0 group-hover:opacity-100"
              />
            </div>
          ))}
        </EditorialReveal>

        {/* Verified Procurement Channels */}
        <div className="mt-10 grid grid-cols-1 gap-6 border-b border-charcoal/12 pb-16 md:grid-cols-3">
          {COMPANY.procurementChannels.map((ch) => (
            <div key={ch.name} className="pt-2">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-charcoal">
                {ch.name}
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-steel-dark">
                {ch.detail}
              </p>
            </div>
          ))}
        </div>

        {/* Honest Historical ISO Registration Reference (Not Claimed as Currently Active) */}
        <div className="pt-16">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="label-mono text-steel">Historical ISO Registrations</p>
              <p className="mt-2 max-w-2xl text-xs leading-relaxed text-steel-dark">
                The certificates currently published on addsofttech.com were issued under the former entity name and display expiry dates in 2021–2022. Updated renewal certificates should be confirmed directly with ADDsoft Technologies Limited before referencing active certification status.
              </p>
            </div>
            <Link
              href="/about#certifications"
              className="editorial-link shrink-0 font-mono text-[11px] uppercase tracking-[0.2em] text-charcoal"
            >
              View Record <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="mt-8 grid grid-cols-1 gap-y-8 sm:grid-cols-2 lg:grid-cols-4 sm:gap-x-10">
            {HISTORICAL_CERTIFICATIONS.map((cert) => (
              <div key={cert.code} className="border-t border-charcoal/15 pt-5">
                <p className="font-mono text-xs font-medium tracking-[0.1em] text-charcoal">
                  {cert.code}
                </p>
                <h3 className="mt-2 font-display text-lg font-medium text-charcoal">
                  {cert.title}
                </h3>
                <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.12em] text-steel">
                  Cert: {cert.certificateNumber}
                </p>
                <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.12em] text-steel">
                  Published Expiry: {cert.expiryDate}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
