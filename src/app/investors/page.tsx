import React from "react";
import { ArrowUpRight } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { COMPANY, INVESTOR_CATEGORIES } from "@/data/company";
import { PageHeader } from "@/components/layout/PageHeader";

export const metadata = buildMetadata({
  title: "Investor Relations",
  description:
    "Corporate governance, Annual Reports, Financials, Shareholding Patterns, IPO disclosures, and grievance contact for ADDsoft Technologies Limited.",
  path: "/investors",
});

export default function InvestorsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Investor Relations"
        title="Governance & statutory disclosures."
        description={`${COMPANY.legalName} — CIN ${COMPANY.cin}. Official filings maintained directly on addsofttech.com.`}
        breadcrumbs={[{ label: "Investors" }]}
      />

      <section className="bg-warm py-20 lg:py-28">
        <div className="container-editorial">
          <div className="grid grid-cols-1 gap-8 border-b border-charcoal/15 pb-14 md:grid-cols-3">
            <div>
              <p className="label-mono text-steel">Entity</p>
              <p className="mt-2 font-display text-xl font-normal text-charcoal">
                {COMPANY.legalName}
              </p>
            </div>
            <div>
              <p className="label-mono text-steel">CIN</p>
              <p className="mt-2 font-mono text-base text-charcoal">{COMPANY.cin}</p>
            </div>
            <div>
              <p className="label-mono text-steel">Grievance Desk</p>
              <p className="mt-2 text-sm text-charcoal">
                <a href={`mailto:${COMPANY.email}`} className="hover:underline underline-offset-4">
                  {COMPANY.email}
                </a>
                <span className="block text-xs text-steel mt-0.5">{COMPANY.phone}</span>
              </p>
            </div>
          </div>

          <div className="divide-y divide-charcoal/12 border-b border-charcoal/12">
            {INVESTOR_CATEGORIES.map((category, idx) => (
              <a
                key={category.title}
                href={category.href}
                target={category.href.startsWith("http") ? "_blank" : undefined}
                rel={category.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="group grid grid-cols-1 gap-4 py-8 transition-colors hover:bg-warm-light lg:grid-cols-12 lg:items-center lg:px-4"
              >
                <p className="lg:col-span-1 label-mono text-steel">0{idx + 1}</p>
                <h2 className="lg:col-span-4 font-display text-2xl font-light text-charcoal">
                  {category.title}
                </h2>
                <div className="lg:col-span-5">
                  <p className="text-sm text-steel-dark">{category.description}</p>
                  <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-steel">
                    {category.periodNote}
                  </p>
                </div>
                <div className="flex lg:justify-end lg:col-span-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-charcoal">
                    Open <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
