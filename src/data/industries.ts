import type { IndustryItem } from "@/types";

export const INDUSTRIES: IndustryItem[] = [
  {
    id: "railways",
    index: "01",
    name: "Railways",
    shortName: "Railways",
    iconName: "train",
    summary:
      "Crew Management System (CMS) kiosks with breath analyzers, PNR enquiry terminals, ATVMs, UTS thermal printers, and station display systems.",
    context:
      "Active supply domain serving Ministry of Railways requirements through IREPS and GeM.",
    solutions: [
      "Railway CMS Kiosks with integrated breath analyzer options",
      "Automatic Ticket Vending Machines (ATVM) & PNR Kiosks",
      "Passenger Information Display Systems & Variable Message Displays",
      "UTS Railway Thermal Printers and rugged public enclosures",
    ],
    image: "/images/product-railway-kiosk.jpg",
    featuredProducts: ["railway-cms-kiosk", "vending-machines", "digital-signage"],
  },
  {
    id: "banking-finance",
    index: "02",
    name: "Banking & Finance",
    shortName: "BFSI",
    iconName: "landmark",
    summary:
      "Self-service branch automation engineered to relieve routine teller workloads and simplify customer transactions.",
    context:
      "Trusted by banking and financial institutions including State Bank of India among verified clients.",
    solutions: [
      "Passbook Printing Kiosks and branch information terminals",
      "Bill Payment Kiosks and UPI Coin Changers",
      "Digital notice boards and branch queue signage",
      "Secure IT infrastructure, network racks, and thin clients",
    ],
    image: "/images/product-bfsi-kiosk.jpg",
    featuredProducts: ["bfsi-kiosk", "bill-payment-kiosk", "digital-signage"],
  },
  {
    id: "manufacturing",
    index: "03",
    name: "Manufacturing",
    shortName: "Manufacturing",
    iconName: "factory",
    summary:
      "Industrial safety compliance kiosks, group training systems, environmental displays, ERP, and warehouse platforms built for plant operations.",
    context:
      "Serving leading industrial manufacturers including Tata Steel, NALCO, Vedanta, Michelin, L&T, and Dalmia Bharat.",
    solutions: [
      "Safety Training Kiosks (STK / ASTK) for worker and driver induction",
      "Group Training Systems (GTS) for collective assessments",
      "Environment Displays and plant Variable Message Displays",
      "ERP Software, Warehouse Management & Payroll Systems",
    ],
    image: "/assets/editorial/steel-fabrication.jpg",
    featuredProducts: ["safety-training-kiosk", "erp-solutions", "led-video-wall"],
  },
  {
    id: "government",
    index: "04",
    name: "Government & PSUs",
    shortName: "Government",
    iconName: "building",
    summary:
      "Citizen-facing self-service kiosks, public signage, smart lockers, and enterprise IT systems delivered through compliant procurement.",
    context:
      "Serving public-sector institutions including IndianOil, HPCL, IFFCO, BSNL, OCAC, OPTCL, BEML, and Paradip Port Trust.",
    solutions: [
      "Information Kiosks (ATINF) and bill payment terminals",
      "Indoor & outdoor LED Video Walls and public notice boards",
      "Digital Lockers and sanitary hygiene vending/incinerator units",
      "Enterprise IT infrastructure, web portals & ISO-aligned hosting",
    ],
    image: "/assets/editorial/led-wall-lobby.jpg",
    featuredProducts: ["information-kiosk", "led-video-wall", "digital-signage"],
  },
  {
    id: "healthcare",
    index: "05",
    name: "Healthcare",
    shortName: "Healthcare",
    iconName: "heartPulse",
    summary:
      "Interactive wayfinding, patient information kiosks, centralized notice boards, and hygiene automation for clinical environments.",
    context:
      "Serving major healthcare institutions including AIIMS and Apollo Hospitals among verified clients.",
    solutions: [
      "Interactive Information Kiosks & Digital Wayfinders",
      "Remote-managed AT-Signage boards for OPD and waiting areas",
      "Sanitary Napkin Vending Machines & Smoke-Controlled Incinerators",
      "Reliable IT infrastructure, thin clients, and All-in-One PCs",
    ],
    image: "/images/product-info-kiosk.jpg",
    featuredProducts: ["information-kiosk", "digital-signage", "vending-machines"],
  },
  {
    id: "retail",
    index: "06",
    name: "Retail",
    shortName: "Retail",
    iconName: "shoppingBag",
    summary:
      "Architectural LED displays, slim digital standees, self-billing terminals, and automated vending enhancing customer journeys.",
    context:
      "Supported by ADDsoft's display hardware, self-service billing, and vending product ecosystems.",
    solutions: [
      "Digital Standees (32\"–84\"), Interactive Panels & Large Format Displays",
      "Indoor & Outdoor LED Video Walls",
      "Self-Service Billing, Payment, and Wayfinding Kiosks",
      "Water Bottle & Snack Vending Machines",
    ],
    image: "/assets/editorial/signage-concourse.jpg",
    featuredProducts: ["digital-signage", "led-video-wall", "vending-machines"],
  },
  {
    id: "hospitality",
    index: "07",
    name: "Hospitality",
    shortName: "Hospitality",
    iconName: "utensils",
    summary:
      "Modern self-ordering kiosks, digital menu signage, and guest directory displays engineered to streamline ordering.",
    context:
      "Supported by dedicated Restaurant Self-Ordering Kiosks and AT-Signage digital display systems.",
    solutions: [
      "Restaurant Self-Ordering Kiosks with digital payment support",
      "Digital menu boards and promotional AT-Signage displays",
      "Interactive lobby directories and feedback kiosks",
      "Digital lockers and automated guest convenience vending",
    ],
    image: "/images/product-ordering-kiosk.jpg",
    featuredProducts: ["restaurant-self-ordering-kiosk", "digital-signage", "information-kiosk"],
  },
];
