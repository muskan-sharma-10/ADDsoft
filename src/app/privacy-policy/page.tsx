import React from "react";
import { buildMetadata } from "@/lib/seo";
import { COMPANY } from "@/data/company";
import { PageHeader } from "@/components/layout/PageHeader";

export const metadata = buildMetadata({
  title: "Privacy Policy",
  description: `Privacy Policy for ${COMPANY.legalName} website visitors and enquiry submissions.`,
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHeader
        eyebrow="Legal"
        title="Privacy Policy"
        description={`Information regarding how ${COMPANY.legalName} handles website data, enquiries, and confidentiality.`}
        breadcrumbs={[{ label: "Privacy Policy" }]}
      />

      <section className="bg-white py-16 lg:py-20">
        <div className="container-wide max-w-4xl space-y-8 text-sm leading-relaxed text-ink-muted">
          <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-xs text-amber-900">
            <strong>Review Notice:</strong> This summary outlines standard corporate website privacy principles. Please review and replace with the finalized legal text approved by {COMPANY.legalName}&apos;s legal counsel prior to production deployment.
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-navy">1. Information We Collect</h2>
            <p className="mt-2">
              When you submit an enquiry through our contact form, we collect details you voluntarily provide such as your name, work email address, phone number, company name, selected service or product interest, and message contents.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-navy">2. Use of Information</h2>
            <p className="mt-2">
              Information submitted is used solely to respond to business enquiries, prepare product or service quotations, deliver requested support, and maintain records of corporate communications. We do not sell personal contact data to third parties.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-navy">3. Security & Confidentiality</h2>
            <p className="mt-2">
              {COMPANY.legalName} aligns its internal information security practices with ISO/IEC 27001:2013 controls. While we apply reasonable safeguards to protect submitted information, no internet transmission can be guaranteed 100% secure.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-navy">4. Contact for Privacy Queries</h2>
            <p className="mt-2">
              For questions concerning this Privacy Policy or data correction requests, contact us at{" "}
              <a href={`mailto:${COMPANY.email}`} className="font-semibold text-electric-600 underline">
                {COMPANY.email}
              </a>{" "}
              or write to our registered office at {COMPANY.headquarters}.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
