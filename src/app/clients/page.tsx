import React from "react";
import Link from "next/link";
import { ArrowRight, Building2, CheckCircle2, Info } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { COMPANY } from "@/data/company";
import { PageHeader } from "@/components/layout/PageHeader";
import { ContactCtaSection } from "@/components/home/ContactCtaSection";

export const metadata = buildMetadata({
  title: "Clients & Partners",
  description:
    "Verified public-sector procurement channels and enterprise sectors served by ADDsoft Technologies Limited.",
  path: "/clients",
});

const SECTORS = [
  "Indian Railways / Ministry of Railways",
  "Defense Sector & Public Entities",
  "Public Sector Undertakings (PSUs)",
  "Police & Civic Administration Departments",
  "Banking, Financial Services & Insurance (BFSI)",
  "Manufacturing & Industrial Plants",
  "Healthcare Institutions",
  "Retail, Hospitality & Corporate Enterprises",
];

const PLACEHOLDER_LOGOS = Array.from({ length: 12 }, (_, idx) => ({
  id: idx + 1,
  label: `Client Logo Slot ${String(idx + 1).padStart(2, "0")}`,
}));

export default function ClientsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Clients & Partners"
        title="Trusted Channels Across Government & Enterprise"
        description="ADDsoft Technologies supports institutional, railway, PSU, and corporate clients across India through verified procurement ecosystems and direct enterprise partnerships."
        breadcrumbs={[{ label: "Clients" }]}
      />

      <section className="bg-white py-20 lg:py-24">
        <div className="container-wide">
          {/* Verified Channels */}
          <h2 className="font-display text-2xl font-bold text-navy sm:text-3xl">
            Verified Public-Sector & Procurement Channels
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {COMPANY.procurementChannels.map((ch) => (
              <div
                key={ch.name}
                className="rounded-3xl border border-electric/20 bg-cloud/50 p-7 shadow-soft"
              >
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-electric-600">
                  <CheckCircle2 className="h-4 w-4" />
                  Verified
                </div>
                <h3 className="mt-3 font-display text-xl font-bold text-navy">{ch.name}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">{ch.note}</p>
              </div>
            ))}
          </div>

          {/* Client Sectors */}
          <div className="mt-16 rounded-3xl bg-navy p-8 text-white sm:p-12">
            <h2 className="font-display text-2xl font-bold sm:text-3xl">
              Verified Sectors Served
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300">
              Our client base spans government, public-sector, and corporate institutions across India requiring durable self-service hardware, digital signage, IT infrastructure, and custom software.
            </p>
            <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {SECTORS.map((sector) => (
                <div
                  key={sector}
                  className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.05] px-4 py-3 text-sm text-slate-200"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-electric-300" />
                  <span>{sector}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Honest Logo Grid Placeholder */}
          <div className="mt-16">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h2 className="font-display text-2xl font-bold text-navy sm:text-3xl">
                  Client Logo Directory
                </h2>
                <p className="mt-2 max-w-2xl text-sm text-ink-muted">
                  To avoid displaying unauthorized or fabricated marks, logo slots below are intentionally reserved for approved SVG/PNG brand assets sourced directly from ADDsoft Technologies.
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-200 bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-800">
                <Info className="h-3.5 w-3.5" />
                Awaiting approved logo assets
              </span>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
              {PLACEHOLDER_LOGOS.map((slot) => (
                <div
                  key={slot.id}
                  className="flex h-24 flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-cloud/50 p-4 text-center"
                >
                  <Building2 className="h-5 w-5 text-slate-400" />
                  <span className="mt-2 text-xs font-medium text-slate-500">
                    {slot.label}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 text-sm font-semibold text-electric-600 hover:text-navy transition-colors"
              >
                Partner With ADDsoft Technologies
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <ContactCtaSection />
    </>
  );
}
