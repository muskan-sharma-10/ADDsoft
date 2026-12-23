import type { ServiceItem } from "@/types";

export const SERVICES: ServiceItem[] = [
  {
    slug: "application-development",
    index: "01",
    title: "Application Development",
    shortTitle: "Application Dev",
    category: "Software & Digital Engineering",
    iconName: "code",
    summary:
      "Robust enterprise software, embedded kiosk interfaces, and mobile applications engineered around real operational workflows.",
    overview:
      "ADDsoft Technologies builds dependable enterprise applications, custom kiosk software, mobile platforms, and business systems designed to integrate smoothly with hardware terminals and organizational infrastructure.",
    image: "/assets/editorial/software-studio.jpg",
    capabilities: [
      "Custom enterprise software and line-of-business systems",
      "Mobile application engineering for field and customer workflows",
      "Embedded and interactive touchscreen kiosk applications",
      "ERP, Payroll, and Warehouse Management platform tailoring",
    ],
    deliverables: [
      "Requirements discovery & technical architecture",
      "Full-cycle engineering & quality assurance",
      "Deployment, documentation, and operational handover",
    ],
    benefits: [
      "Built around distinct business processes rather than rigid templates",
      "Unified alignment between software UX and steel hardware terminals",
      "Quality-managed delivery under ISO 9001:2015",
    ],
    relatedSlugs: ["web-development", "iot-solutions", "technology-consulting"],
  },
  {
    slug: "it-infrastructure-services",
    index: "02",
    title: "IT Infrastructure Services",
    shortTitle: "IT Infrastructure",
    category: "Enterprise Systems",
    iconName: "server",
    summary:
      "Design, build, run, and agile management of resilient enterprise IT infrastructure engineered for continuous reliability.",
    overview:
      "ADDsoft delivers end-to-end IT infrastructure services spanning architecture design, deployment, monitoring, and ongoing lifecycle operations—aligned with disciplined service and security standards.",
    image: "/images/about-manufacturing.jpg",
    capabilities: [
      "Infrastructure architecture design, build, and rollout",
      "Agile day-to-day infrastructure operations and monitoring",
      "Network racks, wall-mount enclosures, and structured deployment",
      "End-user computing setup, device provisioning, and desk support",
    ],
    deliverables: [
      "Infrastructure readiness assessment & deployment blueprint",
      "Hardware, networking, and peripheral integration",
      "Preventive maintenance and AMC coverage",
    ],
    benefits: [
      "Aligned with ISO/IEC 20000-1:2011 IT Service Management practices",
      "Security-conscious operations aligned with ISO/IEC 27001:2013",
      "Field support spanning 10 Indian cities",
    ],
    relatedSlugs: ["web-hosting", "technology-consulting", "iot-solutions"],
  },
  {
    slug: "digital-signage-solutions",
    index: "03",
    title: "Digital Signage Solutions",
    shortTitle: "Digital Signage",
    category: "Displays & Visual Systems",
    iconName: "monitor",
    summary:
      "Remote-controlled AT-Signage ecosystems powering multi-location displays, notice boards, FIDS, and LED video walls.",
    overview:
      "Our AT-Signage platform centralizes communication across campuses, transit hubs, banks, hospitals, and corporate environments—supporting video, imagery, scrollable text tickers, and live web/HTML layouts.",
    image: "/assets/editorial/signage-concourse.jpg",
    capabilities: [
      "Centralized multi-location content scheduling and distribution",
      "Digital notice boards, directories, wayfinders, and standees",
      "Flight Information Display Systems (FIDS) & live dashboards",
      "Indoor/outdoor LED video walls and Variable Message Displays (VMD)",
    ],
    deliverables: [
      "Display hardware selection and enclosure fabrication",
      "AT-Signage CMS setup, layout configuration, and training",
      "Site installation and remote fleet monitoring",
    ],
    benefits: [
      "Eliminates manual content updates at distributed branches",
      "Unified hardware and content management from one partner",
      "Scalable from single-lobby screens to multi-city networks",
    ],
    relatedSlugs: ["iot-solutions", "manufacturing-solutions", "web-development"],
  },
  {
    slug: "manufacturing-solutions",
    index: "04",
    title: "Manufacturing Solutions",
    shortTitle: "Manufacturing",
    category: "Industrial Fabrication",
    iconName: "factory",
    summary:
      "In-house fabrication of high-grade steel cabinets, specialized powder-coated enclosures, prototyping, and assembly.",
    overview:
      "Operating our own manufacturing, prototyping, and quality control workflows enables ADDsoft to build durable steel cabinets and precision enclosures engineered specifically for public, railway, and industrial environments.",
    image: "/assets/editorial/steel-fabrication.jpg",
    capabilities: [
      "Rapid industrial design, prototyping, and sheet-metal fabrication",
      "Superior-grade steel cabinets and customized kiosk housings",
      "Specialized powder coating for surface durability",
      "Network enclosures, wall-mount racks, and complete assembly",
    ],
    deliverables: [
      "Custom CAD enclosure design and prototype validation",
      "Batch manufacturing with staged quality inspection",
      "Finished, tested assemblies ready for site deployment",
    ],
    benefits: [
      "Single-source accountability from raw steel to finished system",
      "Dedicated quality oversight aligned with ISO 9001:2015",
      "Flexible customization for peripheral bays and mounting",
    ],
    relatedSlugs: ["iot-solutions", "digital-signage-solutions", "it-infrastructure-services"],
  },
  {
    slug: "web-development",
    index: "05",
    title: "Web Development",
    shortTitle: "Web Development",
    category: "Software & Digital Engineering",
    iconName: "globe",
    summary:
      "Responsive web portals, admin consoles, and institutional platforms engineered for clarity, speed, and scale.",
    overview:
      "We engineer customized web portals, dashboards, reporting interfaces, and institutional platforms that connect stakeholders and administer distributed kiosk and signage networks.",
    image: "/assets/editorial/software-studio.jpg",
    capabilities: [
      "Custom enterprise web portals and operational dashboards",
      "Backend administration consoles for kiosks and display networks",
      "API integration with banking, railway, and enterprise systems",
      "Responsive interfaces across desktop, tablet, and mobile",
    ],
    deliverables: [
      "UX architecture and modern front-end implementation",
      "Backend API development and database design",
      "Security hardening and deployment readiness",
    ],
    benefits: [
      "Centralized remote visibility across hardware fleets",
      "Maintainable architecture designed for expansion",
      "Integrated hosting through ADDsoft Web Hosting",
    ],
    relatedSlugs: ["application-development", "web-hosting", "digital-signage-solutions"],
  },
  {
    slug: "iot-solutions",
    index: "06",
    title: "IoT Solutions",
    shortTitle: "IoT Solutions",
    category: "Connected Hardware",
    iconName: "cpu",
    summary:
      "Concept-to-implementation smart systems connecting sensors, kiosks, environmental displays, and enterprise dashboards.",
    overview:
      "ADDsoft works with organizations to define practical IoT roadmaps—connecting field hardware, telemetry sensors, environmental monitoring displays, and automated vending or locker equipment to digital platforms.",
    image: "/images/product-safety-kiosk.jpg",
    capabilities: [
      "IoT roadmap consulting from concept to field deployment",
      "Connected kiosk, vending machine, and digital locker telemetry",
      "Environment display and live operational dashboard integration",
      "Device health monitoring, alerts, and automated reporting",
    ],
    deliverables: [
      "Architecture blueprint and hardware-software integration plan",
      "Sensor/peripheral interfacing and firmware coordination",
      "Centralized monitoring dashboard and analytics interface",
    ],
    benefits: [
      "Turns standalone equipment into remotely observable assets",
      "Supports proactive maintenance and faster fault resolution",
      "Engineered by teams experienced in both hardware and software",
    ],
    relatedSlugs: ["manufacturing-solutions", "application-development", "digital-signage-solutions"],
  },
  {
    slug: "web-hosting",
    index: "07",
    title: "Web Hosting",
    shortTitle: "Web Hosting",
    category: "Enterprise Systems",
    iconName: "cloud",
    summary:
      "Co-location and dependable web hosting infrastructure supporting corporate portals, applications, and digital signage.",
    overview:
      "ADDsoft provides web hosting and co-location infrastructure services tailored for organizations seeking reliable, managed hosting foundations aligned with enterprise portals and connected platforms.",
    image: "/assets/editorial/led-wall-lobby.jpg",
    capabilities: [
      "Managed web hosting for corporate and portal workloads",
      "Infrastructure co-location services",
      "Hosting support for AT-Signage and connected kiosk backends",
      "Security-aligned operational monitoring and maintenance",
    ],
    deliverables: [
      "Environment provisioning and deployment configuration",
      "Backup, security, and uptime management procedures",
      "Ongoing technical support and capacity guidance",
    ],
    benefits: [
      "Streamlined coordination with ADDsoft engineering teams",
      "Backed by ISO/IEC 27001:2013 information security practices",
      "Scalable foundation as connected endpoints expand",
    ],
    relatedSlugs: ["it-infrastructure-services", "web-development", "technology-consulting"],
  },
  {
    slug: "technology-consulting",
    index: "08",
    title: "Technology Consulting",
    shortTitle: "Consulting",
    category: "Advisory",
    iconName: "compass",
    summary:
      "Strategic IT consulting, end-user computing advisory, and modernization roadmaps blending people, process, and engineering.",
    overview:
      "Our consulting practice helps public-sector, industrial, and enterprise clients evaluate technology priorities, modernize end-user computing environments, and plan integrated hardware-software automation.",
    image: "/assets/editorial/software-studio.jpg",
    capabilities: [
      "Enterprise IT modernization and automation roadmapping",
      "End-user computing optimization and productivity tooling",
      "Self-service kiosk and digital transformation feasibility",
      "Proactive IT management, governance, and support planning",
    ],
    deliverables: [
      "Current-state process review and modernization recommendations",
      "Phased implementation roadmap covering hardware and software",
      "Technical specification and rollout guidance",
    ],
    benefits: [
      "Grounded in practical manufacturing and software execution",
      "Reduces integration friction across multi-vendor environments",
      "Focused on operational clarity and dependability",
    ],
    relatedSlugs: ["it-infrastructure-services", "iot-solutions", "application-development"],
  },
];

