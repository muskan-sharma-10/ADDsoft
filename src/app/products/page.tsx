import React from "react";
import { buildMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/layout/PageHeader";
import { ProductsCatalog } from "@/components/products/ProductsCatalog";
import { ContactCtaSection } from "@/components/home/ContactCtaSection";

export const metadata = buildMetadata({
  title: "Products",
  description:
    "Explore ADDsoft Technologies' self-service kiosks, Railway CMS & PNR terminals, Safety Training Kiosks, LED Video Walls, AT-Signage, Vending Machines, ATVMs, ERP, and Payroll software.",
  path: "/products",
});

export default function ProductsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Product Catalog"
        title="Smart Kiosks, Displays, Vending & Enterprise Software"
        description="Explore our complete hardware and software lineup engineered in-house for railway transit, banking, industrial safety, public infrastructure, retail, and enterprise operations."
        breadcrumbs={[{ label: "Products" }]}
      />

      <section className="bg-cloud/40 py-16 lg:py-24">
        <div className="container-wide">
          <ProductsCatalog />
        </div>
      </section>

      <ContactCtaSection />
    </>
  );
}
