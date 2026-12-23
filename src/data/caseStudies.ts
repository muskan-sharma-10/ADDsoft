import type { CaseStudyItem } from "@/types";

/**
 * NOTE: Verified client-specific project narratives and quantitative KPIs
 * are not publicly published on addsofttech.com. Rather than inventing client
 * projects or fabricated results, these entries are clearly marked as
 * Solution Architecture Blueprints / Placeholders ready to be populated with
 * approved client case studies.
 */
export const CASE_STUDIES: CaseStudyItem[] = [
  {
    slug: "railway-crew-management-blueprint",
    title: "Railway Crew Management & Self-Service Transit Deployment",
    industry: "Railway & Transportation",
    isPlaceholder: true,
    statusLabel: "Solution Blueprint — Client Details Pending Verification",
    challenge:
      "High-volume railway divisions require dependable, 24×7 self-service terminals for crew sign-on/off, breath-analysis screening, PNR enquiries, and automated ticketing under demanding station environments.",
    solution:
      "Ruggedized powder-coated steel CMS kiosks, ATVMs, and UTS thermal printing hardware integrated with responsive touchscreen interfaces and centralized telemetry.",
    outcome:
      "[Verified project metrics — station count, uptime, and processing time improvements — to be inserted from approved client sign-off.]",
    image: "/images/product-led-wall.jpg",
    tags: ["CMS Kiosk", "ATVM", "Indian Railways"],
  },
  {
    slug: "industrial-safety-induction-blueprint",
    title: "Automated Industrial Safety Training & Compliance Gate",
    industry: "Manufacturing & Industrial",
    isPlaceholder: true,
    statusLabel: "Solution Blueprint — Client Details Pending Verification",
    challenge:
      "Industrial plants onboarding daily contractors, drivers, and visitors face bottlenecks delivering consistent safety briefings, assessment verification, and compliant entry permits.",
    solution:
      "Safety Training Kiosks (STK) and Group Training Systems (GTS) delivering modular video induction, automated quiz scoring, permit generation, and optional breath-analyzer/locker variants.",
    outcome:
      "[Verified project metrics — throughput volume and audit readiness outcomes — to be inserted from approved client records.]",
    image: "/images/about-manufacturing.jpg",
    tags: ["Safety Training Kiosk", "GTS", "Manufacturing"],
  },
  {
    slug: "enterprise-digital-signage-network",
    title: "Multi-Location Digital Signage & LED Video Wall Network",
    industry: "Government & Corporate",
    isPlaceholder: true,
    statusLabel: "Solution Blueprint — Client Details Pending Verification",
    challenge:
      "Organizations operating distributed campuses, branches, and public halls struggle to update static boards promptly and maintain cohesive real-time visual communication.",
    solution:
      "Centralized AT-Signage content platform paired with commercial-grade LED Video Walls, digital standees, wayfinders, and live dashboard layouts managed remotely.",
    outcome:
      "[Verified project metrics — deployed screen count and campaign turnaround stats — to be inserted once verified.]",
    image: "/images/product-digital-signage.jpg",
    tags: ["AT-Signage", "LED Video Wall", "IoT"],
  },
];
