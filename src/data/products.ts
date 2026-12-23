import type { ProductCategory, ProductItem } from "@/types";

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  "Self-Service Kiosks",
  "Digital Displays & Signage",
  "Vending & Automation",
  "Enterprise Software",
];

export const PRODUCTS: ProductItem[] = [
  {
    slug: "information-kiosk",
    index: "01",
    name: "Information Kiosks",
    modelCode: "ATINF",
    category: "Self-Service Kiosks",
    featured: true,
    tagline: "Interactive touchscreen access for public, campus, and enterprise environments.",
    shortDescription:
      "Powder-coated steel terminals designed for intuitive navigation, directories, status lookup, and visitor self-service.",
    overview:
      "ADDsoft's Information Kiosk (ATINF series) combines a precision powder-coated steel enclosure with intuitive capacitive touchscreen navigation so visitors, employees, and citizens can look up information, locate facilities, and access digital services without queuing at counters.",
    image: "/images/product-info-kiosk.jpg",
    features: [
      "Interactive touchscreen interface designed for effortless navigation",
      "Superior-grade powder-coated steel cabinet built for public spaces",
      "Supports directories, facility maps, status enquiry, and web portals",
      "Customizable branding, finish, and peripheral bays",
    ],
    applications: [
      "Corporate lobbies and institutional campuses",
      "Government offices and citizen facilitation centers",
      "Hospitals, clinics, and diagnostic waiting halls",
      "Railway stations, retail malls, and hospitality venues",
    ],
    benefits: [
      "Reduces repetitive desk enquiries and visitor wait times",
      "Delivers consistent, always-available self-service access",
      "Engineered and fabricated in-house for long-term durability",
    ],
    specifications: [
      { label: "Model Series", value: "ATINF" },
      { label: "Enclosure Material", value: "High-grade powder-coated steel cabinet" },
      { label: "Interaction Mode", value: "Interactive capacitive touchscreen" },
      { label: "Configuration", value: "Custom display sizes and peripheral options per project" },
    ],
    relatedSlugs: ["railway-cms-kiosk", "digital-signage", "bfsi-kiosk"],
  },
  {
    slug: "railway-cms-kiosk",
    index: "02",
    name: "Railway CMS & PNR Kiosks",
    modelCode: "CMS / PNR",
    category: "Self-Service Kiosks",
    featured: true,
    tagline: "Purpose-built self-service terminals for railway crew and passenger workflows.",
    shortDescription:
      "Crew Management System (CMS) kiosks with breath-analyzer integration alongside PNR enquiry terminals for station concourses.",
    overview:
      "Engineered specifically for railway and transportation operations, ADDsoft's Railway CMS Kiosks streamline crew sign-on/off and safety screening with integrated breath-analyzer options, while PNR Kiosks give passengers fast journey and status lookups.",
    image: "/images/product-railway-kiosk.jpg",
    features: [
      "Dedicated Crew Management System (CMS) workflow support",
      "Optional integrated breath analyzer configuration",
      "PNR enquiry terminal capabilities for passenger convenience",
      "Ruggedized powder-coated steel enclosure for continuous station use",
    ],
    applications: [
      "Indian Railways crew lobbies and division headquarters",
      "Railway station concourses and passenger halls",
      "Transport operations and control hubs",
    ],
    benefits: [
      "Accelerates crew sign-on/off and routine station enquiries",
      "Built by a verified supplier to the railway sector",
      "Supported across ADDsoft's pan-India office network",
    ],
    specifications: [
      { label: "Primary Domain", value: "Indian Railways / Ministry of Railways" },
      { label: "Variants", value: "Railway CMS Kiosk, Railway PNR Kiosk" },
      { label: "Safety Module", value: "Integrated breath analyzer option" },
      { label: "Enclosure Finish", value: "Specialized powder-coated steel" },
    ],
    relatedSlugs: ["vending-machines", "safety-training-kiosk", "digital-signage"],
  },
  {
    slug: "safety-training-kiosk",
    index: "03",
    name: "Safety Training Kiosks",
    modelCode: "STK / ASTK / GTS",
    category: "Self-Service Kiosks",
    featured: true,
    tagline: "Automated industrial safety induction, evaluation, and permit generation.",
    shortDescription:
      "Multilingual audio-visual induction kiosks with quiz assessments, permit printing, and optional breath-analyzer or PPE vending modules.",
    overview:
      "ADDsoft's Safety Training Kiosk (STK / ASTK) automates employee, driver, contractor, and visitor inductions before plant entry. Featuring multilingual Unicode support, customizable safety video modules, automated quiz evaluations, and permit generation, it pairs seamlessly with the Group Training System (GTS).",
    image: "/images/product-safety-kiosk.jpg",
    features: [
      "Multilingual support (Unicode-compliant, e.g., English, Hindi, Odia)",
      "Customizable audio-visual modules covering industrial safety",
      "Integrated quiz evaluation and automated safety permit generation",
      "Optional variants with breath analyzers, lockers, or PPE vending",
    ],
    applications: [
      "Manufacturing plants and heavy industrial gates",
      "Logistics yards, depots, and driver onboarding hubs",
      "Energy, metals, and infrastructure campuses",
    ],
    benefits: [
      "Standardizes safety compliance across daily entrants",
      "Reduces manual trainer load on repetitive inductions",
      "Maintains structured digital assessment records",
    ],
    specifications: [
      { label: "Product Family", value: "STK / ASTK & Group Training System (GTS)" },
      { label: "Language Support", value: "Multilingual Unicode-compliant interface" },
      { label: "Core Workflow", value: "Video module → Quiz assessment → Permit generation" },
      { label: "Optional Variants", value: "Breath analyzer, lockers, PPE vending" },
    ],
    relatedSlugs: ["railway-cms-kiosk", "information-kiosk", "erp-solutions"],
  },
  {
    slug: "bfsi-kiosk",
    index: "04",
    name: "BFSI Kiosks",
    modelCode: "Passbook / UPI",
    category: "Self-Service Kiosks",
    featured: true,
    tagline: "Automated self-service terminals engineered for modern banking halls.",
    shortDescription:
      "Passbook Printing Kiosks, UPI Coin Changers, and account or utility interfaces that shorten branch wait times.",
    overview:
      "Designed for Banking, Financial Services, and Insurance (BFSI) institutions, ADDsoft's automated kiosks relieve routine teller workloads with dedicated Passbook Printing Kiosks, UPI Coin Changers, and intuitive self-service transaction interfaces.",
    image: "/images/product-bfsi-kiosk.jpg",
    features: [
      "Passbook Printing Kiosk capabilities for routine updates",
      "UPI Coin Changer variant for automated dispensing",
      "Interfaces supporting account and utility payment workflows",
      "Durable steel cabinet styled for contemporary bank lobbies",
    ],
    applications: [
      "Retail bank branches and self-service lobbies",
      "Cooperative banks and regional financial institutions",
      "Insurance customer facilitation centers",
    ],
    benefits: [
      "Reduces routine counter workload for branch staff",
      "Shortens customer queues for everyday banking tasks",
      "Customizable finish and enclosure branding",
    ],
    specifications: [
      { label: "Verified Offerings", value: "Passbook Printing Kiosk, UPI Coin Changer" },
      { label: "Enclosure Construction", value: "Powder-coated high-grade steel" },
      { label: "Integration", value: "Tailored to bank software and hardware mandates" },
    ],
    relatedSlugs: ["bill-payment-kiosk", "information-kiosk", "digital-signage"],
  },
  {
    slug: "bill-payment-kiosk",
    index: "05",
    name: "Bill Payment Kiosks",
    modelCode: "Self-Service",
    category: "Self-Service Kiosks",
    featured: true,
    tagline: "Streamlined cash, card, and digital payment terminals for high-footfall venues.",
    shortDescription:
      "Unattended transaction kiosks automating utility bills, fees, and service collections with reduced counter queues.",
    overview:
      "ADDsoft's Bill Payment Kiosks allow citizens and customers to settle bills or service fees independently using cash, credit, debit cards, or supported digital payment options—lowering overhead while extending service availability.",
    image: "/assets/products/self-service-kiosk.jpg",
    features: [
      "Supports cash, credit, debit card, and digital workflows",
      "Guided self-service flow minimizing counter dependency",
      "In-house powder-coated steel security housing",
      "Adaptable integration with billing platforms",
    ],
    applications: [
      "Municipal and utility bill collection centers",
      "Banking branches and financial service halls",
      "Campus, telecom, and hospital billing desks",
    ],
    benefits: [
      "Automates repetitive payment collections",
      "Reduces waiting lines during peak collection cycles",
      "Lowers manual cash-handling overhead",
    ],
    specifications: [
      { label: "Payment Modes", value: "Cash, credit/debit card, supported digital methods" },
      { label: "Enclosure Material", value: "High-grade powder-coated steel" },
      { label: "Peripheral Setup", value: "Configured per deployment scope" },
    ],
    relatedSlugs: ["bfsi-kiosk", "information-kiosk", "restaurant-self-ordering-kiosk"],
  },
  {
    slug: "restaurant-self-ordering-kiosk",
    index: "06",
    name: "Restaurant Self-Ordering Kiosks",
    modelCode: "Self-Order",
    category: "Self-Service Kiosks",
    featured: true,
    tagline: "Minimal touchscreen ordering and digital payment stations for QSR and retail.",
    shortDescription:
      "Self-service dining and retail billing kiosks letting guests browse menus, customize orders, pay digitally, and collect receipts.",
    overview:
      "Built for quick-service restaurants, food courts, and modern retail spaces, ADDsoft's Self-Ordering Kiosk empowers guests to browse menus independently, place accurate orders, complete digital payments, and print receipts—significantly cutting counter wait times.",
    image: "/images/product-ordering-kiosk.jpg",
    features: [
      "Intuitive touchscreen menu browsing and customization",
      "Integrated contactless payment workflow and receipt printer",
      "Slim matte steel enclosure designed for contemporary interiors",
      "Adaptable for food-service and retail billing flows",
    ],
    applications: [
      "Quick-service restaurants (QSR) and cafes",
      "Corporate cafeterias and food courts",
      "Retail convenience and hospitality counters",
    ],
    benefits: [
      "Accelerates throughput during peak dining hours",
      "Frees staff for food preparation and hospitality",
      "Minimizes manual order-capture errors",
    ],
    specifications: [
      { label: "Core Workflow", value: "Menu → Customize → Digital payment → Receipt" },
      { label: "Enclosure Material", value: "Powder-coated steel cabinet" },
      { label: "POS Compatibility", value: "Integrated per client POS platform" },
    ],
    relatedSlugs: ["digital-signage", "bill-payment-kiosk", "vending-machines"],
  },
  {
    slug: "led-video-wall",
    index: "07",
    name: "LED Video Walls",
    modelCode: "ADD WALL-IN-P1.8",
    category: "Digital Displays & Signage",
    featured: true,
    tagline: "Seamless architectural fine-pitch LED displays for lobbies, command centers, and facades.",
    shortDescription:
      "Indoor and outdoor full-color SMD LED video walls, large format displays, interactive panels, and Variable Message Displays.",
    overview:
      "ADDsoft's display portfolio features fine-pitch indoor LED video walls (including the ADD WALL-IN-P1.8 series with front-access maintenance), outdoor LED video walls, environment displays, Variable Message Displays (VMD), and interactive panels built for continuous operation.",
    image: "/assets/editorial/led-wall-lobby.jpg",
    features: [
      "Fine-pitch indoor SMD LED walls including ADD WALL-IN-P1.8",
      "Outdoor LED video wall and Variable Message Display (VMD) systems",
      "Front-access maintenance support for architectural wall installs",
      "Engineered alongside interactive panels and commercial monitors",
    ],
    applications: [
      "Executive lobbies, auditoriums, and boardrooms",
      "Control rooms and command dashboards",
      "Outdoor transit, civic, and commercial installations",
      "Industrial environment and safety monitoring boards",
    ],
    benefits: [
      "Seamless visual scale integrated into architectural spaces",
      "High refresh rates and wide viewing angles",
      "Unified pairing with AT-Signage management",
    ],
    specifications: [
      { label: "Featured Model", value: "ADD WALL-IN-P1.8 (Indoor fine-pitch SMD)" },
      { label: "Lineup", value: "Indoor & Outdoor LED Walls, VMD, Environment Displays" },
      { label: "Maintenance", value: "Front-access modular cabinet design (indoor series)" },
      { label: "Sizing", value: "Custom architectural dimensions per project" },
    ],
    relatedSlugs: ["digital-signage", "information-kiosk", "safety-training-kiosk"],
  },
  {
    slug: "digital-signage",
    index: "08",
    name: "Digital Signage",
    modelCode: "AT-Signage",
    category: "Digital Displays & Signage",
    featured: true,
    tagline: "Centralized, remote-controlled visual communication across distributed spaces.",
    shortDescription:
      "Multi-location signage covering digital notice boards, directories, wayfinders, FIDS, dashboards, and slim digital standees.",
    overview:
      "AT-Signage manages multimedia content remotely across single or multi-city display networks—supporting videos, motion graphics, images, scrollable tickers, and HTML5/web dashboards across notice boards, directories, wayfinders, FIDS, and 32\"–84\" digital standees.",
    image: "/assets/editorial/signage-concourse.jpg",
    features: [
      "Remote-controlled multi-location content scheduling",
      "Supports video, imagery, scrollable text, and HTML5/web layouts",
      "Covers notice boards, directories, wayfinders, FIDS, and standees",
      "Slim bezel-less standee configurations from 32\" to 84\"",
    ],
    applications: [
      "Corporate campuses and multi-branch enterprises",
      "Airports, railway stations, and transit halls",
      "Hospitals, educational campuses, and government buildings",
      "Retail showrooms and hospitality lobbies",
    ],
    benefits: [
      "Centralizes updates across dispersed screens",
      "Eliminates recurring print costs of static signage",
      "Delivers timely, real-time visitor communication",
    ],
    specifications: [
      { label: "Software Platform", value: "AT-Signage" },
      { label: "Media Support", value: "Video, imagery, motion graphics, scrollable text, HTML5" },
      { label: "Standee Range", value: "32\" to 84\" commercial display formats" },
      { label: "Control", value: "Schedule-based centralized administration" },
    ],
    relatedSlugs: ["led-video-wall", "information-kiosk", "restaurant-self-ordering-kiosk"],
  },
  {
    slug: "vending-machines",
    index: "09",
    name: "Vending Machines",
    modelCode: "ATVM / Hygiene / Retail",
    category: "Vending & Automation",
    featured: true,
    tagline: "Automated dispensing for transit tickets, hygiene essentials, water, and snacks.",
    shortDescription:
      "Automatic Ticket Vending Machines (ATVM), Sanitary Napkin Vending & Smoke-Controlled Incinerators, plus water and snack units.",
    overview:
      "ADDsoft manufactures automated dispensing hardware engineered for unattended public operation—including railway ATVMs, Automatic Sanitary Napkin Vending Machines paired with smoke-controlled incinerators, Water Bottle Vending Machines, and Snack Vending Machines.",
    image: "/images/product-vending.jpg",
    features: [
      "Automatic Ticket Vending Machine (ATVM) for high-volume transit",
      "Sanitary Napkin Vending Machine & Incinerator with Smoke Control Unit",
      "Water Bottle and Snack Vending Machine options",
      "In-house steel cabinet fabrication and powder-coated finish",
    ],
    applications: [
      "Railway stations and urban transit concourses",
      "Educational institutions, offices, and hospitals",
      "Public restrooms, malls, and industrial campuses",
    ],
    benefits: [
      "Enables unattended round-the-clock dispensing",
      "Supports workplace and public hygiene infrastructure",
      "Durable steel engineering for high-traffic sites",
    ],
    specifications: [
      { label: "Product Range", value: "ATVM, Sanitary Vending & Incinerator, Water & Snack Vending" },
      { label: "Incinerator Safety", value: "Integrated Smoke Control Unit" },
      { label: "Construction", value: "Powder-coated high-grade steel enclosure" },
    ],
    relatedSlugs: ["railway-cms-kiosk", "safety-training-kiosk", "information-kiosk"],
  },
  {
    slug: "erp-solutions",
    index: "10",
    name: "ERP & Payroll Solutions",
    modelCode: "Enterprise Suite",
    category: "Enterprise Software",
    featured: true,
    tagline: "Unified ERP, Warehouse Management, and Payroll software tailored to enterprise operations.",
    shortDescription:
      "Scalable business software connecting procurement, inventory, warehouse workflows, and workforce payroll administration.",
    overview:
      "Alongside physical hardware, ADDsoft engineers enterprise software packages including ERP Software, Warehouse Management Systems, and Payroll Management Systems—helping organizations replace fragmented spreadsheets with dependable, unified platforms.",
    image: "/assets/editorial/software-studio.jpg",
    features: [
      "Modular ERP workflows aligned with organizational processes",
      "Warehouse Management capabilities for inventory visibility",
      "Structured Payroll Management and employee record handling",
      "Delivered under ISO 9001:2015 software quality standards",
    ],
    applications: [
      "Manufacturing and distribution enterprises",
      "Multi-location corporate and logistics teams",
      "HR and finance administration departments",
    ],
    benefits: [
      "Replaces disconnected spreadsheets and siloed tools",
      "Single partner for software, hosting, and ongoing support",
      "Customizable reporting tailored to internal approvals",
    ],
    specifications: [
      { label: "Suite Components", value: "ERP Software, Warehouse Management, Payroll Management" },
      { label: "Quality Framework", value: "ISO 9001:2015 aligned software delivery" },
      { label: "Deployment", value: "Configured per client infrastructure preference" },
    ],
    relatedSlugs: ["safety-training-kiosk", "information-kiosk", "digital-signage"],
  },
  {
    slug: "payroll-solutions",
    index: "11",
    name: "Payroll Solutions",
    modelCode: "HR & Payroll",
    category: "Enterprise Software",
    featured: false,
    tagline: "Dependable payroll management systems for structured workforce administration.",
    shortDescription:
      "Dedicated Payroll Management software simplifying compensation workflows, records, and reporting.",
    overview:
      "ADDsoft's Payroll Management System provides structured, reliable software for managing employee compensation workflows, maintaining records, and integrating naturally alongside broader ERP environments.",
    image: "/assets/editorial/software-studio.jpg",
    features: [
      "Structured payroll processing and employee record workflows",
      "Integrated companion to ADDsoft ERP software",
      "Customizable reporting for finance and HR teams",
    ],
    applications: [
      "Corporate HR and finance departments",
      "Manufacturing plants and multi-site operations",
      "Institutional employers",
    ],
    benefits: [
      "Reduces manual calculation effort",
      "Complements broader enterprise software infrastructure",
      "Supported by dedicated implementation teams",
    ],
    specifications: [
      { label: "Category", value: "Enterprise Software — Payroll Management" },
      { label: "Ecosystem", value: "Compatible with ADDsoft ERP & Warehouse suite" },
    ],
    relatedSlugs: ["erp-solutions", "information-kiosk", "safety-training-kiosk"],
  },
  {
    slug: "digital-lockers-ehundi-racks",
    index: "12",
    name: "Digital Lockers, e-Hundi & Racks",
    modelCode: "Specialized Systems",
    category: "Vending & Automation",
    featured: false,
    tagline: "Smart steel enclosures, digital offering terminals, and network rack hardware.",
    shortDescription:
      "Automated Digital Lockers, Digital e-Hundi SaaS solutions, Wall-Mount Network Racks, and End-User Computing peripherals.",
    overview:
      "Completing ADDsoft's manufacturing portfolio, this line spans automated Digital Lockers, Digital e-Hundi systems for cashless institutional offerings, powder-coated Wall-Mount Network Racks, All-in-One PCs, Thin Clients, and UTS Thermal Printers.",
    image: "/assets/editorial/steel-fabrication.jpg",
    features: [
      "Automated Digital Lockers for secure public and workplace storage",
      "Digital e-Hundi solutions for cashless institutional contributions",
      "Wall-Mount Network Racks and steel enclosures",
      "End-User Computing: All-in-One PCs, Thin Clients, UTS Thermal Printers",
    ],
    applications: [
      "IT server closets, branches, and structured cabling sites",
      "Public facilities, temples, trusts, and transit concourses",
      "Industrial workplaces and educational campuses",
    ],
    benefits: [
      "In-house sheet-metal precision and powder-coated finish",
      "Unified sourcing from an ISO-certified manufacturer",
      "Customizable sizing and peripheral configurations",
    ],
    specifications: [
      { label: "Product Lines", value: "Digital Lockers, e-Hundi, Wall-Mount Racks, Thin Clients, AIO PCs, UTS Printers" },
      { label: "Enclosure Finish", value: "Superior-grade powder-coated steel" },
    ],
    relatedSlugs: ["vending-machines", "information-kiosk", "railway-cms-kiosk"],
  },
];

export function getProductBySlug(slug: string): ProductItem | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}