export const PILLAR_CAPABILITIES = [
  {
    index: "01",
    label: "Engineering",
    title: "Software & Digital Engineering",
    description:
      "Enterprise applications, web portals, ERP & payroll platforms, embedded kiosk interfaces, and connected IoT ecosystems built for operational scale.",
    href: "/services/application-development",
    image: "/assets/editorial/software-studio.jpg",
    imageAlt: "Engineers working inside a sunlit minimalist software studio",
  },
  {
    index: "02",
    label: "Self-Service",
    title: "Smart Kiosk Systems",
    description:
      "Information, railway CMS & PNR, safety training, BFSI, bill payment, and restaurant self-ordering terminals engineered for continuous public use.",
    href: "/products",
    image: "/images/product-railway-kiosk.jpg",
    imageAlt: "Brushed steel railway crew management self-service kiosk in a modern station concourse",
  },
  {
    index: "03",
    label: "Visual Communication",
    title: "Digital Displays & Signage",
    description:
      "Fine-pitch indoor & outdoor LED video walls, AT-Signage multi-location content networks, wayfinders, FIDS, and variable message displays.",
    href: "/services/digital-signage-solutions",
    image: "/assets/editorial/led-wall-lobby.jpg",
    imageAlt: "Large-scale seamless architectural LED video wall in a concrete corporate lobby",
  },
  {
    index: "04",
    label: "Fabrication",
    title: "Industrial Manufacturing",
    description:
      "In-house sheet-metal fabrication, high-grade steel cabinets, specialized powder coating, prototyping, and disciplined assembly under one roof.",
    href: "/services/manufacturing-solutions",
    image: "/assets/editorial/steel-fabrication.jpg",
    imageAlt: "Precision sheet-metal fabrication and powder-coated industrial cabinets on a concrete floor",
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((s) => s.slug === slug);
}
