import React from "react";
import { FileText, Mail, Phone, ShieldCheck } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { COMPANY, INVESTOR_CATEGORIES } from "@/data/company";
import { PageHeader } from "@/components/layout/PageHeader";

export const metadata = buildMetadata({
  title: "Investor Relations",
  description:
    "Corporate governance, Annual Reports, Financials, Shareholding Patterns, IPO / DRHP disclosures, and Investor Grievance details for ADDsoft Technologies Limited.",
  path: "/investors",
});

export default function InvestorsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Investor Relations"
        title="Corporate Governance & Stakeholder Disclosures"
        description={`Official investor information hub for ${COMPANY.legalName} (CIN: ${COMPANY.cin}). Document categories reflect the official disclosures maintained on addsofttech.com.`}
        breadcrumbs={[{ label: "Investors" }]}
      />

      <section className="bg-white py-20 lg:py-24">
        <div className="container-wide">
          {/* Corporate Identification Card */}
          <div className="grid grid-cols-1 gap-6 rounded-3xl bg-navy p-8 text-white sm:p-10 lg:grid-cols-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-electric-300">
                Corporate Entity
              </p>
              <p className="mt-2 font-display text-xl font-bold">{COMPANY.legalName}</p>
              <p className="mt-1 text-xs text-slate-400">Established {COMPANY.foundedYear}</p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-electric-300">
                CIN
              </p>
              <p className="mt-2 font-mono text-lg font-semibold">{COMPANY.cin}</p>
              <p className="mt-1 text-xs text-slate-400">Registered Office: Cuttack, Odisha</p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-electric-300">
                Investor Grievance Contact
              </p>
              <p className="mt-2 flex items-center gap-2 text-sm">
                <Mail className="h-4 w-4 text-electric-300" />
                <a href={`mailto:${COMPANY.email}`} className="hover:text-electric-200">
                  {COMPANY.email}
                </a>
              </p>
              <p className="mt-1.5 flex items-center gap-2 text-sm text-slate-300">
                <Phone className="h-4 w-4 text-electric-300" />
                {COMPANY.phone}
              </p>
            </div>
          </div>

          {/* Investor Document Categories */}
          <div className="mt-14">
            <h2 className="font-display text-2xl font-bold text-navy sm:text-3xl">
              Disclosure & Filing Categories
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-ink-muted">
              Direct PDF filings should be linked from ADDsoft&apos;s verified document storage before production launch.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {INVESTOR_CATEGORIES.map((category) => (
                <div
                  key={category.title}
                  className="flex flex-col justify-between rounded-3xl border border-slate-200/85 bg-cloud/50 p-7"
                >
                  <div>
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white text-electric-600 border border-slate-200/70">
                      <FileText className="h-5 w-5" />
                    </span>
                    <h3 className="mt-5 font-display text-xl font-bold text-navy">
                      {category.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                      {category.description}
                    </p>
                    <p className="mt-4 text-xs font-semibold text-navy">
                      Coverage: <span className="font-normal text-ink-muted">{category.periodNote}</span>
                    </p>
                  </div>
                  <p className="mt-5 rounded-xl border border-dashed border-slate-300 bg-white px-3.5 py-2.5 text-[11px] leading-relaxed text-slate-500">
                    {category.hrefNote}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-12 flex items-start gap-3 rounded-2xl border border-slate-200 bg-cloud/40 p-6 text-xs leading-relaxed text-ink-muted">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-electric-600" />
            <p>
              <strong>Important Notice:</strong> Financial statements, DRHP documents, and statutory shareholding patterns are published exclusively through official filings and ADDsoft Technologies Limited&apos;s investor portal at{" "}
              <a
                href="https://www.addsofttech.com/investors"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-electric-600 underline"
              >
                addsofttech.com/investors
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
