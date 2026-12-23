import type { ServiceItem } from "@/types";

/**
 * All 11 official services represented separately per addsofttech.com requirements.
 */
export const SERVICES: ServiceItem[] = [
  {
    slug: "infrastructure-services",
    index: "01",
    title: "Infrastructure Services",
    shortTitle: "Infrastructure Services",
    category: "Enterprise IT",
    iconName: "server",
    summary:
      "Design, build, run, and agile management of resilient enterprise IT infrastructure.",
    overview:
      "ADDsoft delivers end-to-end IT infrastructure services spanning architecture design, deployment, monitoring, and ongoing lifecycle operations for enterprises and public-sector institutions.",
    image: "/images/about-manufacturing.jpg",
    capabilities: [
      "Infrastructure design, build, and rollout",
      "Ongoing infrastructure operations and monitoring",
      "Network enclosures, wall-mount racks, and structured deployment",
      "Preventive maintenance and operational support",
    ],
    deliverables: [
      "Site readiness assessment & deployment plan",
      "Hardware, networking, and peripheral integration",
      "AMC and lifecycle maintenance support",
    ],
    benefits: [
      "Single-partner coordination across hardware and IT operations",
      "Structured documentation and handover",
      "Regional support network across 10 cities in India",
    ],
    relatedSlugs: ["end-user-computing", "web-hosting", "smart-solution-iot"],
  },
  {
    slug: "application-development",
    index: "02",
    title: "Application Development",
    shortTitle: "Application Development",
    category: "Software Engineering",
    iconName: "code",
    summary:
      "Scalable enterprise software, web portals, mobile apps, and embedded kiosk applications.",
    overview:
      "ADDsoft builds custom enterprise software, ERP and payroll solutions, warehouse management tools, web portals, mobile applications, and touchscreen kiosk software aligned with organizational workflows.",
    image: "/assets/editorial/software-studio.jpg",
    capabilities: [
      "Custom enterprise software and business workflow platforms",
      "Web portals and mobile application engineering",
      "Interactive kiosk and hardware-integrated software",
      "ERP Software, Payroll, and Warehouse Management systems",
    ],
    deliverables: [
      "Requirements discovery & technical architecture",
      "Full-cycle application development & testing",
      "Deployment, documentation, and user onboarding",
    ],
    benefits: [
      "Tailored to real operational requirements",
      "Seamless alignment with ADDsoft hardware systems",
      "Dedicated lifecycle enhancement support",
    ],
    relatedSlugs: ["digital-signage", "smart-solution-iot", "web-hosting"],
  },
  {
    slug: "digital-signage",
    index: "03",
    title: "Digital Signage",
    shortTitle: "Digital Signage",
    category: "Visual Communication",
    iconName: "monitor",
    summary:
      "Remotely managed digital signage systems for notice boards, directories, way finders, dashboards, FIDS, and standees.",
    overview:
      "Our remotely controlled digital signage ecosystem distributes multimedia content—including video, images, motion graphics, scrollable text, and web/HTML layouts—across single or multi-location screen networks.",
    image: "/assets/editorial/signage-concourse.jpg",
    capabilities: [
      "Centralized multi-location content scheduling and control",
      "Digital Notice Boards, Digital Directories, and Way Finders",
      "Integrated Dashboards and Flight Information Display Systems (FIDS)",
      "Freestanding and wall-mounted Digital Standees",
    ],
    deliverables: [
      "Display selection and steel enclosure fabrication",
      "Content management platform setup and layout templates",
      "Installation and remote administration training",
    ],
    benefits: [
      "Eliminates manual updates at distributed branches",
      "Replaces static printed boards with dynamic messaging",
      "Unified hardware and software accountability",
    ],
    relatedSlugs: ["led-display-solutions", "self-service-kiosk", "application-development"],
  },
  {
    slug: "led-display-solutions",
    index: "04",
    title: "LED Display Solutions",
    shortTitle: "LED Display Solutions",
    category: "Visual Communication",
    iconName: "monitor",
    summary:
      "Indoor and outdoor LED video walls, environment displays, online data monitoring displays, and variable message displays.",
    overview:
      "ADDsoft delivers professional LED display systems spanning Indoor LED Video Walls, Outdoor LED Video Walls, Environment Displays, Online Data Monitoring Displays, Variable Message Displays (VMD), Smart TVs, LED Monitors, and Interactive Panels.",
    image: "/assets/editorial/led-wall-lobby.jpg",
    capabilities: [
      "Indoor and Outdoor LED Video Walls",
      "Environment Displays and Online Data Monitoring Displays",
      "Variable Message Displays (VMD)",
      "Interactive Panels, LED Monitors, and Smart TVs",
    ],
    deliverables: [
      "Display sizing and architectural mounting plan",
      "Supply, installation, and controller integration",
      "Calibration, handover, and service support",
    ],
    benefits: [
      "Engineered for high-visibility industrial, civic, and corporate spaces",
      "Cohesive pairing with digital signage software",
      "Support across India through regional offices",
    ],
    relatedSlugs: ["digital-signage", "manufacturing", "smart-solution-iot"],
  },
  {
    slug: "self-service-kiosk",
    index: "05",
    title: "Self Service Kiosk",
    shortTitle: "Self Service Kiosk",
    category: "Self-Service Automation",
    iconName: "cpu",
    summary:
      "Custom interactive kiosks for information, billing, railways, BFSI, feedback, mobile charging, video conferencing, and dining.",
    overview:
      "ADDsoft designs, fabricates, and deploys a wide range of interactive Self Service Kiosks tailored to railways, banking, government, healthcare, hospitality, retail, and corporate environments.",
    image: "/images/product-info-kiosk.jpg",
    capabilities: [
      "Information Kiosks (ATINF), Bill Payment, Feedback & Mobile Charging Kiosks",
      "Railway CMS & PNR Kiosks and Video Conference Kiosks",
      "BFSI Passbook Printing Kiosks and UPI Coin Changers",
      "Restaurant Self Ordering Kiosks and Industrial Kiosks",
    ],
    deliverables: [
      "Custom steel enclosure fabrication and powder coating",
      "Touchscreen, compute, and peripheral integration",
      "Application deployment and site commissioning",
    ],
    benefits: [
      "Reduces counter queues and repetitive manual enquiries",
      "In-house sheet-metal engineering for durable public deployment",
      "Configured strictly around operational workflow requirements",
    ],
    relatedSlugs: ["safety-training-kiosk", "automatic-ticket-vending-machines", "manufacturing"],
  },
  {
    slug: "end-user-computing",
    index: "06",
    title: "End User Computing",
    shortTitle: "End User Computing",
    category: "Enterprise IT",
    iconName: "server",
    summary:
      "All-in-One PCs, Thin Clients, Desktop Computers, Thermal Printers, and proactive workplace IT support.",
    overview:
      "ADDsoft's dedicated End User Computing service equips enterprises, branches, and public-sector workplaces with reliable computing endpoints, printing peripherals, device provisioning, and responsive user support.",
    image: "/assets/editorial/software-studio.jpg",
    capabilities: [
      "All-in-One PCs and Desktop Computers",
      "Thin Client deployments for centralized IT environments",
      "Thermal Printers for ticketing and kiosk operations",
      "Endpoint rollout, configuration, and day-to-day support",
    ],
    deliverables: [
      "Hardware specification alignment and supply",
      "Workplace imaging, setup, and peripheral integration",
      "Ongoing maintenance and user assistance",
    ],
    benefits: [
      "Improves workplace readiness and operational consistency",
      "Integrates cleanly with ADDsoft kiosks and infrastructure",
      "Dedicated support through toll-free and email channels",
    ],
    relatedSlugs: ["infrastructure-services", "self-service-kiosk", "web-hosting"],
  },
  {
    slug: "safety-training-kiosk",
    index: "07",
    title: "Safety Training Kiosk",
    shortTitle: "Safety Training Kiosk",
    category: "Industrial Safety",
    iconName: "cpu",
    summary:
      "Automated safety induction, multilingual video modules, assessments, permit generation, and Group Training Systems.",
    overview:
      "Designed for industrial plants, depots, and high-compliance sites, ADDsoft's Safety Training Kiosk (STK / ASTK) and Group Training System (GTS) automate worker, driver, contractor, and visitor safety inductions.",
    image: "/images/product-safety-kiosk.jpg",
    capabilities: [
      "Audio-visual induction modules with multilingual support",
      "Automated quiz evaluation and safety permit generation",
      "Optional breath analyzer, locker, and PPE vending integration",
      "Group Training System (GTS) for classroom assessments",
    ],
    deliverables: [
      "Customized safety kiosk enclosure and dual/single-screen setup",
      "Training module workflow and reporting interface",
      "On-site installation and operator orientation",
    ],
    benefits: [
      "Standardizes safety inductions across shifts and contractors",
      "Reduces manual trainer effort on repetitive briefings",
      "Maintains structured assessment logs for site compliance",
    ],
    relatedSlugs: ["self-service-kiosk", "manufacturing", "smart-solution-iot"],
  },
  {
    slug: "automatic-ticket-vending-machines",
    index: "08",
    title: "Automatic Ticket Vending Machines",
    shortTitle: "ATVM",
    category: "Transit Automation",
    iconName: "cpu",
    summary:
      "Rugged self-service Automatic Ticket Vending Machines (ATVM) and automated dispensing solutions for transit operations.",
    overview:
      "Built for high-volume railway and transit stations, ADDsoft manufactures and deploys Automatic Ticket Vending Machines (ATVMs) alongside complementary station automation hardware including Railway CMS and PNR kiosks.",
    image: "/images/product-railway-kiosk.jpg",
    capabilities: [
      "Self-service Automatic Ticket Vending Machines (ATVM)",
      "Station concourse steel enclosures designed for public use",
      "Integration with ticketing peripherals and thermal printers",
      "Field maintenance and lifecycle support",
    ],
    deliverables: [
      "Enclosure fabrication and electromechanical assembly",
      "Peripheral testing and commissioning",
      "Ongoing operational and maintenance assistance",
    ],
    benefits: [
      "Streamlines passenger ticketing during peak hours",
      "Reduces load on staffed station counters",
      "Supported across ADDsoft's regional branch footprint",
    ],
    relatedSlugs: ["self-service-kiosk", "manufacturing", "led-display-solutions"],
  },
  {
    slug: "web-hosting",
    index: "09",
    title: "Web Hosting",
    shortTitle: "Web Hosting",
    category: "Enterprise IT",
    iconName: "cloud",
    summary:
      "Web hosting and co-location infrastructure supporting corporate portals, applications, and digital signage platforms.",
    overview:
      "ADDsoft offers web hosting and co-location services tailored for organizations seeking reliable, managed hosting foundations aligned with their portals, enterprise applications, and connected display networks.",
    image: "/assets/editorial/led-wall-lobby.jpg",
    capabilities: [
      "Managed web hosting for corporate and institutional portals",
      "Co-location infrastructure provisioning",
      "Hosting foundations for digital signage and kiosk backends",
      "Routine operational monitoring and maintenance",
    ],
    deliverables: [
      "Environment provisioning and deployment setup",
      "Backup and operational maintenance procedures",
      "Ongoing technical support coordination",
    ],
    benefits: [
      "Aligned directly with ADDsoft application and infrastructure teams",
      "Supports scalable connected hardware ecosystems",
      "Single-point accountability for hosting and applications",
    ],
    relatedSlugs: ["infrastructure-services", "application-development", "digital-signage"],
  },
  {
    slug: "manufacturing",
    index: "10",
    title: "Manufacturing",
    shortTitle: "Manufacturing",
    category: "Industrial Fabrication",
    iconName: "factory",
    summary:
      "In-house production of superior-grade steel cabinets, specialized powder-coated enclosures, racks, and custom hardware assemblies.",
    overview:
      "ADDsoft manages in-house manufacturing, prototyping, steel fabrication, specialized powder coating, assembly, and quality inspection for kiosks, vending units, displays, lockers, and network enclosures.",
    image: "/assets/editorial/steel-fabrication.jpg",
    capabilities: [
      "Rapid industrial design, prototyping, and sheet-metal fabrication",
      "High-grade steel cabinets and customized hardware enclosures",
      "Specialized powder coating for protection and durability",
      "Wall-mount network racks and full electromechanical assembly",
    ],
    deliverables: [
      "Custom CAD enclosure design and prototype validation",
      "Batch fabrication with staged quality checks",
      "Finished, tested assemblies ready for deployment",
    ],
    benefits: [
      "End-to-end control from raw steel to finished product",
      "Consistent surface durability for public and industrial sites",
      "Flexible customization for peripheral bays and branding",
    ],
    relatedSlugs: ["self-service-kiosk", "safety-training-kiosk", "automatic-ticket-vending-machines"],
  },
  {
    slug: "smart-solution-iot",
    index: "11",
    title: "Smart Solution / IoT",
    shortTitle: "Smart Solution / IoT",
    category: "Connected Hardware",
    iconName: "cpu",
    summary:
      "Concept-to-implementation IoT roadmaps connecting kiosks, sensors, environmental displays, lockers, and dashboards.",
    overview:
      "ADDsoft guides organizations from concept to implementation with industry-specific IoT and smart solutions—connecting field hardware, online data monitoring displays, digital lockers, and vending equipment to digital dashboards.",
    image: "/images/product-vending.jpg",
    capabilities: [
      "Concept-to-implementation IoT roadmap consulting",
      "Connected kiosk, vending, and digital locker monitoring",
      "Online Data Monitoring and Environment Display integration",
      "Telemetry dashboards and automated operational alerts",
    ],
    deliverables: [
      "IoT architecture and hardware-software integration blueprint",
      "Sensor/peripheral interfacing and connectivity planning",
      "Monitoring dashboard and deployment support",
    ],
    benefits: [
      "Connects physical hardware assets to real-time visibility",
      "Enables proactive maintenance and operational awareness",
      "Backed by both hardware and software engineering teams",
    ],
    relatedSlugs: ["application-development", "led-display-solutions", "manufacturing"],
  },
];

