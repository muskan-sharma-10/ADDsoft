import type { Metadata } from "next";

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://www.addsofttech.com";
export const SITE_NAME = "ADDsoft Technologies Limited";

interface BuildMetadataArgs {
  title: string;
  description: string;
  path?: string;
  keywords?: string[];
  image?: string;
}

export function buildMetadata({
  title,
  description,
  path = "/",
  keywords = [],
  image = "/assets/editorial/led-wall-lobby.jpg",
}: BuildMetadataArgs): Metadata {
  const canonicalUrl = `${SITE_URL}${path === "/" ? "" : path}`;
  const fullTitle = path === "/" ? title : `${title} | ADDsoft Technologies`;

  return {
    title: fullTitle,
    description,
    keywords: [
      "ADDsoft Technologies",
      "Addsoft Technologies Limited",
      "Self-Service Kiosks",
      "Digital Signage",
      "LED Video Wall",
      "Railway CMS Kiosk",
      "Safety Training Kiosk",
      "Enterprise IT Infrastructure",
      "IoT Solutions",
      "ERP Software",
      "Cuttack Odisha IT Company",
      ...keywords,
    ],
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: fullTitle,
      description,
      url: canonicalUrl,
      siteName: SITE_NAME,
      type: "website",
      locale: "en_IN",
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}
