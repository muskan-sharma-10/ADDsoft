import React from "react";
import { buildMetadata } from "@/lib/seo";
import { COMPANY } from "@/data/company";
import { PageHeader } from "@/components/layout/PageHeader";

export const metadata = buildMetadata({
  title: "Terms & Conditions",
  description: `Terms of use, legal disclaimers, and intellectual property notices for ${COMPANY.legalName}.`,
  path: "/terms-and-conditions",
});

export default function TermsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Legal"
        title="Terms & Conditions"
        description={`Terms of use, disclaimers, and copyright guidelines governing access to the ${COMPANY.legalName} website.`}
        breadcrumbs={[{ label: "Terms & Conditions" }]}
      />

      <section className="bg-white py-16 lg:py-20">
        <div className="container-wide max-w-4xl space-y-8 text-sm leading-relaxed text-ink-muted">
          <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-xs text-amber-900">
            <strong>Review Notice:</strong> Please have these standard website terms verified against {COMPANY.legalName}&apos;s finalized legal disclaimer before live production launch.
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-navy">1. Website Content & Accuracy</h2>
            <p className="mt-2">
              Product descriptions, service overviews, and reference solution information are provided for general informational purposes. Final technical specifications, commercial terms, pricing, and delivery schedules are confirmed strictly through official quotations, contracts, or tender documentation.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-navy">2. Intellectual Property</h2>
            <p className="mt-2">
              Unless otherwise stated, text, branding, layouts, and product documentation published on this website belong to {COMPANY.legalName} and may not be reproduced or redistributed without prior written authorization.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-navy">3. Limitation of Liability</h2>
            <p className="mt-2">
              {COMPANY.legalName} shall not be liable for indirect or consequential damages arising from reliance on preliminary website information or external third-party links.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-navy">4. Governing Jurisdiction</h2>
            <p className="mt-2">
              These terms are governed by the laws of India, with registered corporate headquarters located in Cuttack, Odisha ({COMPANY.cin}).
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
