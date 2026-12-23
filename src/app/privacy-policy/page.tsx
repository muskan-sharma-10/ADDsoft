import React from "react";
import { buildMetadata } from "@/lib/seo";
import { COMPANY } from "@/data/company";
import { PageHeader } from "@/components/layout/PageHeader";

export const metadata = buildMetadata({
  title: "Privacy Policy",
  description: `Privacy Policy for ${COMPANY.legalName}.`,
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHeader
        eyebrow="Legal"
        title="Privacy Policy"
        description={`How ${COMPANY.legalName} handles enquiry data and website confidentiality.`}
        breadcrumbs={[{ label: "Privacy Policy" }]}
      />
      <section className="bg-warm py-20 lg:py-24">
        <div className="container-editorial max-w-4xl space-y-10 text-sm leading-[1.8] text-steel-dark">
          <div>
            <h2 className="font-display text-2xl font-light text-charcoal">1. Information We Collect</h2>
            <p className="mt-3">
              When you submit an enquiry through our contact form, we collect details you voluntarily provide such as your name, work email address, phone number, organization name, selected product or capability interest, and message.
            </p>
          </div>
          <div>
            <h2 className="font-display text-2xl font-light text-charcoal">2. Use of Information</h2>
            <p className="mt-3">
              Submitted information is used solely to respond to business enquiries, prepare quotations, deliver support, and maintain records of corporate communications.
            </p>
          </div>
          <div>
            <h2 className="font-display text-2xl font-light text-charcoal">3. Security Practices</h2>
            <p className="mt-3">
              {COMPANY.legalName} applies reasonable administrative and technical safeguards to protect submitted enquiries and maintain confidentiality of corporate communications.
            </p>
          </div>
          <div>
            <h2 className="font-display text-2xl font-light text-charcoal">4. Contact</h2>
            <p className="mt-3">
              Direct privacy questions to{" "}
              <a href={`mailto:${COMPANY.email}`} className="text-charcoal underline underline-offset-4">
                {COMPANY.email}
              </a>{" "}
              or our registered office at {COMPANY.headquarters}.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