export const PILLAR_CAPABILITIES = [
  {
    index: "01",
    label: "Engineering",
    title: "Software & Digital Engineering",
    description:
      "Application development, ERP, payroll, warehouse management, web hosting, end-user computing, and connected IoT ecosystems built for operational scale.",
    href: "/services/application-development",
    image: "/assets/editorial/software-studio.jpg",
    imageAlt: "Engineers working inside a sunlit minimalist software studio",
  },
  {
    index: "02",
    label: "Self-Service",
    title: "Smart Kiosk Systems",
    description:
      "Information, railway CMS & PNR, safety training, BFSI, bill payment, ATVM, feedback, and restaurant self-ordering kiosks engineered for continuous public use.",
    href: "/services/self-service-kiosk",
    image: "/images/product-railway-kiosk.jpg",
    imageAlt: "Brushed steel railway crew management self-service kiosk in a modern station concourse",
  },
  {
    index: "03",
    label: "Visual Communication",
    title: "Digital Displays & Signage",
    description:
      "Indoor & outdoor LED video walls, digital signage networks, notice boards, way finders, FIDS, online data monitoring, and environment displays.",
    href: "/services/digital-signage",
    image: "/assets/editorial/led-wall-lobby.jpg",
    imageAlt: "Large-scale seamless architectural LED video wall in a concrete corporate lobby",
  },
  {
    index: "04",
    label: "Fabrication",
    title: "Industrial Manufacturing",
    description:
      "In-house sheet-metal fabrication, superior-grade steel cabinets, specialized powder coating, prototyping, and disciplined assembly under one roof.",
    href: "/services/manufacturing",
    image: "/assets/editorial/steel-fabrication.jpg",
    imageAlt: "Precision sheet-metal fabrication and powder-coated industrial cabinets on a concrete floor",
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((s) => s.slug === slug);
}
