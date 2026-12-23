import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { INDUSTRIES } from "@/data/industries";
import { PageHeader } from "@/components/layout/PageHeader";
import { ContactExperienceSection } from "@/components/home/ContactExperienceSection";

export const metadata = buildMetadata({
  title: "Industries",
  description:
    "Dedicated technology systems for Railways, Banking & Finance, Manufacturing, Government & PSUs, Healthcare, Retail, and Hospitality.",
  path: "/industries",
});

export default function IndustriesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Industries"
        title="Systems designed for real-world environments."
        description="Hardware, signage, automation, and software tailored for India's core public, industrial, and commercial sectors."
        breadcrumbs={[{ label: "Industries" }]}
      />

      <section className="bg-warm py-20 lg:py-28">
        <div className="container-editorial divide-y divide-charcoal/15 border-y border-charcoal/15">
          {INDUSTRIES.map((industry, idx) => (
            <article
              key={industry.id}
              id={industry.id}
              className="grid grid-cols-1 gap-10 py-14 lg:grid-cols-12 lg:items-center lg:gap-12"
            >
              <div className={`lg:col-span-5 ${idx % 2 === 1 ? "lg:order-2" : ""}`}>
                <div className="aspect-[4/3] overflow-hidden bg-warm-muted">
                  <img
                    src={industry.image}
                    alt={industry.name}
                    loading="lazy"
                    className="h-full w-full object-cover photo-grade"
                  />
                </div>
              </div>
              <div className={`lg:col-span-7 ${idx % 2 === 1 ? "lg:order-1 lg:pr-8" : "lg:pl-8"}`}>
                <p className="label-mono text-steel">{industry.index}</p>
                <h2 className="mt-3 font-display text-3xl font-light tracking-[-0.03em] text-charcoal sm:text-4xl">
                  {industry.name}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-charcoal/80">
                  {industry.summary}
                </p>
                <p className="mt-3 font-mono text-[11px] text-steel">{industry.context}</p>
                <ul className="mt-6 grid grid-cols-1 gap-2 sm:grid-cols-2 text-sm text-steel-dark">
                  {industry.solutions.map((s) => (
                    <li key={s} className="border-t border-charcoal/10 pt-2.5">
                      {s}
                    </li>
                  ))}
                </ul>
                <div className="mt-7 flex flex-wrap gap-6">
                  <Link
                    href={`/products/${industry.featuredProducts[0]}`}
                    className="editorial-link font-mono text-[11px] uppercase tracking-[0.2em] text-charcoal"
                  >
                    Featured System <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                  <Link
                    href={`/contact?interest=${encodeURIComponent(industry.name)}`}
                    className="editorial-link font-mono text-[11px] uppercase tracking-[0.2em] text-steel hover:text-charcoal"
                  >
                    Discuss {industry.shortName}
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <ContactExperienceSection />
    </>
  );
}
