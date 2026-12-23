import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { INDUSTRIES } from "@/data/industries";
import { PageHeader } from "@/components/layout/PageHeader";
import { IndustryIcon } from "@/components/ui/IconMap";
import { ContactCtaSection } from "@/components/home/ContactCtaSection";

export const metadata = buildMetadata({
  title: "Industries",
  description:
    "Discover how ADDsoft Technologies supports Railway & Transportation, Banking & Finance (BFSI), Manufacturing, Government & PSUs, Healthcare, Retail, and Hospitality.",
  path: "/industries",
});

export default function IndustriesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Industry Solutions"
        title="Technology Engineered for Real-World Environments"
        description="Dedicated kiosk, signage, vending, IT infrastructure, and software solutions aligned with the sectors ADDsoft actively serves."
        breadcrumbs={[{ label: "Industries" }]}
      />

      <section className="bg-white py-20 lg:py-24">
        <div className="container-wide space-y-10">
          {INDUSTRIES.map((industry, idx) => (
            <article
              key={industry.id}
              id={industry.id}
              className="grid grid-cols-1 overflow-hidden rounded-3xl border border-slate-200/85 bg-cloud/40 shadow-soft lg:grid-cols-12"
            >
              <div
                className={`relative min-h-[260px] lg:col-span-5 ${
                  idx % 2 === 1 ? "lg:order-2" : ""
                }`}
              >
                <Image
                  src={industry.image}
                  alt={industry.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/60 via-transparent to-transparent" />
              </div>

              <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-7">
                <div>
                  <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-electric-600">
                    <IndustryIcon name={industry.iconName} className="h-4 w-4" />
                    Industry Vertical
                  </span>
                  <h2 className="mt-3 font-display text-2xl font-bold text-navy sm:text-3xl">
                    {industry.name}
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-ink-muted">
                    {industry.summary}
                  </p>
                  <p className="mt-3 rounded-xl border border-electric/15 bg-electric-50/60 px-4 py-2.5 text-xs font-medium text-navy/80">
                    {industry.verifiedContext}
                  </p>
                  <ul className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {industry.solutions.map((sol) => (
                      <li
                        key={sol}
                        className="flex items-start gap-2 rounded-xl bg-white p-3 text-sm text-navy/90 border border-slate-100"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-electric" />
                        <span>{sol}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-4">
                  <Link
                    href={`/contact?interest=${encodeURIComponent(industry.name)}`}
                    className="inline-flex items-center gap-2 rounded-full bg-navy px-6 py-2.5 text-sm font-semibold text-white hover:bg-electric-600 transition-colors"
                  >
                    Consult for {industry.shortName}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href={`/products/${industry.featuredProducts[0]}`}
                    className="text-sm font-semibold text-electric-600 hover:text-navy transition-colors"
                  >
                    Related Product →
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <ContactCtaSection />
    </>
  );
}
