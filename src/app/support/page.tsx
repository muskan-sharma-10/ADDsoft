import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { COMPANY, FAQS } from "@/data/company";
import { PageHeader } from "@/components/layout/PageHeader";
import { ContactExperienceSection } from "@/components/home/ContactExperienceSection";

export const metadata = buildMetadata({
  title: "Support",
  description:
    "Customer care, toll-free helpline, AMC assistance, and frequently asked questions for ADDsoft Technologies hardware and software systems.",
  path: "/support",
});

export default function SupportPage() {
  return (
    <>
      <PageHeader
        eyebrow="Support"
        title="Lifecycle assistance across India."
        description="Dedicated customer care, preventive maintenance, and field support spanning our 10-city office network."
        breadcrumbs={[{ label: "Support" }]}
      />

      <section className="bg-warm py-20 lg:py-24 border-b border-charcoal/10">
        <div className="container-editorial">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
            <div className="border-t border-charcoal/15 pt-6">
              <p className="label-mono text-steel">Toll-Free & Direct</p>
              <p className="mt-3 font-display text-2xl font-light text-charcoal">
                <a href={`tel:${COMPANY.tollFree}`}>{COMPANY.tollFree}</a>
              </p>
              <p className="mt-1 text-sm text-steel-dark">
                <a href={`tel:${COMPANY.phone.replace(/[^+\d]/g, "")}`}>{COMPANY.phone}</a>
              </p>
            </div>
            <div className="border-t border-charcoal/15 pt-6">
              <p className="label-mono text-steel">Email Desk</p>
              <p className="mt-3 font-display text-2xl font-light text-charcoal">
                <a href={`mailto:${COMPANY.email}`} className="hover:underline underline-offset-4">
                  {COMPANY.email}
                </a>
              </p>
              <p className="mt-1 text-xs text-steel-dark">
                Include model code and site city for faster routing.
              </p>
            </div>
            <div className="border-t border-charcoal/15 pt-6">
              <p className="label-mono text-steel">AMC & Field Service</p>
              <p className="mt-3 text-sm leading-relaxed text-steel-dark">
                Preventive maintenance coverage for kiosks, LED video walls, ATVMs, signage players, and enterprise infrastructure.
              </p>
              <Link
                href="/contact"
                className="editorial-link mt-4 font-mono text-[11px] uppercase tracking-[0.2em] text-charcoal"
              >
                Open Request <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          <div className="mt-20 border-t border-charcoal/15 pt-12">
            <p className="label-mono text-steel">Common Questions</p>
            <div className="mt-8 divide-y divide-charcoal/12 border-y border-charcoal/12">
              {FAQS.map((faq) => (
                <div key={faq.question} className="grid grid-cols-1 gap-4 py-7 lg:grid-cols-12">
                  <p className="lg:col-span-2 label-mono text-steel">{faq.category}</p>
                  <h2 className="lg:col-span-4 font-display text-xl font-light text-charcoal">
                    {faq.question}
                  </h2>
                  <p className="lg:col-span-6 text-sm leading-relaxed text-steel-dark">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ContactExperienceSection />
    </>
  );
}
