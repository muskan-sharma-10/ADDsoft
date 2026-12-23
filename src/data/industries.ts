import type { IndustryItem } from "@/types";

export const INDUSTRIES: IndustryItem[] = [
  {
    id: "railways",
    index: "01",
    name: "Railways",
    shortName: "Railways",
    iconName: "train",
    summary:
      "Crew Management System (CMS) kiosks with breath analyzers, PNR enquiry terminals, Automatic Ticket Vending Machines (ATVM), thermal printers, and station display systems.",
    context:
      "Active supply domain serving Ministry of Railways requirements through IREPS and GeM.",
    solutions: [
      "Railway CMS Kiosks with integrated breath analyzer options",
      "Automatic Ticket Vending Machines (ATVM) & Railway PNR Kiosks",
      "Digital Notice Boards, Directories & Variable Message Displays",
      "Thermal Printers and ruggedized station enclosures",
    ],
    image: "/images/product-railway-kiosk.jpg",
    featuredProducts: ["railway-cms-kiosk", "automatic-ticket-vending-machine", "railway-pnr-kiosk"],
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
      "Trusted by banking and financial institutions including State Bank of India among listed clients.",
    solutions: [
      "Passbook Printing Kiosks and branch information terminals",
      "Bill Payment Kiosks and UPI Coin Changers",
      "Digital Notice Boards and branch queue signage",
      "End User Computing endpoints (All-in-One PCs, Thin Clients, Desktops)",
    ],
    image: "/images/product-bfsi-kiosk.jpg",
    featuredProducts: ["passbook-printing-kiosk", "upi-coin-changer", "bill-payment-kiosk"],
  },
  {
    id: "manufacturing",
    index: "03",
    name: "Manufacturing",
    shortName: "Manufacturing",
    iconName: "factory",
    summary:
      "Industrial safety compliance kiosks, group training systems, environment displays, ERP software, and warehouse management built for plant operations.",
    context:
      "Serving leading industrial manufacturers including Tata Steel, NALCO, Vedanta, Michelin, L&T, and Dalmia Bharat.",
    solutions: [
      "Safety Training Kiosks (STK / ASTK) for worker and driver induction",
      "Group Training Systems (GTS) for collective assessments",
      "Environment Displays & Online Data Monitoring Displays",
      "ERP Software, Warehouse Management, Payroll & Tools Keeper",
    ],
    image: "/assets/editorial/steel-fabrication.jpg",
    featuredProducts: ["safety-training-kiosk", "group-training-system", "erp-software"],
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
      "Information Kiosks (ATINF) and Bill Payment Kiosks",
      "Indoor & Outdoor LED Video Walls and Digital Notice Boards",
      "Luggage Lockers, Mobile Digital Lockers & Sanitary Vending Machines",
      "Infrastructure Services, Web Hosting & End User Computing",
    ],
    image: "/assets/editorial/led-wall-lobby.jpg",
    featuredProducts: ["information-kiosk-atinf", "indoor-led-video-wall", "digital-signage"],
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
      "Serving major healthcare institutions including AIIMS and Apollo Hospitals among listed clients.",
    solutions: [
      "Interactive Information Kiosks & Way Finders",
      "Digital Signage & Digital Directories for OPD and waiting areas",
      "Automatic Sanitary Vending Machines & Incinerators with Smoke Control Unit",
      "All-in-One PCs, Thin Clients & Desktop Computers",
    ],
    image: "/images/product-info-kiosk.jpg",
    featuredProducts: ["information-kiosk", "way-finder", "automatic-sanitary-vending-machine"],
  },
  {
    id: "retail",
    index: "06",
    name: "Retail",
    shortName: "Retail",
    iconName: "shoppingBag",
    summary:
      "Architectural LED displays, freestanding digital standees, self-billing terminals, and automated vending enhancing customer journeys.",
    context:
      "Supported by ADDsoft's display hardware, self-service billing, and vending product ecosystems.",
    solutions: [
      "Digital Standees, Smart TVs & Commercial Display Walls",
      "Indoor & Outdoor LED Video Walls",
      "Feedback Kiosks, Bill Payment Kiosks & Way Finders",
      "Water Bottle & Snacks Vending Machines",
    ],
    image: "/assets/editorial/signage-concourse.jpg",
    featuredProducts: ["digital-standee", "indoor-led-video-wall", "snacks-vending-machine"],
  },
  {
    id: "hospitality",
    index: "07",
    name: "Hospitality",
    shortName: "Hospitality",
    iconName: "utensils",
    summary:
      "Modern self-ordering kiosks, digital signage, and guest directory displays engineered to streamline ordering.",
    context:
      "Supported by dedicated Restaurant Self Ordering Kiosks and Digital Signage systems.",
    solutions: [
      "Restaurant Self Ordering Kiosks with digital payment support",
      "Digital Signage and Digital Standee displays",
      "Interactive lobby directories and Feedback Kiosks",
      "Mobile Charging Kiosks and Luggage Lockers",
    ],
    image: "/images/product-ordering-kiosk.jpg",
    featuredProducts: ["restaurant-self-ordering-kiosk", "digital-signage", "mobile-charging-kiosk"],
  },
];
