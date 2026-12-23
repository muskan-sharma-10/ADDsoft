import React from "react";
import { buildMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/layout/PageHeader";
import { ProductsCatalog } from "@/components/products/ProductsCatalog";
import { ContactExperienceSection } from "@/components/home/ContactExperienceSection";

export const metadata = buildMetadata({
  title: "Products",
  description:
    "Self-service kiosks, Railway CMS & PNR terminals, Safety Training Kiosks, LED Video Walls, AT-Signage, Vending Machines, ERP, and Payroll systems.",
  path: "/products",
});

export default function ProductsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Product Archive"
        title="Engineered hardware & enterprise software."
        description="Browse our full product index spanning self-service kiosks, fine-pitch displays, automated vending, and enterprise software platforms."
        breadcrumbs={[{ label: "Products" }]}
      />

      <section className="bg-warm py-16 lg:py-24">
        <div className="container-editorial">
          <ProductsCatalog />
        </div>
      </section>

      <ContactExperienceSection />
    </>
  );
}
