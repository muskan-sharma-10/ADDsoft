import React from "react";
import { notFound } from "next/navigation";
import { PRODUCTS, getProductBySlug } from "@/data/products";
import { buildMetadata } from "@/lib/seo";
import { ProductDetailView } from "@/components/products/ProductDetailView";
import { ContactExperienceSection } from "@/components/home/ContactExperienceSection";

interface ProductPageProps {
  params: { slug: string };
}

export function generateStaticParams() {
  return PRODUCTS.map((product) => ({ slug: product.slug }));
}

export function generateMetadata({ params }: ProductPageProps) {
  const product = getProductBySlug(params.slug);
  if (!product) return buildMetadata({ title: "Product Not Found", description: "" });
  return buildMetadata({
    title: product.name,
    description: product.shortDescription,
    path: `/products/${product.slug}`,
    image: product.image,
  });
}

export default function ProductDetailPage({ params }: ProductPageProps) {
  const product = getProductBySlug(params.slug);
  if (!product) notFound();

  return (
    <>
      <ProductDetailView product={product} />
      <ContactExperienceSection />
    </>
  );
}
