import type { ApplicationStory } from "@/types";

/**
 * Product application stories illustrating real ADDsoft architectures
 * without inventing client names, unpublished KPIs, or fabricated outcomes.
 */
export const APPLICATION_STORIES: ApplicationStory[] = [
  {
    slug: "railway-crew-and-ticketing-ecosystem",
    index: "01",
    title: "Crew Management & Self-Service Transit Architecture",
    sector: "Railways & Public Transit",
    context:
      "High-volume railway divisions depend on continuous self-service hardware capable of supporting crew sign-on/off, safety screening, passenger PNR lookup, and unattended ticketing inside busy station concourses.",
    architecture:
      "Powder-coated steel CMS kiosks equipped with touchscreens, thin-client compute, and optional breath-analyzer bays operate alongside Automatic Ticket Vending Machines (ATVMs), UTS thermal printers, and Variable Message Displays.",
    deploymentNote:
      "Engineered to align with Indian Railways operational workflows and procured via IREPS and GeM.",
    image: "/images/product-railway-kiosk.jpg",
    tags: ["Railway CMS", "ATVM", "UTS Printers"],
  },
  {
    slug: "industrial-safety-induction-system",
    index: "02",
    title: "Automated Industrial Safety Induction & Access Compliance",
    sector: "Manufacturing & Heavy Industry",
    context:
      "Industrial facilities onboarding workers, contractors, and drivers every shift require consistent, multilingual safety training and verifiable assessment records before granting site access.",
    architecture:
      "Safety Training Kiosks (STK / ASTK) and Group Training Systems (GTS) combine Unicode multilingual audio-visual modules, automated quiz evaluations, and safety permit generation—with optional breath-analyzer, locker, or PPE vending integrations.",
    deploymentNote:
      "In-house enclosure fabrication ensures ruggedized reliability at factory gates and logistics depots.",
    image: "/images/product-safety-kiosk.jpg",
    tags: ["STK / ASTK", "GTS", "Multilingual"],
  },
  {
    slug: "distributed-visual-communication-network",
    index: "03",
    title: "Multi-Location Digital Signage & LED Video Wall Network",
    sector: "Enterprise, Healthcare & Civic",
    context:
      "Organizations operating dispersed campuses, banking halls, hospitals, and public terminals need centralized control over real-time announcements, directories, dashboards, and wayfinding.",
    architecture:
      "Fine-pitch indoor LED video walls (including ADD WALL-IN-P1.8) and 32\"–84\" bezel-less digital standees connect to the AT-Signage platform for scheduled distribution of video, imagery, scrollable tickers, and HTML5 dashboards.",
    deploymentNote:
      "Unified hardware, CMS software, and field support delivered under ISO/IEC 20000-1 and ISO 9001 frameworks.",
    image: "/assets/editorial/led-wall-lobby.jpg",
    tags: ["AT-Signage", "ADD WALL-IN-P1.8", "FIDS"],
  },
];
