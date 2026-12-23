import React, { Suspense } from "react";
import { Mail, MapPin, Phone } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { COMPANY, OFFICES } from "@/data/company";
import { PageHeader } from "@/components/layout/PageHeader";
import { ContactForm } from "@/components/contact/ContactForm";

export const metadata = buildMetadata({
  title: "Contact Us",
  description:
    "Contact ADDsoft Technologies Limited headquarters in Cuttack or our 9 regional branch offices across Mumbai, Delhi, Bengaluru, Pune, Chennai, Hyderabad, Kolkata, Ahmedabad, and Visakhapatnam.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact Us"
        title="Let's Talk About Your Next Project."
        description="Reach our engineering, sales, and support teams for product datasheets, custom kiosk fabrication, AT-Signage networks, IT infrastructure, or enterprise software quotes."
        breadcrumbs={[{ label: "Contact Us" }]}
      />

      <section className="bg-cloud/40 py-20 lg:py-24">
        <div className="container-wide grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Contact Form */}
          <div className="lg:col-span-7">
            <Suspense
              fallback={
                <div className="rounded-3xl border border-slate-200 bg-white p-10 text-sm text-ink-muted">
                  Loading enquiry form...
                </div>
              }
            >
              <ContactForm />
            </Suspense>
          </div>

          {/* Direct Contact Summary */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-3xl bg-navy p-8 text-white shadow-card">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-electric-300">
                Corporate Headquarters
              </p>
              <h2 className="mt-3 font-display text-2xl font-bold">{COMPANY.legalName}</h2>

              <ul className="mt-6 space-y-5 text-sm">
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-electric-300" />
                  <span className="leading-relaxed text-slate-300">
                    {COMPANY.headquarters}
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-electric-300" />
                  <div className="space-y-1">
                    <p>
                      <a
                        href={`tel:${COMPANY.phone.replace(/[^+\d]/g, "")}`}
                        className="font-semibold text-white hover:text-electric-300"
                      >
                        {COMPANY.phone}
                      </a>
                    </p>
                    <p className="text-xs text-slate-300">
                      Toll-Free:{" "}
                      <a href={`tel:${COMPANY.tollFree}`} className="font-semibold text-white">
                        {COMPANY.tollFree}
                      </a>
                    </p>
                  </div>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="h-5 w-5 shrink-0 text-electric-300" />
                  <a
                    href={`mailto:${COMPANY.email}`}
                    className="font-semibold text-white hover:text-electric-300 transition-colors"
                  >
                    {COMPANY.email}
                  </a>
                </li>
              </ul>

              <div className="mt-7 border-t border-white/10 pt-5 text-xs text-slate-400">
                CIN: <span className="font-mono text-slate-300">{COMPANY.cin}</span>
              </div>
            </div>

            <div className="rounded-3xl border border-slate-200/85 bg-white p-6 text-sm text-ink-muted shadow-soft">
              <p className="font-semibold text-navy">WhatsApp Support</p>
              <p className="mt-1.5 text-xs leading-relaxed">
                A floating WhatsApp quick-chat button is intentionally disabled until the verified official WhatsApp business number is configured via <code className="font-mono">NEXT_PUBLIC_WHATSAPP_NUMBER</code>.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Regional Branch Offices */}
      <section id="offices" className="bg-white py-20 lg:py-24 border-t border-slate-200/70">
        <div className="container-wide">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-electric-600">
            Pan-India Presence
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold text-navy sm:text-4xl">
            Corporate HQ & Regional Branch Offices
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {OFFICES.map((office) => (
              <div
                key={office.city}
                className={
                  office.isHeadquarters
                    ? "rounded-2xl border border-electric/35 bg-electric-50/50 p-6 shadow-soft"
                    : "rounded-2xl border border-slate-200/85 bg-cloud/40 p-6"
                }
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-lg font-bold text-navy">
                    {office.city}
                  </h3>
                  {office.isHeadquarters && (
                    <span className="rounded-full bg-electric px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white">
                      HQ
                    </span>
                  )}
                </div>
                <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-ink-subtle">
                  {office.label}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                  {office.address}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
