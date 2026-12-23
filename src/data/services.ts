import type { ServiceItem } from "@/types";

export const SERVICES: ServiceItem[] = [
  {
    slug: "it-infrastructure-services",
    title: "IT Infrastructure Services",
    shortTitle: "IT Infrastructure",
    category: "Enterprise IT",
    iconName: "server",
    summary:
      "Design, build, run, and agile management of resilient enterprise IT infrastructure engineered for reliability.",
    overview:
      "ADDsoft Technologies delivers end-to-end IT infrastructure services spanning architecture design, deployment, monitoring, and ongoing lifecycle operations. Our certified processes help organizations maintain secure, responsive technology foundations.",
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
      "Pan-India field support through 10 offices",
    ],
    relatedSlugs: ["web-hosting", "technology-consulting", "iot-solutions"],
  },
  {
    slug: "application-development",
    title: "Application Development",
    shortTitle: "Application Dev",
    category: "Software Engineering",
    iconName: "code",
    summary:
      "Robust, scalable enterprise software and mobile applications tailored to complex operational workflows.",
    overview:
      "Our software engineering teams build custom enterprise applications, kiosk software interfaces, mobile apps, and business process systems designed to integrate smoothly with existing hardware and organizational platforms.",
    image: "/images/product-led-wall.jpg",
    capabilities: [
      "Custom enterprise software and line-of-business applications",
      "Mobile application development for field and customer workflows",
      "Embedded and interactive kiosk application software",
      "ERP, Payroll, and Warehouse Management platform customization",
    ],
    deliverables: [
      "Requirements discovery & technical architecture",
      "Full-cycle application engineering & QA testing",
      "Deployment, documentation, and user onboarding",
    ],
    benefits: [
      "Built around distinct business processes rather than rigid templates",
      "Seamless alignment between software interfaces and hardware terminals",
      "Quality-managed lifecycle under ISO 9001:2015",
    ],
    relatedSlugs: ["web-development", "iot-solutions", "technology-consulting"],
  },
  {
    slug: "web-development",
    title: "Web Development",
    shortTitle: "Web Development",
    category: "Software Engineering",
    iconName: "globe",
    summary:
      "Modern, responsive web portals and digital platforms engineered for accessibility, performance, and scale.",
    overview:
      "We engineer customized web portals, dashboards, reporting interfaces, and institutional platforms that connect stakeholders, streamline workflows, and support cloud-hosted hardware ecosystems such as signage and kiosks.",
    image: "/images/product-digital-signage.jpg",
    capabilities: [
      "Custom enterprise web portals and operational dashboards",
      "Backend administration consoles for kiosks and display networks",
      "API integration with banking, railway, and enterprise systems",
      "Responsive user interfaces for desktop, tablet, and mobile devices",
    ],
    deliverables: [
      "UX wireframes and modern front-end implementation",
      "Backend API development and database architecture",
      "Security hardening and deployment readiness",
    ],
    benefits: [
      "Centralized remote visibility across distributed hardware fleets",
      "Clean, maintainable architecture designed for future expansion",
      "Reliable hosting pathways through ADDsoft Web Hosting",
    ],
    relatedSlugs: ["application-development", "web-hosting", "digital-signage-solutions"],
  },
  {
    slug: "digital-signage-solutions",
    title: "Digital Signage Solutions",
    shortTitle: "Digital Signage",
    category: "Display & Automation",
    iconName: "monitor",
    summary:
      "Remote-controlled AT-Signage ecosystems supporting multi-location displays, notice boards, FIDS, and video walls.",
    overview:
      "Our AT-Signage platform simplifies centralized communication across campuses, transit hubs, banks, hospitals, and corporate environments—supporting images, video playback, scrollable text tickers, and live web/HTML layouts.",
    image: "/images/product-digital-signage.jpg",
    capabilities: [
      "Centralized multi-location content scheduling and distribution",
      "Digital notice boards, directories, wayfinders, and standees",
      "Flight Information Display Systems (FIDS) & live dashboards",
      "Indoor/outdoor LED video walls and Variable Message Displays (VMD)",
    ],
    deliverables: [
      "Display hardware selection and enclosure fabrication",
      "AT-Signage CMS setup, layout configuration, and training",
      "Site installation and remote fleet health monitoring",
    ],
    benefits: [
      "Eliminates manual content updates at distributed branches",
      "Unified hardware and content management from one partner",
      "Scalable from single-lobby displays to multi-city networks",
    ],
    relatedSlugs: ["iot-solutions", "manufacturing-solutions", "web-development"],
  },
  {
    slug: "iot-solutions",
    title: "IoT Solutions",
    shortTitle: "IoT Solutions",
    category: "Smart Systems",
    iconName: "cpu",
    summary:
      "Concept-to-implementation smart solutions connecting sensors, kiosks, environmental displays, and enterprise dashboards.",
    overview:
      "ADDsoft partners with organizations to define practical IoT roadmaps—connecting field hardware, telemetry sensors, environmental monitoring displays, and automated vending or locker equipment to actionable digital platforms.",
    image: "/images/hero-ecosystem.jpg",
    capabilities: [
      "IoT roadmap consulting from concept to field deployment",
      "Connected kiosk, vending machine, and digital locker telemetry",
      "Environment display and real-time operational dashboard integration",
      "Edge-device monitoring, alerts, and automated status reporting",
    ],
    deliverables: [
      "Architecture blueprint and hardware-software integration plan",
      "Sensor/peripheral interfacing and firmware coordination",
      "Centralized monitoring dashboard and analytics interface",
    ],
    benefits: [
      "Transforms standalone hardware into remotely observable assets",
      "Supports proactive maintenance and faster fault resolution",
      "Built by a team experienced in both embedded hardware and software",
    ],
    relatedSlugs: ["manufacturing-solutions", "application-development", "digital-signage-solutions"],
  },
  {
    slug: "manufacturing-solutions",
    title: "Manufacturing Solutions",
    shortTitle: "Manufacturing",
    category: "Hardware Engineering",
    iconName: "factory",
    summary:
      "In-house fabrication of high-grade steel cabinets, specialized powder-coated enclosures, prototyping, and assembly.",
    overview:
      "Operating our own manufacturing, prototyping, and quality control workflows allows ADDsoft to build durable steel cabinets and precision enclosures engineered specifically for continuous public, railway, and industrial environments.",
    image: "/images/about-manufacturing.jpg",
    capabilities: [
      "Rapid industrial design, prototyping, and sheet-metal fabrication",
      "Superior-grade steel cabinets and customized kiosk housings",
      "Specialized powder coating for durability and surface protection",
      "Network enclosures, wall-mount racks, and complete electromechanical assembly",
    ],
    deliverables: [
      "Custom CAD enclosure design and prototype validation",
      "Batch manufacturing with staged quality inspection",
      "Finished, tested assemblies ready for site deployment",
    ],
    benefits: [
      "Single-source accountability from raw steel to finished system",
      "Dedicated quality oversight aligned with ISO 9001:2015",
      "Flexible customization for peripheral bays, branding, and mounting",
    ],
    relatedSlugs: ["iot-solutions", "digital-signage-solutions", "it-infrastructure-services"],
  },
  {
    slug: "web-hosting",
    title: "Web Hosting",
    shortTitle: "Web Hosting",
    category: "Enterprise IT",
    iconName: "cloud",
    summary:
      "Co-location and dependable web hosting infrastructure supporting corporate portals, applications, and digital signage.",
    overview:
      "ADDsoft provides web hosting and co-location infrastructure services tailored for organizations seeking reliable, managed hosting foundations aligned with their enterprise portals and connected applications.",
    image: "/images/product-led-wall.jpg",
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
      "Streamlined coordination with ADDsoft application and infra teams",
      "Backed by ISO/IEC 27001:2013 information security practices",
      "Scalable foundation as connected endpoints expand",
    ],
    relatedSlugs: ["it-infrastructure-services", "web-development", "technology-consulting"],
  },
  {
    slug: "technology-consulting",
    title: "Technology Consulting",
    shortTitle: "Tech Consulting",
    category: "Advisory",
    iconName: "compass",
    summary:
      "Strategic IT consulting, end-user computing advisory, and modernization roadmaps blending people, process, and technology.",
    overview:
      "Our consulting practice helps public-sector, industrial, and enterprise clients evaluate technology priorities, modernize end-user computing environments, and plan integrated hardware-software automation initiatives.",
    image: "/images/hero-ecosystem.jpg",
    capabilities: [
      "Enterprise IT modernization and automation roadmapping",
      "End-user computing optimization and productivity tooling",
      "Self-service kiosk and digital transformation feasibility",
      "Proactive IT management, governance, and support planning",
    ],
    deliverables: [
      "Current-state process review and modernization recommendations",
      "Phased implementation roadmap covering hardware and software",
      "Vendor-aligned technical specification and rollout guidance",
    ],
    benefits: [
      "Grounded in practical manufacturing and software execution experience",
      "Minimizes integration friction across multi-vendor environments",
      "Focused on measurable operational clarity and reliability",
    ],
    relatedSlugs: ["it-infrastructure-services", "iot-solutions", "application-development"],
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((s) => s.slug === slug);
}
