import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "ADDsoft Technologies Limited",
    short_name: "ADDsoft",
    description:
      "Enterprise IT infrastructure, software engineering, self-service kiosks, digital signage, LED displays, and precision steel manufacturing.",
    start_url: "/",
    display: "standalone",
    background_color: "#111210",
    theme_color: "#111210",
    icons: [
      {
        src: "/icons/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icons/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
