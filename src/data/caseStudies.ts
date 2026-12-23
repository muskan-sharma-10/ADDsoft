import type { ApplicationStory } from "@/types";

/**
 * Product application showcases illustrating ADDsoft hardware + software architectures.
 * Intentionally avoids representing generic architectures as completed client case studies,
 * invented client names, or fabricated KPIs.
 */
export const APPLICATION_STORIES: ApplicationStory[] = [
  {
    slug: "railway-crew-and-ticketing-ecosystem",
    index: "01",
    title: "Crew Management & Self-Service Transit Architecture",
    sector: "Railways & Public Transit",
    context:
      "High-volume railway divisions rely on continuous self-service hardware supporting crew workflows, safety screening, passenger PNR lookup, and unattended ticketing inside busy station concourses.",
    architecture:
      "Powder-coated steel Railway CMS Kiosks with touchscreen interfaces and optional breath-analyzer bays operate alongside Railway PNR Kiosks, Automatic Ticket Vending Machines (ATVM), and thermal printers.",
    deploymentNote:
      "Product application overview — engineered for transit workflows and station concourses.",
    image: "/images/product-railway-kiosk.jpg",
    tags: ["Railway CMS", "PNR Kiosk", "ATVM"],
  },
  {
    slug: "industrial-safety-induction-system",
    index: "02",
    title: "Automated Industrial Safety Induction & Access Compliance",
    sector: "Manufacturing & Heavy Industry",
    context:
      "Industrial facilities onboarding workers, contractors, and drivers every shift require consistent, multilingual safety briefings and structured assessments before site entry.",
    architecture:
      "Safety Training Kiosks (STK / ASTK) and Group Training Systems (GTS) combine Unicode multilingual audio-visual modules, automated quiz evaluations, and safety permit generation—optionally paired with breath analyzers, Mobile Digital Lockers, or PPE vending.",
    deploymentNote:
      "Product application overview — fabricated in-house for plant gates and logistics hubs.",
    image: "/images/product-safety-kiosk.jpg",
    tags: ["Safety Training Kiosk", "GTS", "Tools Keeper"],
  },
  {
    slug: "distributed-visual-communication-network",
    index: "03",
    title: "Multi-Location Digital Signage & LED Display Network",
    sector: "Enterprise, Healthcare & Civic",
    context:
      "Organizations operating dispersed campuses, banking halls, hospitals, and public terminals need centralized control over notices, directories, schedules, and operational monitoring displays.",
    architecture:
      "Indoor and Outdoor LED Video Walls (including ADD WALL-IN-P1.8), Digital Standees, Digital Notice Boards, Way Finders, FIDS, and Environment Displays connect to centralized content management for scheduled remote updates.",
    deploymentNote:
      "Product application overview — unified display hardware and signage software.",
    image: "/assets/editorial/led-wall-lobby.jpg",
    tags: ["Digital Signage", "Indoor LED Video Wall", "FIDS"],
  },
];
