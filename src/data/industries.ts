import type { IndustryItem } from "@/types";

export const INDUSTRIES: IndustryItem[] = [
  {
    id: "railway-transportation",
    name: "Railway & Transportation",
    shortName: "Railways",
    iconName: "train",
    summary:
      "Specialized transit automation including Crew Management System (CMS) kiosks, PNR enquiry terminals, ATVMs, UTS thermal printers, and FIDS/VMD displays.",
    verifiedContext:
      "Core verified public-sector vertical served through Ministry of Railways and IREPS procurement channels.",
    solutions: [
      "Railway CMS Kiosks with integrated breath analyzer options",
      "Automatic Ticket Vending Machines (ATVM) & PNR Kiosks",
      "Flight/Passenger Information Display Systems (FIDS) & Variable Message Displays",
      "UTS Railway Thermal Printers and ruggedized public enclosures",
    ],
    image: "/images/product-led-wall.jpg",
    featuredProducts: ["railway-cms-kiosk", "vending-machines", "digital-signage"],
  },
  {
    id: "banking-finance",
    name: "Banking & Finance (BFSI)",
    shortName: "BFSI",
    iconName: "landmark",
    summary:
      "Automated branch self-service solutions designed to ease routine counter workloads and improve customer convenience across banking halls.",
    verifiedContext:
      "Supported by ADDsoft's dedicated BFSI kiosk portfolio including passbook printing, utility payments, and UPI coin dispensing.",
    solutions: [
      "Passbook Printing Kiosks and branch information terminals",
      "Bill Payment Kiosks and UPI Coin Changers",
      "Digital notice boards and queue-side signage displays",
      "Secure IT infrastructure, networking racks, and end-user computing",
    ],
    image: "/images/product-digital-signage.jpg",
    featuredProducts: ["bfsi-kiosk", "bill-payment-kiosk", "digital-signage"],
  },
  {
    id: "manufacturing",
    name: "Manufacturing & Industrial",
    shortName: "Manufacturing",
    iconName: "factory",
    summary:
      "Industrial safety compliance kiosks, group training systems, environmental displays, ERP, and warehouse management platforms built for plant operations.",
    verifiedContext:
      "Backed by ADDsoft's own in-house steel fabrication, powder-coating, and enterprise software capabilities.",
    solutions: [
      "Safety Training Kiosks (STK) for worker, driver, and visitor induction",
      "Group Training Systems (GTS) for collective safety assessments",
      "Environment Displays, LED message boards, and plant signage",
      "ERP Software, Payroll Management, and Warehouse Management Systems",
    ],
    image: "/images/about-manufacturing.jpg",
    featuredProducts: ["safety-training-kiosk", "erp-solutions", "payroll-solutions"],
  },
  {
    id: "government",
    name: "Government, Defense & PSUs",
    shortName: "Government",
    iconName: "building",
    summary:
      "Citizen-facing self-service kiosks, digital directories, smart lockers, and enterprise IT infrastructure supplied through compliant procurement channels.",
    verifiedContext:
      "Verified sector presence including government bodies, defense, police departments, and PSUs via GeM and competitive tenders.",
    solutions: [
      "Information Kiosks (ATINF) and citizen bill payment terminals",
      "Indoor & outdoor LED Video Walls and public digital notice boards",
      "Smart Digital Lockers and sanitary hygiene vending/incinerator units",
      "IT Infrastructure Management, web portals, and ISO-aligned hosting",
    ],
    image: "/images/hero-ecosystem.jpg",
    featuredProducts: ["information-kiosk", "led-video-wall", "digital-signage"],
  },
  {
    id: "healthcare",
    name: "Healthcare Institutions",
    shortName: "Healthcare",
    iconName: "heartPulse",
    summary:
      "Digital wayfinding, patient information kiosks, centralized notice boards, and hygiene automation enhancing visitor navigation and facility efficiency.",
    verifiedContext:
      "Healthcare is listed among the institutional sectors served by ADDsoft's hardware and digital solutions.",
    solutions: [
      "Interactive Information Kiosks & Digital Wayfinders",
      "Remote-managed AT-Signage boards for OPD and waiting areas",
      "Automatic Sanitary Napkin Vending Machines & Smoke-Controlled Incinerators",
      "Reliable IT infrastructure, thin clients, and All-in-One PCs",
    ],
    image: "/images/product-digital-signage.jpg",
    featuredProducts: ["information-kiosk", "digital-signage", "vending-machines"],
  },
  {
    id: "retail",
    name: "Retail & Commercial Spaces",
    shortName: "Retail",
    iconName: "shoppingBag",
    summary:
      "Captivating LED video walls, digital standees, self-ordering terminals, and automated vending enhancing customer engagement and checkout flow.",
    verifiedContext:
      "Supported by ADDsoft's digital signage, display hardware, vending, and retail self-service kiosk product lines.",
    solutions: [
      "Digital Standees, Interactive Panels, and Large Format Displays",
      "Indoor & Outdoor LED Video Walls for high-visibility brand messaging",
      "Self-Service Billing, Payment, and Wayfinding Kiosks",
      "Water Bottle & Snack Vending Machines for commercial concourses",
    ],
    image: "/images/product-led-wall.jpg",
    featuredProducts: ["led-video-wall", "restaurant-self-ordering-kiosk", "vending-machines"],
  },
  {
    id: "hospitality",
    name: "Hospitality & Food Service",
    shortName: "Hospitality",
    iconName: "utensils",
    summary:
      "Modern self-ordering kiosks, digital menu signage, and guest directory displays designed to streamline ordering and cut counter queues.",
    verifiedContext:
      "Supported by ADDsoft's dedicated Restaurant Self-Ordering Kiosk and AT-Signage digital display systems.",
    solutions: [
      "Restaurant Self-Ordering Kiosks with digital payment support",
      "Digital menu boards and promotional AT-Signage displays",
      "Interactive lobby directories and feedback kiosks",
      "Digital lockers and automated guest convenience vending",
    ],
    image: "/images/product-digital-signage.jpg",
    featuredProducts: ["restaurant-self-ordering-kiosk", "digital-signage", "information-kiosk"],
  },
];
