import type { ProductCategory, ProductItem } from "@/types";

/**
 * Complete official product categories matching https://www.addsofttech.com/products.html
 */
export const PRODUCT_CATEGORIES: ProductCategory[] = [
  "Self Service Kiosk",
  "Digital Signage",
  "BFSI",
  "Software",
  "End User Computing",
  "Vending Machines",
  "LED Display",
  "Other Products",
];

function makeProduct(
  item: Omit<ProductItem, "specifications" | "benefits" | "applications"> & {
    applications?: string[];
    benefits?: string[];
    specifications?: ProductItem["specifications"];
  }
): ProductItem {
  return {
    ...item,
    applications: item.applications || [
      "Enterprise and corporate facilities",
      "Government, PSU, and institutional premises",
      "High-footfall public and industrial environments",
    ],
    benefits: item.benefits || [
      "Designed and manufactured by ADDsoft Technologies",
      "In-house powder-coated steel engineering where hardware applies",
      "Supported across ADDsoft's 10-city Indian office network",
    ],
    specifications: item.specifications || [
      { label: "Category", value: item.category },
      { label: "Manufacturer", value: "ADDsoft Technologies Limited" },
      { label: "Configuration", value: "Detailed technical datasheet available from ADDsoft" },
    ],
  };
}

export const PRODUCTS: ProductItem[] = [
  // ======================== SELF SERVICE KIOSK ========================
  makeProduct({
    slug: "information-kiosk",
    index: "01",
    name: "Information Kiosk",
    category: "Self Service Kiosk",
    featured: true,
    tagline: "Interactive touchscreen access for public, campus, and enterprise spaces.",
    shortDescription:
      "Touchscreen self-service terminal enabling visitors and customers to access information, directories, and digital services independently.",
    overview:
      "ADDsoft's Information Kiosk delivers intuitive touchscreen access inside lobbies, campuses, hospitals, transit concourses, and public offices—reducing routine desk enquiries and improving visitor navigation.",
    image: "/images/product-info-kiosk.jpg",
    features: [
      "Interactive touchscreen interface for straightforward navigation",
      "Powder-coated steel cabinet built for public-space durability",
      "Customizable branding and enclosure layout",
    ],
    relatedSlugs: ["information-kiosk-atinf", "digital-directory", "bill-payment-kiosk"],
  }),
  makeProduct({
    slug: "information-kiosk-atinf",
    index: "02",
    name: "Information Kiosk (ATINF)",
    modelCode: "ATINF",
    category: "Self Service Kiosk",
    featured: false,
    tagline: "Standard ATINF model interactive information kiosk.",
    shortDescription:
      "ADDsoft's dedicated ATINF series touchscreen information kiosk designed for public and enterprise environments.",
    overview:
      "The ATINF Information Kiosk combines ADDsoft's in-house steel enclosure manufacturing with responsive touch navigation for status lookup, facility information, and self-service guidance.",
    image: "/images/product-info-kiosk.jpg",
    features: [
      "Dedicated ATINF series model architecture",
      "Interactive touchscreen navigation",
      "Powder-coated steel enclosure",
    ],
    specifications: [
      { label: "Model", value: "ATINF" },
      { label: "Category", value: "Self Service Kiosk" },
      { label: "Enclosure", value: "Powder-coated steel cabinet" },
    ],
    relatedSlugs: ["information-kiosk", "way-finder", "feedback-kiosk"],
  }),
  makeProduct({
    slug: "bill-payment-kiosk",
    index: "03",
    name: "Bill Payment Kiosk",
    category: "Self Service Kiosk",
    featured: true,
    tagline: "Unattended utility and service payment terminal.",
    shortDescription:
      "Self-service transaction terminal automating bill and service fee payments to reduce counter queues and overhead.",
    overview:
      "ADDsoft's Bill Payment Kiosk enables customers and citizens to pay bills or service fees independently via cash, card, or supported digital payment options—lowering repetitive counter workloads.",
    image: "/assets/products/self-service-kiosk.jpg",
    features: [
      "Supports cash, credit/debit card, and digital payment workflows",
      "Guided self-service journey minimizing counter dependency",
      "Durable steel security enclosure",
    ],
    relatedSlugs: ["passbook-printing-kiosk", "upi-coin-changer", "information-kiosk"],
  }),
  makeProduct({
    slug: "railway-cms-kiosk",
    index: "04",
    name: "Railway Crew Management System Kiosk",
    modelCode: "CMS",
    category: "Self Service Kiosk",
    featured: true,
    tagline: "Self-service crew management terminal for railway operations.",
    shortDescription:
      "Specialized Railway CMS Kiosk supporting crew workflows, touch interaction, and breath-analyzer integration options.",
    overview:
      "Engineered for the railway sector, ADDsoft's Railway Crew Management System (CMS) Kiosk streamlines crew check-ins and operational protocols with ruggedized steel housing and optional integrated breath analyzer support.",
    image: "/images/product-railway-kiosk.jpg",
    features: [
      "Dedicated Railway Crew Management System (CMS) workflows",
      "Integrated breath analyzer variant option",
      "Rugged powder-coated steel cabinet for station lobbies",
    ],
    applications: ["Railway crew lobbies", "Division headquarters", "Transport operations hubs"],
    relatedSlugs: ["railway-pnr-kiosk", "automatic-ticket-vending-machine", "safety-training-kiosk"],
  }),
  makeProduct({
    slug: "railway-pnr-kiosk",
    index: "05",
    name: "Railway PNR Kiosk",
    modelCode: "PNR",
    category: "Self Service Kiosk",
    featured: false,
    tagline: "Fast passenger PNR status enquiry terminal for stations.",
    shortDescription:
      "Dedicated self-service terminal helping rail passengers check PNR and journey details inside station concourses.",
    overview:
      "Designed for high-traffic railway stations, ADDsoft's Railway PNR Kiosk gives passengers rapid self-service access to PNR and journey information, relieving enquiry counters.",
    image: "/images/product-railway-kiosk.jpg",
    features: [
      "Simple touchscreen PNR lookup workflow",
      "Built for continuous station concourse operation",
      "Powder-coated steel protective housing",
    ],
    applications: ["Railway station concourses", "Passenger waiting halls"],
    relatedSlugs: ["railway-cms-kiosk", "automatic-ticket-vending-machine", "digital-signage"],
  }),
  makeProduct({
    slug: "mobile-charging-kiosk",
    index: "06",
    name: "Mobile Charging Kiosk",
    category: "Self Service Kiosk",
    featured: false,
    tagline: "Convenient device charging station for public venues.",
    shortDescription:
      "Self-service kiosk enabling visitors, travelers, and customers to charge mobile devices safely in public areas.",
    overview:
      "ADDsoft's Mobile Charging Kiosk adds visitor convenience inside railway stations, airports, hospitals, malls, and waiting lounges within a compact, powder-coated steel enclosure.",
    image: "/images/product-info-kiosk.jpg",
    features: [
      "Compact public-venue steel enclosure",
      "Multiple charging port bays configurable per requirement",
      "Optional branding or display panel integration",
    ],
    relatedSlugs: ["information-kiosk", "mobile-digital-locker", "digital-standee"],
  }),
  makeProduct({
    slug: "video-conference-kiosk",
    index: "07",
    name: "Video Conference Kiosk",
    category: "Self Service Kiosk",
    featured: false,
    tagline: "Integrated kiosk enclosure for remote consultations and assistance.",
    shortDescription:
      "Purpose-built video communication kiosk connecting remote citizens, customers, or staff face-to-face.",
    overview:
      "Combining display, audio/video integration, and a refined steel housing, the Video Conference Kiosk enables remote helpdesks, consultations, and institutional communications.",
    image: "/assets/editorial/signage-concourse.jpg",
    features: [
      "Integrated display, camera, and audio accommodation",
      "Sturdy powder-coated steel frame",
      "Suitable for remote helpdesk and institutional sites",
    ],
    relatedSlugs: ["information-kiosk", "feedback-kiosk", "digital-signage"],
  }),
  makeProduct({
    slug: "feedback-kiosk",
    index: "08",
    name: "Feedback Kiosk",
    category: "Self Service Kiosk",
    featured: false,
    tagline: "Instant customer and visitor sentiment capture terminal.",
    shortDescription:
      "Touchscreen feedback station helping organizations collect real-time visitor ratings and service responses.",
    overview:
      "ADDsoft's Feedback Kiosk makes capturing visitor satisfaction simple at service counters, hospitals, offices, retail stores, and public facilitation centers.",
    image: "/images/product-info-kiosk.jpg",
    features: [
      "Fast touchscreen survey and rating capture",
      "Compact freestanding or countertop steel housing",
      "Structured feedback recording support",
    ],
    relatedSlugs: ["information-kiosk", "restaurant-self-ordering-kiosk", "digital-directory"],
  }),
  makeProduct({
    slug: "safety-training-kiosk",
    index: "09",
    name: "Safety Training Kiosk",
    modelCode: "STK / ASTK",
    category: "Self Service Kiosk",
    featured: true,
    tagline: "Automated industrial safety induction, assessment, and permit generation.",
    shortDescription:
      "Multilingual audio-visual induction kiosks with quiz evaluation, permit generation, and optional breath-analyzer or PPE vending modules.",
    overview:
      "ADDsoft's Safety Training Kiosk (STK / ASTK) automates employee, contractor, driver, and visitor safety inductions before site entry—featuring Unicode multilingual support, audio-visual safety modules, quiz evaluations, and automated safety permit/certificate generation.",
    image: "/images/product-safety-kiosk.jpg",
    features: [
      "Multilingual Unicode support (English, Hindi, Odia, etc.)",
      "Audio-visual training modules and automated question-bank evaluation",
      "Automated safety permit/certificate generation",
      "Optional breath analyzer, locker, and PPE vending integration",
    ],
    applications: ["Manufacturing plants", "Logistics hubs & driver gates", "Industrial campuses"],
    relatedSlugs: ["group-training-system", "industrial-kiosk", "railway-cms-kiosk"],
  }),
  makeProduct({
    slug: "group-training-system",
    index: "10",
    name: "Group Training System",
    modelCode: "GTS",
    category: "Self Service Kiosk",
    featured: false,
    tagline: "Collective safety and induction assessment platform.",
    shortDescription:
      "Companion system enabling group-level industrial safety briefings, evaluations, and compliance tracking.",
    overview:
      "Designed to complement the standalone Safety Training Kiosk, ADDsoft's Group Training System (GTS) streamlines classroom-style collective safety induction and evaluation for multiple trainees simultaneously.",
    image: "/images/product-safety-kiosk.jpg",
    features: [
      "Supports collective group induction sessions",
      "Structured assessment and evaluation workflow",
      "Complements STK / ASTK installations",
    ],
    applications: ["Industrial training rooms", "Contractor onboarding centers"],
    relatedSlugs: ["safety-training-kiosk", "industrial-kiosk", "erp-software"],
  }),
  makeProduct({
    slug: "restaurant-self-ordering-kiosk",
    index: "11",
    name: "Restaurant Self Ordering Kiosk",
    category: "Self Service Kiosk",
    featured: true,
    tagline: "Touchscreen menu browsing, ordering, and digital payment terminal.",
    shortDescription:
      "Self-service food ordering kiosk letting guests browse menus, place orders, complete digital payments, and collect receipts.",
    overview:
      "Engineered for quick-service restaurants, cafes, food courts, and corporate cafeterias, ADDsoft's Restaurant Self Ordering Kiosk streamlines ordering and reduces counter wait times.",
    image: "/images/product-ordering-kiosk.jpg",
    features: [
      "Intuitive touchscreen menu browsing and order placement",
      "Digital payment workflow and receipt collection",
      "Slim matte powder-coated steel housing",
    ],
    applications: ["Quick-service restaurants & cafes", "Food courts & cafeterias", "Hospitality counters"],
    relatedSlugs: ["digital-signage", "bill-payment-kiosk", "snacks-vending-machine"],
  }),
  makeProduct({
    slug: "industrial-kiosk",
    index: "12",
    name: "Industrial Kiosk",
    category: "Self Service Kiosk",
    featured: false,
    tagline: "Ruggedized steel kiosk terminals for plant floors and industrial sites.",
    shortDescription:
      "Heavy-duty powder-coated industrial enclosures supporting factory-floor data entry, access, and workflow terminals.",
    overview:
      "Fabricated in-house for demanding plant and warehouse environments, ADDsoft's Industrial Kiosk delivers durable touchscreen interaction for production monitoring, worker self-service, and operational workflows.",
    image: "/assets/editorial/steel-fabrication.jpg",
    features: [
      "Heavy-duty in-house fabricated steel housing",
      "Specialized powder-coated protective finish",
      "Customizable peripheral integration",
    ],
    applications: ["Manufacturing floors", "Warehouses & logistics depots"],
    relatedSlugs: ["safety-training-kiosk", "tools-keeper", "environment-display"],
  }),

  // ======================== DIGITAL SIGNAGE ========================
  makeProduct({
    slug: "digital-signage",
    index: "13",
    name: "Digital Signage",
    category: "Digital Signage",
    featured: true,
    tagline: "Remotely managed multimedia content across single or multi-location screens.",
    shortDescription:
      "Centralized digital signage platform distributing video, imagery, scrollable text, and web/HTML content across distributed displays.",
    overview:
      "ADDsoft's Digital Signage solution enables organizations to schedule and distribute multimedia announcements remotely across campuses, branches, transit hubs, and corporate halls.",
    image: "/assets/editorial/signage-concourse.jpg",
    features: [
      "Remote-controlled multi-location content scheduling",
      "Supports video, imagery, motion graphics, scrollable text & HTML5",
      "Compatible with standees, directories, FIDS, and notice boards",
    ],
    relatedSlugs: ["digital-notice-board", "digital-standee", "fids"],
  }),
  makeProduct({
    slug: "digital-notice-board",
    index: "14",
    name: "Digital Notice Board",
    category: "Digital Signage",
    featured: false,
    tagline: "Dynamic electronic notice boards replacing static printed bulletins.",
    shortDescription:
      "Centralized digital display board for real-time circulars, notices, schedules, and institutional announcements.",
    overview:
      "Built for offices, universities, hospitals, banks, and government buildings, ADDsoft's Digital Notice Board enables instant updates without recurring printing costs.",
    image: "/assets/editorial/signage-concourse.jpg",
    features: [
      "Instant remote notice updates",
      "Multi-zone layout support",
      "Clean commercial display framing",
    ],
    relatedSlugs: ["digital-signage", "digital-directory", "integrated-dashboard"],
  }),
  makeProduct({
    slug: "digital-directory",
    index: "15",
    name: "Digital Directory",
    category: "Digital Signage",
    featured: false,
    tagline: "Clear lobby and campus tenant/department listings.",
    shortDescription:
      "Electronic directory displays organizing floors, departments, rooms, and contact guidance for visitors.",
    overview:
      "ADDsoft's Digital Directory modernizes reception and elevator lobbies with crisp, centrally editable building listings and visitor guidance.",
    image: "/assets/editorial/signage-concourse.jpg",
    features: [
      "Centrally updated floor and department listings",
      "Portrait or landscape display options",
      "Pairs with interactive Way Finder kiosks",
    ],
    relatedSlugs: ["way-finder", "digital-notice-board", "information-kiosk"],
  }),
  makeProduct({
    slug: "way-finder",
    index: "16",
    name: "Way Finder",
    category: "Digital Signage",
    featured: false,
    tagline: "Intuitive digital navigation for large campuses and public buildings.",
    shortDescription:
      "Interactive and display-based wayfinding solution guiding visitors cleanly through complex facilities.",
    overview:
      "Helping visitors orient themselves inside hospitals, transit concourses, malls, and campuses, ADDsoft's Way Finder pairs clear directional signage with optional touchscreen exploration.",
    image: "/images/product-info-kiosk.jpg",
    features: [
      "Clear spatial navigation and directional guidance",
      "Optional interactive touch mode",
      "Centralized content updates",
    ],
    relatedSlugs: ["digital-directory", "information-kiosk-atinf", "digital-standee"],
  }),
  makeProduct({
    slug: "integrated-dashboard",
    index: "17",
    name: "Integrated Dashboard",
    category: "Digital Signage",
    featured: false,
    tagline: "Live operational visibility on large-format corporate and plant displays.",
    shortDescription:
      "Centralized display dashboards bringing operational updates, schedules, and web feeds onto wall-mounted screens.",
    overview:
      "ADDsoft's Integrated Dashboard solution connects data feeds and HTML/web dashboards directly to managed commercial displays for control rooms, offices, and industrial floors.",
    image: "/assets/editorial/led-wall-lobby.jpg",
    features: [
      "Displays live web/HTML operational feeds",
      "Remote layout management",
      "Scales from lobby screens to video walls",
    ],
    relatedSlugs: ["online-data-monitoring-display", "indoor-led-video-wall", "digital-signage"],
  }),
  makeProduct({
    slug: "fids",
    index: "18",
    name: "Flight Information Display System (FIDS)",
    modelCode: "FIDS",
    category: "Digital Signage",
    featured: false,
    tagline: "Real-time passenger schedule and status displays for transit terminals.",
    shortDescription:
      "Centralized display system delivering live departure, arrival, gate, and announcement updates across terminal halls.",
    overview:
      "ADDsoft's FIDS platform drives dependable, centrally managed passenger schedule boards built for continuous operation inside airports and transit concourses.",
    image: "/assets/editorial/signage-concourse.jpg",
    features: [
      "Structured real-time arrival/departure display layouts",
      "Centralized multi-screen scheduling",
      "Continuous-operation commercial display hardware",
    ],
    applications: ["Airports & transit terminals", "Passenger waiting lounges"],
    relatedSlugs: ["digital-signage", "railway-pnr-kiosk", "indoor-led-video-wall"],
  }),
  makeProduct({
    slug: "digital-standee",
    index: "19",
    name: "Digital Standee",
    category: "Digital Signage",
    featured: false,
    tagline: "Freestanding commercial display totems for branding and infotainment.",
    shortDescription:
      "Sleek freestanding digital standees designed for lobbies, retail spaces, exhibitions, and corporate reception halls.",
    overview:
      "ADDsoft's Digital Standees combine slim commercial displays with precision powder-coated steel enclosures—ideal for internal communications, wayfinding, and point-of-sale messaging.",
    image: "/assets/editorial/signage-concourse.jpg",
    features: [
      "Freestanding slim-bezel display design",
      "Powder-coated steel floor chassis",
      "Compatible with remote digital signage software",
    ],
    relatedSlugs: ["digital-signage", "digital-directory", "led-video-wall"],
  }),

  // ======================== BFSI ========================
  makeProduct({
    slug: "passbook-printing-kiosk",
    index: "20",
    name: "Passbook Printing Kiosk",
    category: "BFSI",
    featured: true,
    tagline: "Automated bank passbook printing relieving routine branch counters.",
    shortDescription:
      "Self-service BFSI kiosk enabling bank customers to update passbooks independently with reduced wait times.",
    overview:
      "Built for Banking, Financial Services, and Insurance (BFSI) halls, ADDsoft's Passbook Printing Kiosk automates everyday passbook updates inside a secure, powder-coated steel enclosure.",
    image: "/images/product-bfsi-kiosk.jpg",
    features: [
      "Self-service passbook printing workflow",
      "Reduces routine counter workload on branch staff",
      "Durable steel cabinet styled for banking halls",
    ],
    applications: ["Retail bank branches", "Cooperative & regional banks"],
    relatedSlugs: ["upi-coin-changer", "bill-payment-kiosk", "information-kiosk"],
  }),
  makeProduct({
    slug: "upi-coin-changer",
    index: "21",
    name: "UPI Coin Changer",
    category: "BFSI",
    featured: false,
    tagline: "Automated digital-to-coin dispensing kiosk for banks and public venues.",
    shortDescription:
      "Self-service terminal supporting convenient automated coin dispensing integrated with UPI payment workflows.",
    overview:
      "ADDsoft's UPI Coin Changer simplifies coin access inside bank branches, transit halls, temples, and commercial spaces by pairing digital payment interaction with secure steel coin-dispensing hardware.",
    image: "/images/product-bfsi-kiosk.jpg",
    features: [
      "UPI-enabled automated coin dispensing",
      "Secure powder-coated steel cabinet",
      "Compact self-service lobby footprint",
    ],
    relatedSlugs: ["passbook-printing-kiosk", "bill-payment-kiosk", "digital-e-hundi"],
  }),

  // ======================== SOFTWARE ========================
  makeProduct({
    slug: "erp-software",
    index: "22",
    name: "ERP Software",
    category: "Software",
    featured: true,
    tagline: "Integrated enterprise resource planning software tailored to business workflows.",
    shortDescription:
      "Scalable ERP platform uniting core business processes, approvals, resource tracking, and management reporting.",
    overview:
      "ADDsoft's ERP Software helps enterprises streamline workflows across departments—reducing reliance on fragmented spreadsheets and connecting operational data in one reliable platform.",
    image: "/assets/editorial/software-studio.jpg",
    features: [
      "Modular business workflow architecture",
      "Centralized reporting and approval tracking",
      "Tailored integration with enterprise operations",
    ],
    relatedSlugs: ["payroll", "warehouse-management", "industrial-kiosk"],
  }),
  makeProduct({
    slug: "payroll",
    index: "23",
    name: "Payroll",
    category: "Software",
    featured: false,
    tagline: "Structured payroll management software for growing teams.",
    shortDescription:
      "Dedicated payroll software simplifying workforce compensation records, processing workflows, and reporting.",
    overview:
      "ADDsoft's Payroll Management system brings accuracy and consistency to recurring payroll administration and employee record management alongside the broader ERP suite.",
    image: "/assets/editorial/software-studio.jpg",
    features: [
      "Structured payroll workflows and record keeping",
      "Companion module to ADDsoft ERP Software",
      "Customizable administrative reporting",
    ],
    relatedSlugs: ["erp-software", "warehouse-management", "safety-training-kiosk"],
  }),
  makeProduct({
    slug: "warehouse-management",
    index: "24",
    name: "Warehouse Management",
    category: "Software",
    featured: false,
    tagline: "Software visibility across stock, movement, and warehouse workflows.",
    shortDescription:
      "Warehouse Management system organizing inventory records, tracking, and dispatch coordination.",
    overview:
      "Complementing ADDsoft's ERP platform, the Warehouse Management system gives manufacturing and distribution teams dependable visibility across stock handling and operational records.",
    image: "/assets/editorial/software-studio.jpg",
    features: [
      "Structured inventory and stock movement records",
      "Integrates alongside ERP and industrial workflows",
      "Designed for multi-site visibility",
    ],
    relatedSlugs: ["erp-software", "payroll", "industrial-kiosk"],
  }),

  // ======================== END USER COMPUTING ========================
  makeProduct({
    slug: "all-in-one-pc",
    index: "25",
    name: "All-in-One PC",
    category: "End User Computing",
    featured: false,
    tagline: "Space-saving integrated desktop computing for offices and service counters.",
    shortDescription:
      "All-in-One PC systems combining display and compute inside a clean desk footprint.",
    overview:
      "Part of ADDsoft's End User Computing portfolio, All-in-One PCs streamline workplace setups across corporate offices, banking desks, and institutional counters.",
    image: "/assets/editorial/software-studio.jpg",
    features: [
      "Compact integrated display-and-compute form factor",
      "Reduced cable clutter at service desks",
      "Supported through ADDsoft End User Computing services",
    ],
    relatedSlugs: ["desktop-computers", "thin-client", "thermal-printer"],
  }),
  makeProduct({
    slug: "thin-client",
    index: "26",
    name: "Thin Client",
    category: "End User Computing",
    featured: false,
    tagline: "Streamlined endpoint computing for centralized enterprise IT.",
    shortDescription:
      "Dependable thin client endpoints designed for centralized management, kiosks, and branch computing.",
    overview:
      "ADDsoft supplies thin client hardware supporting centralized IT infrastructure, branch desks, and specialized kiosk deployments such as Railway CMS terminals.",
    image: "/assets/editorial/software-studio.jpg",
    features: [
      "Ideal for centralized enterprise IT setups",
      "Compact footprint suitable for kiosks and counters",
      "Simplified endpoint upkeep",
    ],
    relatedSlugs: ["all-in-one-pc", "desktop-computers", "railway-cms-kiosk"],
  }),
  makeProduct({
    slug: "desktop-computers",
    index: "27",
    name: "Desktop Computers",
    category: "End User Computing",
    featured: false,
    tagline: "Reliable enterprise desktop workstations for institutional teams.",
    shortDescription:
      "Commercial desktop computers configured for everyday enterprise, PSU, and institutional workloads.",
    overview:
      "ADDsoft supplies and supports Desktop Computers as part of its End User Computing service line for offices, campuses, and government departments.",
    image: "/assets/editorial/software-studio.jpg",
    features: [
      "Configured for commercial and institutional operations",
      "Backed by ADDsoft endpoint provisioning support",
    ],
    relatedSlugs: ["all-in-one-pc", "thin-client", "thermal-printer"],
  }),
  makeProduct({
    slug: "thermal-printer",
    index: "28",
    name: "Thermal Printer",
    category: "End User Computing",
    featured: false,
    tagline: "Fast, low-maintenance printing for ticketing and self-service kiosks.",
    shortDescription:
      "Commercial and railway-ready thermal printers suited for receipts, tokens, permits, and ticket dispensing.",
    overview:
      "ADDsoft provides thermal printers integrated across kiosks, self-ordering terminals, safety induction permit printers, and railway ticketing setups.",
    image: "/images/product-railway-kiosk.jpg",
    features: [
      "Rapid receipt, ticket, and permit printing",
      "Integrates smoothly with kiosk and counter systems",
    ],
    relatedSlugs: ["automatic-ticket-vending-machine", "bill-payment-kiosk", "safety-training-kiosk"],
  }),

  // ======================== VENDING MACHINES ========================
  makeProduct({
    slug: "automatic-ticket-vending-machine",
    index: "29",
    name: "Automatic Ticket Vending Machine (ATVM)",
    modelCode: "ATVM",
    category: "Vending Machines",
    featured: true,
    tagline: "Unattended passenger ticketing built for railway and transit stations.",
    shortDescription:
      "Self-service Automatic Ticket Vending Machine reducing queues at staffed station booking counters.",
    overview:
      "ADDsoft manufactures and deploys Automatic Ticket Vending Machines (ATVMs) designed for continuous public use inside railway stations and high-volume transit concourses.",
    image: "/images/product-vending.jpg",
    features: [
      "Self-service transit ticketing workflow",
      "Powder-coated high-grade steel enclosure",
      "Supports peak-hour passenger throughput",
    ],
    applications: ["Railway stations", "Urban transit concourses"],
    relatedSlugs: ["railway-cms-kiosk", "railway-pnr-kiosk", "thermal-printer"],
  }),
  makeProduct({
    slug: "sanitary-napkin-incinerator",
    index: "30",
    name: "Sanitary Napkin Incinerator Machine with Smoke Control Unit",
    category: "Vending Machines",
    featured: false,
    tagline: "Hygienic disposal unit engineered with integrated smoke control.",
    shortDescription:
      "Sanitary napkin incinerator machine featuring a smoke control unit for safe indoor institutional restrooms.",
    overview:
      "Supporting public and workplace hygiene programs, ADDsoft's Sanitary Napkin Incinerator Machine pairs enclosed steel construction with an integrated Smoke Control Unit.",
    image: "/images/product-vending.jpg",
    features: [
      "Integrated Smoke Control Unit",
      "Powder-coated steel housing for restroom environments",
      "Designed to pair with Automatic Sanitary Vending Machines",
    ],
    applications: ["Schools & colleges", "Offices & hospitals", "Public restrooms"],
    relatedSlugs: ["automatic-sanitary-vending-machine", "water-bottle-vending-machine"],
  }),
  makeProduct({
    slug: "automatic-sanitary-vending-machine",
    index: "31",
    name: "Automatic Sanitary Vending Machine",
    category: "Vending Machines",
    featured: false,
    tagline: "Automated menstrual hygiene dispensing for institutions and campuses.",
    shortDescription:
      "Self-service sanitary napkin dispensing unit built for offices, schools, hospitals, and public washrooms.",
    overview:
      "ADDsoft's Automatic Sanitary Vending Machine enables discreet, round-the-clock dispensing inside institutional and public facilities, commonly paired with our smoke-controlled incinerator.",
    image: "/images/product-vending.jpg",
    features: [
      "Unattended automated dispensing",
      "Durable powder-coated steel wall/floor cabinet",
      "Pairs cleanly with the Sanitary Napkin Incinerator",
    ],
    relatedSlugs: ["sanitary-napkin-incinerator", "water-bottle-vending-machine", "snacks-vending-machine"],
  }),
  makeProduct({
    slug: "water-bottle-vending-machine",
    index: "32",
    name: "Water Bottle Vending Machine",
    category: "Vending Machines",
    featured: false,
    tagline: "Automated bottled-water dispensing for transit and commercial lounges.",
    shortDescription:
      "Self-service water bottle dispenser housed inside a clean powder-coated steel cabinet.",
    overview:
      "ADDsoft's Water Bottle Vending Machine delivers unattended beverage convenience across railway concourses, hospitals, offices, and commercial complexes.",
    image: "/images/product-vending.jpg",
    features: [
      "Automated unattended bottle dispensing",
      "In-house powder-coated steel frame",
      "Suitable for public transit and office lobbies",
    ],
    relatedSlugs: ["snacks-vending-machine", "automatic-ticket-vending-machine"],
  }),
  makeProduct({
    slug: "snacks-vending-machine",
    index: "33",
    name: "Snacks Vending Machine",
    category: "Vending Machines",
    featured: false,
    tagline: "Self-service snack dispensing for campuses, lounges, and workplaces.",
    shortDescription:
      "Automated glass-front snacks vending unit offering convenient unattended refreshments.",
    overview:
      "ADDsoft's Snacks Vending Machine serves offices, hospitals, transit lounges, and commercial spaces with durable steel construction and intuitive user selection.",
    image: "/images/product-vending.jpg",
    features: [
      "Clean illuminated product display",
      "Durable powder-coated steel chassis",
      "Simple user selection workflow",
    ],
    relatedSlugs: ["water-bottle-vending-machine", "restaurant-self-ordering-kiosk"],
  }),

  // ======================== LED DISPLAY ========================
  makeProduct({
    slug: "environment-display",
    index: "34",
    name: "Environment Display",
    category: "LED Display",
    featured: false,
    tagline: "Industrial and civic LED display boards for environmental parameters.",
    shortDescription:
      "Dedicated LED boards showing environmental readings, compliance metrics, and live site data.",
    overview:
      "Engineered for manufacturing plants, industrial campuses, and public areas, ADDsoft's Environment Display presents real-time environmental monitoring data clearly for workers and communities.",
    image: "/assets/editorial/led-wall-lobby.jpg",
    features: [
      "High-visibility LED data presentation",
      "Weather-appropriate enclosure fabrication options",
      "Supports integration with monitoring sensors",
    ],
    applications: ["Manufacturing plants", "Industrial campuses", "Civic public squares"],
    relatedSlugs: ["online-data-monitoring-display", "outdoor-led-video-wall", "industrial-kiosk"],
  }),
  makeProduct({
    slug: "online-data-monitoring-display",
    index: "35",
    name: "Online Data Monitoring Display",
    category: "LED Display",
    featured: false,
    tagline: "Real-time operational telemetry and compliance display boards.",
    shortDescription:
      "Connected LED display presenting live process, weather, hazard, or telemetry feeds.",
    overview:
      "ADDsoft's Online Data Monitoring Display connects live operational data streams to high-visibility LED boards for industrial process tracking, safety notices, and environmental reporting.",
    image: "/assets/editorial/led-wall-lobby.jpg",
    features: [
      "Live data feed connectivity",
      "High-visibility multi-line display options",
      "Supports industrial and civic monitoring",
    ],
    relatedSlugs: ["environment-display", "integrated-dashboard", "indoor-led-video-wall"],
  }),
  makeProduct({
    slug: "indoor-led-video-wall",
    index: "36",
    name: "Indoor LED Video Wall",
    modelCode: "ADD WALL-IN-P1.8",
    category: "LED Display",
    featured: true,
    tagline: "Seamless fine-pitch indoor SMD LED video walls for architectural interiors.",
    shortDescription:
      "High-resolution indoor LED video wall engineered for executive lobbies, boardrooms, auditoriums, and control rooms.",
    overview:
      "ADDsoft's Indoor LED Video Wall lineup—including the fine-pitch ADD WALL-IN-P1.8—delivers seamless visual clarity, wide viewing angles, and front-access maintenance inside contemporary corporate and command environments.",
    image: "/assets/editorial/led-wall-lobby.jpg",
    features: [
      "Fine-pitch SMD LED architecture (including ADD WALL-IN-P1.8)",
      "Front-access cabinet maintenance support",
      "Seamless modular sizing for architectural walls",
    ],
    specifications: [
      { label: "Featured Model", value: "ADD WALL-IN-P1.8" },
      { label: "Category", value: "LED Display — Indoor Video Wall" },
      { label: "Maintenance", value: "Front-access modular design" },
    ],
    relatedSlugs: ["outdoor-led-video-wall", "integrated-dashboard", "digital-signage"],
  }),
  makeProduct({
    slug: "outdoor-led-video-wall",
    index: "37",
    name: "Outdoor LED Video Wall",
    category: "LED Display",
    featured: false,
    tagline: "High-visibility outdoor LED displays for civic, transit, and commercial facades.",
    shortDescription:
      "Weather-resilient outdoor LED video wall systems delivering large-scale public communication.",
    overview:
      "Engineered for outdoor viewing clarity, ADDsoft's Outdoor LED Video Walls serve transit plazas, civic institutions, industrial campuses, and commercial venues.",
    image: "/assets/editorial/led-wall-lobby.jpg",
    features: [
      "Outdoor-grade visibility and enclosure construction",
      "Scalable modular panel configuration",
      "Pairs with centralized content control",
    ],
    relatedSlugs: ["indoor-led-video-wall", "environment-display", "digital-signage"],
  }),

  // ======================== OTHER PRODUCTS ========================
  makeProduct({
    slug: "smart-tv",
    index: "38",
    name: "Smart TV",
    category: "Other Products",
    featured: false,
    tagline: "Commercial-ready smart displays for meeting rooms and lounges.",
    shortDescription:
      "Smart display televisions complementing corporate meeting rooms, hospitality lounges, and digital signage networks.",
    overview:
      "ADDsoft supplies Smart TV units alongside its broader commercial display range including LED Monitors and Interactive Panels.",
    image: "/assets/editorial/led-wall-lobby.jpg",
    features: [
      "Suitable for corporate meeting spaces and lounges",
      "Complements digital signage installations",
    ],
    relatedSlugs: ["digital-signage", "indoor-led-video-wall"],
  }),
  makeProduct({
    slug: "luggage-locker",
    index: "39",
    name: "Luggage Locker",
    category: "Other Products",
    featured: false,
    tagline: "Automated steel storage lockers for transit hubs and public venues.",
    shortDescription:
      "Secure digital luggage locker systems fabricated from powder-coated steel for unattended public storage.",
    overview:
      "Built for railway stations, airports, retail venues, and public facilities, ADDsoft's Luggage Locker combines strong steel compartments with modern digital locking access.",
    image: "/assets/editorial/steel-fabrication.jpg",
    features: [
      "In-house powder-coated steel locker construction",
      "Digital access control options",
      "Configurable compartment sizing",
    ],
    relatedSlugs: ["mobile-digital-locker", "tools-keeper", "digital-e-hundi"],
  }),
  makeProduct({
    slug: "tools-keeper",
    index: "40",
    name: "Tools Keeper",
    category: "Other Products",
    featured: false,
    tagline: "Organized industrial steel storage for workplace tools and assets.",
    shortDescription:
      "Heavy-duty steel Tools Keeper cabinet built for manufacturing floors, workshops, and maintenance teams.",
    overview:
      "ADDsoft's Tools Keeper brings organized, durable steel storage to industrial plants, railway workshops, and maintenance facilities.",
    image: "/assets/editorial/steel-fabrication.jpg",
    features: [
      "Heavy-duty powder-coated steel enclosure",
      "Structured multi-compartment tool organization",
    ],
    relatedSlugs: ["industrial-kiosk", "luggage-locker", "mobile-digital-locker"],
  }),
  makeProduct({
    slug: "mobile-digital-locker",
    index: "41",
    name: "Mobile Digital Locker",
    category: "Other Products",
    featured: false,
    tagline: "Secure digital locker compartments for phones and personal items.",
    shortDescription:
      "Automated digital locker storing mobile phones and small valuables securely at plants, offices, and public venues.",
    overview:
      "Frequently deployed at restricted industrial gates, banks, examination halls, and institutional campuses, ADDsoft's Mobile Digital Locker keeps personal devices organized and protected.",
    image: "/assets/editorial/steel-fabrication.jpg",
    features: [
      "Multi-bay compact steel compartments",
      "Digital access management",
      "Optional integration near Safety Training Kiosks",
    ],
    relatedSlugs: ["luggage-locker", "mobile-charging-kiosk", "safety-training-kiosk"],
  }),
  makeProduct({
    slug: "digital-e-hundi",
    index: "42",
    name: "Digital e-Hundi",
    category: "Other Products",
    featured: false,
    tagline: "Cashless digital offering terminal for institutions and religious trusts.",
    shortDescription:
      "Modern self-service Digital e-Hundi system enabling transparent cashless contributions.",
    overview:
      "ADDsoft's Digital e-Hundi simplifies digital offerings and institutional contributions with a dedicated steel enclosure and seamless digital payment experience.",
    image: "/images/product-bfsi-kiosk.jpg",
    features: [
      "Cashless digital contribution workflow",
      "Powder-coated steel floor cabinet",
      "Designed for temples, trusts, and institutions",
    ],
    relatedSlugs: ["upi-coin-changer", "bill-payment-kiosk", "information-kiosk"],
  }),
];

export function getProductBySlug(slug: string): ProductItem | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}
