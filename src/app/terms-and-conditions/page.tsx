import React from "react";
import { buildMetadata } from "@/lib/seo";
import { COMPANY } from "@/data/company";
import { PageHeader } from "@/components/layout/PageHeader";

export const metadata = buildMetadata({
  title: "Terms & Conditions",
  description: `Terms of use and legal disclaimers for ${COMPANY.legalName}.`,
  path: "/terms-and-conditions",
});

export default function TermsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Legal"
        title="Terms & Conditions"
        description={`Terms of use governing access to the ${COMPANY.legalName} website.`}
        breadcrumbs={[{ label: "Terms & Conditions" }]}
      />
      <section className="bg-warm py-20 lg:py-24">
        <div className="container-editorial max-w-4xl space-y-10 text-sm leading-[1.8] text-steel-dark">
          <div>
            <h2 className="font-display text-2xl font-light text-charcoal">1. Informational Purpose</h2>
            <p className="mt-3">
              Product overviews and technical descriptions are provided for general reference. Final specifications, commercial terms, pricing, and delivery schedules are governed strictly by official quotations, contracts, or tender documentation.
            </p>
          </div>
          <div>
            <h2 className="font-display text-2xl font-light text-charcoal">2. Intellectual Property</h2>
            <p className="mt-3">
              All text, layouts, trademarks, and documentation belong to {COMPANY.legalName} or their respective owners and may not be reproduced without authorization.
            </p>
          </div>
          <div>
            <h2 className="font-display text-2xl font-light text-charcoal">3. Governing Jurisdiction</h2>
            <p className="mt-3">
              These terms are governed by the laws of India, with registered corporate headquarters in Cuttack, Odisha ({COMPANY.cin}).
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
