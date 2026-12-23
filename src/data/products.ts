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
    name: "Information Kiosk",
    modelCode: "ATINF",
    category: "Self-Service Kiosks",
    featured: true,
    layoutVariant: "hero",
    tagline: "Interactive touchscreen access for public, campus, and enterprise environments.",
    shortDescription:
      "Sleek ATINF touchscreen terminals enabling intuitive navigation, directories, status lookup, and self-service guidance.",
    overview:
      "ADDsoft's Information Kiosk (ATINF series) combines a powder-coated steel enclosure with intuitive capacitive touchscreen navigation so visitors, employees, and citizens can look up information, check statuses, locate facilities, and interact with digital portals without queuing at service desks.",
    image: "/images/product-info-kiosk.jpg",
    features: [
      "Interactive touchscreen interface designed for straightforward navigation",
      "Superior-grade powder-coated steel cabinet built for public spaces",
      "Supports directories, facility maps, status enquiry, and web portals",
      "Customizable branding, enclosure finish, and peripheral bays",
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
      "Engineered and fabricated in-house for durability",
    ],
    specifications: [
      { label: "Model Series", value: "ATINF", verified: true },
      { label: "Enclosure Material", value: "High-grade powder-coated steel cabinet", verified: true },
      { label: "Interaction Mode", value: "Interactive touchscreen interface", verified: true },
      { label: "Screen Size / Compute Config", value: "Custom-configured per project requirement (contact for datasheet)", verified: false },
      { label: "Optional Peripherals", value: "Configurable based on deployment needs", verified: false },
    ],
    relatedSlugs: ["bill-payment-kiosk", "digital-signage", "bfsi-kiosk"],
  },
  {
    slug: "railway-cms-kiosk",
    name: "Railway CMS & PNR Kiosk",
    modelCode: "CMS / PNR",
    category: "Self-Service Kiosks",
    featured: true,
    layoutVariant: "wide",
    tagline: "Mission-ready self-service terminals engineered for railway crew and passenger workflows.",
    shortDescription:
      "Crew Management System (CMS) kiosks with breath-analyzer options alongside PNR enquiry terminals built for Indian Railways operations.",
    overview:
      "Designed specifically for transportation and railway infrastructure, ADDsoft's Railway CMS Kiosks streamline crew operations—with options for integrated breath analyzers—while PNR Kiosks help passengers access journey and status details quickly inside busy station concourses.",
    image: "/images/product-railway-kiosk.jpg",
    features: [
      "Dedicated Crew Management System (CMS) workflow support",
      "Optional integrated breath analyzer configuration",
      "PNR enquiry terminal capabilities for passenger convenience",
      "Ruggedized powder-coated steel cabinet suitable for continuous station use",
    ],
    applications: [
      "Indian Railways crew lobbies and division headquarters",
      "Major railway station concourses and passenger halls",
      "Transport command and operations hubs",
    ],
    benefits: [
      "Accelerates crew sign-on/off and routine station enquiries",
      "Purpose-built by a verified supplier to the railway sector",
      "Backed by ADDsoft's pan-India support footprint",
    ],
    specifications: [
      { label: "Primary Domain", value: "Indian Railways / Ministry of Railways", verified: true },
      { label: "Variants", value: "Railway CMS Kiosk, Railway PNR Kiosk", verified: true },
      { label: "Breath Analyzer Support", value: "Available as integrated CMS variant", verified: true },
      { label: "Enclosure Finish", value: "Specialized powder-coated steel", verified: true },
      { label: "Detailed Electrical / I/O Ratings", value: "Available via official tender datasheet", verified: false },
    ],
    relatedSlugs: ["vending-machines", "safety-training-kiosk", "digital-signage"],
  },
  {
    slug: "led-video-wall",
    name: "LED Video Wall",
    modelCode: "Indoor / Outdoor",
    category: "Digital Displays & Signage",
    featured: true,
    layoutVariant: "hero",
    tagline: "High-impact seamless displays for command centers, transit hubs, and enterprise spaces.",
    shortDescription:
      "Indoor and outdoor LED video walls alongside large format displays, interactive panels, and Variable Message Displays (VMD).",
    overview:
      "ADDsoft's professional display portfolio spans Indoor LED Video Walls, Outdoor LED Video Walls, Large Format Displays, Environment Displays, Variable Message Displays (VMD), Smart TVs, and Interactive Panels—engineered to deliver crisp visual communication across corporate, industrial, and public venues.",
    image: "/images/product-led-wall.jpg",
    features: [
      "Indoor and outdoor LED video wall configurations",
      "Supports Variable Message Displays (VMD) and Environment Displays",
      "Interactive Panel and Large Format Display ecosystem options",
      "Compatible with centralized remote content management",
    ],
    applications: [
      "Executive lobbies, auditoriums, and boardrooms",
      "Command centers and operational dashboards",
      "Outdoor civic, transit, and retail brand canvases",
      "Manufacturing plant environmental and safety monitoring boards",
    ],
    benefits: [
      "Commanding visual presence at architectural scale",
      "Seamless pairing with ADDsoft AT-Signage software",
      "End-to-end supply, installation, and lifecycle support",
    ],
    specifications: [
      { label: "Product Variants", value: "Indoor LED Video Wall, Outdoor LED Video Wall", verified: true },
      { label: "Companion Displays", value: "Large Format, Interactive Panels, VMD, Environment Displays", verified: true },
      { label: "Pixel Pitch / Brightness / IP Rating", value: "Project-specific configuration (request datasheet)", verified: false },
    ],
    relatedSlugs: ["digital-signage", "information-kiosk", "safety-training-kiosk"],
  },
  {
    slug: "digital-signage",
    name: "Digital Signage (AT-Signage)",
    modelCode: "AT-Signage",
    category: "Digital Displays & Signage",
    featured: true,
    layoutVariant: "tall",
    tagline: "Centralized, remote-controlled visual communication across distributed locations.",
    shortDescription:
      "Multi-location signage covering digital notice boards, directories, wayfinders, FIDS, dashboards, and digital standees.",
    overview:
      "AT-Signage enables organizations to manage visual content remotely across single or multi-city screen networks—supporting images, videos, scrollable text tickers, and web/HTML layouts for notice boards, directories, wayfinders, Flight Information Display Systems (FIDS), integrated dashboards, and digital standees.",
    image: "/images/product-digital-signage.jpg",
    features: [
      "Remote-controlled multi-location content distribution",
      "Supports images, video, scrollable text, and HTML/web content",
      "Covers digital notice boards, directories, wayfinders, and standees",
      "Ready for integrated dashboards and FIDS deployments",
    ],
    applications: [
      "Corporate campuses, tech parks, and branch networks",
      "Airports, railway stations, and transit concourses",
      "Hospitals, educational campuses, and government buildings",
      "Retail showrooms and hospitality lobbies",
    ],
    benefits: [
      "Centralizes updates across dispersed screens without manual visits",
      "Eliminates recurring printing costs of static notice boards",
      "Delivers timely, dynamic visitor and staff communication",
    ],
    specifications: [
      { label: "Platform Name", value: "AT-Signage", verified: true },
      { label: "Supported Media Types", value: "Images, videos, scrollable text, HTML / web pages", verified: true },
      { label: "Display Formats", value: "Notice boards, directories, wayfinders, FIDS, standees", verified: true },
      { label: "Panel Size Options", value: "Configured per venue specification", verified: false },
    ],
    relatedSlugs: ["led-video-wall", "information-kiosk", "restaurant-self-ordering-kiosk"],
  },
  {
    slug: "safety-training-kiosk",
    name: "Safety Training Kiosk",
    modelCode: "STK / GTS",
    category: "Self-Service Kiosks",
    featured: true,
    layoutVariant: "standard",
    tagline: "Automated industrial safety induction, assessment, and permit compliance.",
    shortDescription:
      "STK and Group Training Systems (GTS) delivering customizable safety videos, quiz evaluations, and automated permit generation.",
    overview:
      "ADDsoft's Safety Training Kiosk (STK) automates employee, driver, contractor, and visitor safety inductions before facility entry. Featuring customizable training videos (such as fire safety and working at heights), integrated quiz evaluations, and automated permit/pass generation, it also offers variants equipped with breath analyzers, lockers, or PPE vending capabilities—complemented by the Group Training System (GTS) for classroom assessments.",
    image: "/images/product-safety-kiosk.jpg",
    features: [
      "Customizable induction video modules (fire safety, working at heights, etc.)",
      "Integrated quiz evaluation and automated safety permit/pass generation",
      "Optional variants with breath analyzer, locker, or PPE vending integration",
      "Companion Group Training System (GTS) for collective assessments",
    ],
    applications: [
      "Manufacturing plants and heavy industrial gates",
      "Logistics yards, depots, and driver onboarding hubs",
      "Energy, infrastructure, and warehouse campuses",
    ],
    benefits: [
      "Standardizes safety compliance across daily entrants and contractors",
      "Reduces manual trainer workload for repetitive inductions",
      "Creates structured digital assessment records",
    ],
    specifications: [
      { label: "Product Variants", value: "Safety Training Kiosk (STK), Group Training System (GTS)", verified: true },
      { label: "Core Workflow", value: "Video training → Quiz evaluation → Permit/pass generation", verified: true },
      { label: "Optional Modules", value: "Breath analyzer, lockers, PPE vending capabilities", verified: true },
      { label: "Language & LMS Integration", value: "Customized per plant requirement", verified: false },
    ],
    relatedSlugs: ["railway-cms-kiosk", "information-kiosk", "erp-solutions"],
  },
  {
    slug: "bill-payment-kiosk",
    name: "Bill Payment Kiosk",
    modelCode: "Self-Service",
    category: "Self-Service Kiosks",
    featured: true,
    layoutVariant: "standard",
    tagline: "Streamlined cash, card, and digital utility payment terminals for high-footfall venues.",
    shortDescription:
      "Self-service transaction terminals automating bill and service fee collections via cash, credit, or debit cards.",
    overview:
      "ADDsoft's Bill Payment Kiosks simplify recurring payment collections by allowing customers and citizens to settle bills or service charges independently using cash, credit, debit cards, or supported payment methods—reducing counter queues and easing repetitive administrative workloads.",
    image: "/images/product-bfsi-kiosk.jpg",
    features: [
      "Supports cash, credit, and debit card transaction workflows",
      "Self-service user journey minimizing counter dependency",
      "Powder-coated steel security housing fabricated in-house",
      "Customizable workflow integration with billing backends",
    ],
    applications: [
      "Municipal and utility bill collection centers",
      "Banking branches and financial service halls",
      "Telecom, campus, and hospital billing desks",
    ],
    benefits: [
      "Automates repetitive payment collections and reduces queues",
      "Extends payment convenience beyond standard counter hours",
      "Lowers manual cash-handling overhead",
    ],
    specifications: [
      { label: "Payment Modes", value: "Cash, credit/debit card, and supported digital options", verified: true },
      { label: "Enclosure Material", value: "High-grade powder-coated steel", verified: true },
      { label: "Peripheral Specifications", value: "Configured per payment gateway & bank mandate", verified: false },
    ],
    relatedSlugs: ["bfsi-kiosk", "information-kiosk", "restaurant-self-ordering-kiosk"],
  },
  {
    slug: "bfsi-kiosk",
    name: "BFSI Kiosk",
    modelCode: "Passbook / UPI",
    category: "Self-Service Kiosks",
    featured: true,
    layoutVariant: "wide",
    tagline: "Automated banking self-service including passbook printing and UPI coin dispensing.",
    shortDescription:
      "Passbook Printing Kiosks, UPI Coin Changers, and account/utility self-service interfaces engineered for banking halls.",
    overview:
      "Built for Banking, Financial Services, and Insurance (BFSI) institutions, ADDsoft's automated kiosks relieve routine teller workloads and cut branch wait times with dedicated solutions spanning Passbook Printing Kiosks, UPI Coin Changers, and account or utility payment interfaces.",
    image: "/images/product-bfsi-kiosk.jpg",
    features: [
      "Passbook Printing Kiosk capabilities for routine customer updates",
      "UPI Coin Changer variant for automated change dispensing",
      "Interfaces supporting account-opening and utility-payment flows",
      "Sturdy powder-coated steel cabinet suited for bank lobbies",
    ],
    applications: [
      "Retail bank branches and self-service lobbies",
      "Cooperative banks and regional financial institutions",
      "Insurance customer facilitation centers",
    ],
    benefits: [
      "Reduces routine counter load on branch tellers",
      "Shortens customer wait times for everyday banking tasks",
      "Customizable enclosure branding aligned with bank identity",
    ],
    specifications: [
      { label: "Verified Offerings", value: "Passbook Printing Kiosk, UPI Coin Changer", verified: true },
      { label: "Enclosure Construction", value: "Powder-coated high-grade steel", verified: true },
      { label: "Security & Integration Specs", value: "Provided upon bank technical tender enquiry", verified: false },
    ],
    relatedSlugs: ["bill-payment-kiosk", "information-kiosk", "digital-signage"],
  },
  {
    slug: "restaurant-self-ordering-kiosk",
    name: "Restaurant Self-Ordering Kiosk",
    modelCode: "Self-Order",
    category: "Self-Service Kiosks",
    featured: true,
    layoutVariant: "standard",
    tagline: "Modern touchscreen ordering and digital payment stations for QSR and retail dining.",
    shortDescription:
      "Self-service food and retail billing kiosks empowering guests to browse menus, place orders, pay digitally, and collect receipts.",
    overview:
      "Engineered for contemporary quick-service restaurants, food courts, and retail dining counters, ADDsoft's Self-Ordering Kiosk allows customers to browse visual menus independently, place customized orders, complete digital payments, and collect printed receipts—substantially reducing counter bottlenecks.",
    image: "/images/product-ordering-kiosk.jpg",
    features: [
      "Intuitive touchscreen menu browsing and order customization",
      "Integrated digital payment workflow and receipt collection",
      "Compact, refined steel enclosure tailored for dining spaces",
      "Adaptable for restaurant and retail self-service billing",
    ],
    applications: [
      "Quick-service restaurants (QSR) and cafes",
      "Corporate cafeterias and food courts",
      "Retail convenience and hospitality counters",
    ],
    benefits: [
      "Shortens customer wait times during peak dining hours",
      "Frees staff to focus on food preparation and hospitality",
      "Clean, consistent order capture reducing counter errors",
    ],
    specifications: [
      { label: "Core Workflow", value: "Browse menu → Place order → Digital payment → Receipt", verified: true },
      { label: "Enclosure Material", value: "Powder-coated steel cabinet", verified: true },
      { label: "POS Integration", value: "Configured per restaurant POS platform", verified: false },
    ],
    relatedSlugs: ["digital-signage", "bill-payment-kiosk", "vending-machines"],
  },
  {
    slug: "vending-machines",
    name: "Vending Machines & ATVMs",
    modelCode: "ATVM / Hygiene / Snacks",
    category: "Vending & Automation",
    featured: true,
    layoutVariant: "tall",
    tagline: "Automated dispensing for transit tickets, hygiene essentials, beverages, and snacks.",
    shortDescription:
      "Automatic Ticket Vending Machines (ATVM), Sanitary Napkin Vending Machines & Smoke-Controlled Incinerators, plus water and snack dispensers.",
    overview:
      "ADDsoft manufactures a comprehensive range of automated dispensing hardware—including Automatic Ticket Vending Machines (ATVMs) for railways, Automatic Sanitary Napkin Vending Machines paired with smoke-controlled incinerators, Water Bottle Vending Machines, and Snack Vending Machines.",
    image: "/images/product-vending.jpg",
    features: [
      "Automatic Ticket Vending Machine (ATVM) for high-volume ticketing",
      "Automatic Sanitary Napkin Vending Machine & Incinerator with Smoke Control Unit",
      "Water Bottle Vending Machine and Snacks Vending Machine options",
      "In-house steel cabinet fabrication and powder-coated finish",
    ],
    applications: [
      "Railway stations and urban transit concourses",
      "Educational institutions, offices, and hospitals",
      "Public restrooms, malls, and industrial campuses",
    ],
    benefits: [
      "Enables unattended 24×7 dispensing of essential items and tickets",
      "Supports workplace and public hygiene initiatives",
      "Durable steel engineering tailored for public-use longevity",
    ],
    specifications: [
      { label: "Verified Product Lines", value: "ATVM, Sanitary Napkin Vending & Incinerator, Water & Snack Vending", verified: true },
      { label: "Incinerator Safety Feature", value: "Integrated Smoke Control Unit", verified: true },
      { label: "Capacity & Coin/UPI Specs", value: "Model-specific (request official catalog sheet)", verified: false },
    ],
    relatedSlugs: ["railway-cms-kiosk", "safety-training-kiosk", "information-kiosk"],
  },
  {
    slug: "erp-solutions",
    name: "ERP & Warehouse Solutions",
    modelCode: "Enterprise Suite",
    category: "Enterprise Software",
    featured: true,
    layoutVariant: "wide",
    tagline: "Unified enterprise resource planning and warehouse management tailored to your operations.",
    shortDescription:
      "Scalable ERP Software and Warehouse Management tools connecting procurement, inventory, workflows, and operational reporting.",
    overview:
      "Beyond hardware systems, ADDsoft develops tailored enterprise software packages including ERP Software and Warehouse Management systems designed to unify business operations, streamline resource tracking, and deliver actionable visibility across growing organizations.",
    image: "/images/product-enterprise-software.jpg",
    features: [
      "Modular ERP software aligned with business workflows",
      "Dedicated Warehouse Management system capabilities",
      "Built for integration alongside enterprise IT infrastructure",
      "Backed by ADDsoft's ISO 9001:2015 software delivery standards",
    ],
    applications: [
      "Manufacturing and distribution enterprises",
      "Multi-location corporate and logistics organizations",
      "Businesses digitizing inventory and resource workflows",
    ],
    benefits: [
      "Replaces disconnected spreadsheets and siloed tools",
      "Adapts to specific organizational processes and approval chains",
      "Single partner for software, hosting, and ongoing support",
    ],
    specifications: [
      { label: "Suite Components", value: "ERP Software, Warehouse Management System", verified: true },
      { label: "Deployment Model", value: "Configured per client infrastructure & hosting preference", verified: false },
      { label: "Module Licensing", value: "Tailored quote based on user & workflow scope", verified: false },
    ],
    relatedSlugs: ["payroll-solutions", "safety-training-kiosk", "digital-signage"],
  },
  {
    slug: "payroll-solutions",
    name: "Payroll Solutions",
    modelCode: "HR & Payroll",
    category: "Enterprise Software",
    featured: true,
    layoutVariant: "standard",
    tagline: "Accurate, streamlined payroll management systems built for growing teams.",
    shortDescription:
      "Dedicated Payroll Management software simplifying workforce compensation workflows, records, and administrative reporting.",
    overview:
      "ADDsoft's Payroll Management System helps enterprises move beyond error-prone manual spreadsheets—providing structured, dependable software to organize employee payroll processing, maintain records, and align seamlessly with broader ERP operations.",
    image: "/images/product-enterprise-software.jpg",
    features: [
      "Structured payroll processing and employee record workflows",
      "Part of ADDsoft's enterprise software ecosystem alongside ERP",
      "Designed for dependability and ease of administrative use",
      "Customizable reporting based on organizational needs",
    ],
    applications: [
      "Corporate HR and finance departments",
      "Manufacturing plants and multi-site operations",
      "Institutional and service-sector employers",
    ],
    benefits: [
      "Reduces manual calculation effort and administrative friction",
      "Complements ERP and enterprise application environments",
      "Backed by dedicated implementation and support teams",
    ],
    specifications: [
      { label: "Category", value: "Enterprise Software — Payroll Management", verified: true },
      { label: "Ecosystem Compatibility", value: "Complements ADDsoft ERP & enterprise software", verified: true },
      { label: "Statutory Compliance Modules", value: "Confirmed during implementation scoping", verified: false },
    ],
    relatedSlugs: ["erp-solutions", "information-kiosk", "safety-training-kiosk"],
  },
  {
    slug: "digital-lockers-ehundi-racks",
    name: "Digital Lockers, e-Hundi & Racks",
    modelCode: "Specialized Systems",
    category: "Vending & Automation",
    featured: false,
    tagline: "Purpose-built smart enclosures, digital donation terminals, and network rack hardware.",
    shortDescription:
      "Smart Digital Lockers, Digital e-Hundi SaaS solutions, Wall-Mount Network Racks, and End-User Computing peripherals.",
    overview:
      "Extending ADDsoft's hardware manufacturing depth, this specialized portfolio covers automated Digital Lockers, Digital e-Hundi systems (supporting cashless offerings for institutions and temples), powder-coated Wall-Mount Network Enclosures/Racks, and End-User Computing hardware such as All-in-One PCs, Thin Clients, and UTS Thermal Printers.",
    image: "/images/about-manufacturing.jpg",
    features: [
      "Automated Digital Lockers for secure public and workplace storage",
      "Digital e-Hundi solutions for cashless institutional contributions",
      "Wall-Mount Network Racks and steel enclosures",
      "End-User Computing: All-in-One PCs, Thin Clients, Thermal Printers",
    ],
    applications: [
      "IT server closets, branches, and structured cabling sites",
      "Public facilities, temples, trusts, and transit concourses",
      "Industrial workplaces and educational campuses",
    ],
    benefits: [
      "In-house sheet-metal precision and powder-coated finish",
      "Unified procurement from an ISO-certified Indian manufacturer",
      "Customizable sizing and peripheral configurations",
    ],
    specifications: [
      { label: "Verified Product Lines", value: "Digital Lockers, Digital e-Hundi, Wall-Mount Racks, Thin Clients, AIO PCs, UTS Printers", verified: true },
      { label: "Enclosure Finish", value: "Superior-grade powder-coated steel", verified: true },
      { label: "Dimensions & Rack Units (U)", value: "Specified per project requirement", verified: false },
    ],
    relatedSlugs: ["vending-machines", "information-kiosk", "railway-cms-kiosk"],
  },
];

export function getProductBySlug(slug: string): ProductItem | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}
