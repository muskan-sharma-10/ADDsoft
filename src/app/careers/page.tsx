import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { CAREER_ROLES } from "@/data/careers";
import { COMPANY } from "@/data/company";
import { PageHeader } from "@/components/layout/PageHeader";

export const metadata = buildMetadata({
  title: "Careers",
  description:
    "Join ADDsoft Technologies Limited across software engineering, embedded hardware systems, digital marketing, and enterprise business development.",
  path: "/careers",
});

export default function CareersPage() {
  return (
    <>
      <PageHeader
        eyebrow="Careers"
        title="Build systems that operate in the real world."
        description="Opportunities across hardware R&D, embedded engineering, software development, and institutional growth."
        breadcrumbs={[{ label: "Careers" }]}
      />

      <section className="bg-warm py-20 lg:py-28">
        <div className="container-editorial">
          <div className="divide-y divide-charcoal/15 border-y border-charcoal/15">
            {CAREER_ROLES.map((role) => (
              <div
                key={role.id}
                className="grid grid-cols-1 gap-6 py-10 lg:grid-cols-12 lg:items-start"
              >
                <div className="lg:col-span-3">
                  <p className="label-mono text-steel">{role.department}</p>
                  <p className="mt-2 text-xs text-steel-dark">
                    {role.location} — {role.type}
                  </p>
                </div>
                <div className="lg:col-span-6 space-y-3">
                  <h2 className="font-display text-2xl font-light text-charcoal sm:text-3xl">
                    {role.title}
                  </h2>
                  <p className="text-sm leading-relaxed text-steel-dark">{role.summary}</p>
                  <ul className="pt-2 space-y-1.5 text-xs text-charcoal/80">
                    {role.highlights.map((h) => (
                      <li key={h}>— {h}</li>
                    ))}
                  </ul>
                </div>
                <div className="lg:col-span-3 lg:text-right">
                  <Link
                    href={`/contact?interest=${encodeURIComponent("Careers")}`}
                    className="editorial-link font-mono text-[11px] uppercase tracking-[0.2em] text-charcoal"
                  >
                    Enquire <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16 flex flex-col items-start justify-between gap-6 border-b border-charcoal/12 pb-12 sm:flex-row sm:items-end">
            <div>
              <p className="label-mono text-steel">General Applications</p>
              <p className="mt-3 max-w-xl text-base text-charcoal/85">
                Share your resume directly with our corporate desk mentioning your preferred engineering or commercial discipline.
              </p>
            </div>
            <a
              href={`mailto:${COMPANY.email}?subject=Career%20Application%20%E2%80%94%20ADDsoft`}
              className="editorial-link font-mono text-xs uppercase tracking-[0.2em] text-charcoal"
            >
              {COMPANY.email} <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
