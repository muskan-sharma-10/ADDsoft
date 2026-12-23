import React from "react";
import { ArrowUpRight } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { COMPANY } from "@/data/company";
import { PageHeader } from "@/components/layout/PageHeader";

export const metadata = buildMetadata({
  title: "E-Waste Management",
  description:
    "E-Waste Management and Handling guidelines and environmental recycling information from ADDsoft Technologies Limited.",
  path: "/e-waste",
});

export default function EWastePage() {
  return (
    <>
      <PageHeader
        eyebrow="Environmental Responsibility"
        title="E-Waste Management & Handling."
        description="Responsible disposal, refurbishment, and recycling awareness for end-of-life electronic equipment."
        breadcrumbs={[{ label: "E-Waste Management" }]}
      />

      <section className="bg-warm py-20 lg:py-24">
        <div className="container-editorial max-w-4xl space-y-10 text-sm leading-[1.85] text-steel-dark">
          <div>
            <h2 className="font-display text-2xl font-light text-charcoal">
              About E-Waste Handling
            </h2>
            <p className="mt-3">
              E-waste refers to electronic products nearing the end of their useful life. Certain components in discarded electronics—such as circuit boards, monitors, lamps, batteries, and older computing equipment—contain materials that can pose environmental and health risks if improperly disposed of.
            </p>
            <p className="mt-3">
              Responsible reuse, refurbishment, and recycling prevent hazardous substances from entering soil and groundwater while recovering valuable metals, plastics, and glass for secondary use.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 border-t border-charcoal/15 pt-10 sm:grid-cols-2">
            <div>
              <p className="label-mono text-steel">01 — Resource Conservation</p>
              <p className="mt-2.5">
                Recovering metals from circuit boards along with plastics and glass from monitors and televisions reduces demand for newly mined raw materials.
              </p>
            </div>
            <div>
              <p className="label-mono text-steel">02 — Community Benefit</p>
              <p className="mt-2.5">
                Refurbishing functional end-of-life hardware supports educational institutions, community groups, and organizations seeking affordable technology access.
              </p>
            </div>
          </div>

          <div className="border-t border-charcoal/15 pt-10 space-y-4">
            <h2 className="font-display text-2xl font-light text-charcoal">
              Official Reference & Enquiries
            </h2>
            <p>
              For e-waste collection coordination or compliance enquiries regarding {COMPANY.legalName} products, contact{" "}
              <a
                href={`mailto:${COMPANY.email}?subject=E-Waste%20Enquiry%20%E2%80%94%20ADDsoft`}
                className="text-charcoal underline underline-offset-4"
              >
                {COMPANY.email}
              </a>{" "}
              or call toll-free {COMPANY.tollFree}.
            </p>
            <a
              href="https://www.addsofttech.com/e-waste.html"
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-link font-mono text-[11px] uppercase tracking-[0.2em] text-charcoal"
            >
              Official E-Waste Page on addsofttech.com
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
