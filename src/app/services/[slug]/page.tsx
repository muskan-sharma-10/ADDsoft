import React from "react";
import { notFound } from "next/navigation";
import { SERVICES, getServiceBySlug } from "@/data/services";
import { buildMetadata } from "@/lib/seo";
import { ServiceDetailView } from "@/components/services/ServiceDetailView";
import { ContactExperienceSection } from "@/components/home/ContactExperienceSection";

interface ServicePageProps {
  params: { slug: string };
}

export function generateStaticParams() {
  return SERVICES.map((service) => ({ slug: service.slug }));
}

export function generateMetadata({ params }: ServicePageProps) {
  const service = getServiceBySlug(params.slug);
  if (!service) return buildMetadata({ title: "Service Not Found", description: "" });
  return buildMetadata({
    title: service.title,
    description: service.summary,
    path: `/services/${service.slug}`,
    image: service.image,
  });
}

export default function ServiceDetailPage({ params }: ServicePageProps) {
  const service = getServiceBySlug(params.slug);
  if (!service) notFound();

  return (
    <>
      <ServiceDetailView service={service} />
      <ContactExperienceSection />
    </>
  );
}
