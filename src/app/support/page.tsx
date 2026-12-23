import React from "react";
import Link from "next/link";
import { ArrowRight, Download, Headphones, Mail, Phone, Wrench } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { COMPANY } from "@/data/company";
import { PageHeader } from "@/components/layout/PageHeader";
import { FaqSection } from "@/components/home/FaqSection";

export const metadata = buildMetadata({
  title: "Support",
  description:
    "Reach ADDsoft Technologies customer support, toll-free helpline, technical assistance, and software/driver resources.",
  path: "/support",
});

export default function SupportPage() {
  return (
    <>
      <PageHeader
        eyebrow="Customer Support"
        title="Dedicated Assistance for Hardware & Software Systems"
        description="Connect with our support specialists for troubleshooting, AMC service requests, product documentation, and driver/software guidance."
        breadcrumbs={[{ label: "Support" }]}
      />

      <section className="bg-white py-20 lg:py-24">
        <div className="container-wide">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="rounded-3xl border border-slate-200/85 bg-cloud/50 p-7 shadow-soft">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-navy text-electric-300">
                <Phone className="h-5 w-5" />
              </span>
              <h2 className="mt-5 font-display text-xl font-bold text-navy">
                Toll-Free & Direct Line
              </h2>
              <p className="mt-2 text-sm text-ink-muted">
                Reach our Cuttack corporate desk and customer care line directly.
              </p>
              <div className="mt-5 space-y-1.5 text-sm font-semibold text-navy">
                <p>
                  <a href={`tel:${COMPANY.tollFree}`} className="hover:text-electric-600">
                    Toll-Free: {COMPANY.tollFree}
                  </a>
                </p>
                <p>
                  <a
                    href={`tel:${COMPANY.phone.replace(/[^+\d]/g, "")}`}
                    className="hover:text-electric-600"
                  >
                    {COMPANY.phone}
                  </a>
                </p>
              </div>
            </div>

            <div className="rounded-3xl border border-slate-200/85 bg-cloud/50 p-7 shadow-soft">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-navy text-electric-300">
                <Mail className="h-5 w-5" />
              </span>
              <h2 className="mt-5 font-display text-xl font-bold text-navy">
                Email Support Desk
              </h2>
              <p className="mt-2 text-sm text-ink-muted">
                Include your product model, site location, and issue summary for faster routing.
              </p>
              <p className="mt-5 text-sm font-semibold text-electric-600">
                <a href={`mailto:${COMPANY.email}`} className="hover:underline">
                  {COMPANY.email}
                </a>
              </p>
            </div>

            <div className="rounded-3xl border border-slate-200/85 bg-cloud/50 p-7 shadow-soft">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-navy text-electric-300">
                <Download className="h-5 w-5" />
              </span>
              <h2 className="mt-5 font-display text-xl font-bold text-navy">
                Drivers & Documentation
              </h2>
              <p className="mt-2 text-sm text-ink-muted">
                Official driver packages and manuals can be hosted directly here or requested via our support desk.
              </p>
              <Link
                href="/contact?interest=General%20Corporate%20Enquiry"
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-electric-600 hover:text-navy"
              >
                Request Documentation
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-3xl bg-navy p-8 text-white">
              <Wrench className="h-6 w-6 text-electric-300" />
              <h3 className="mt-4 font-display text-2xl font-bold">
                Preventive Maintenance & AMC
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                Keep self-service kiosks, ATVMs, signage players, LED walls, and enterprise IT infrastructure running reliably through structured maintenance coverage supported across our 10-city branch network.
              </p>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-cloud/40 p-8">
              <Headphones className="h-6 w-6 text-electric-600" />
              <h3 className="mt-4 font-display text-2xl font-bold text-navy">
                Open a Service Request
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                Use our structured enquiry form to share hardware serial details, branch location, or software assistance requirements.
              </p>
              <Link
                href="/contact"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-navy px-6 py-2.5 text-sm font-semibold text-white hover:bg-electric-600 transition-colors"
              >
                Go to Contact Form
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <FaqSection />
    </>
  );
}
