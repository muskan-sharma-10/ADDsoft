import type {
  CertificationItem,
  ClientLogo,
  FaqItem,
  InvestorDocumentCategory,
  OfficeLocation,
  SocialLink,
} from "@/types";

export const COMPANY = {
  legalName: "ADDsoft Technologies Limited",
  shortName: "ADDsoft",
  foundedYear: 2005,
  cin: "U72200OR2005PLC008408",
  email: "addsoft@addsofttech.com",
  phone: "+91-0671 3541001",
  tollFree: "18008891980",
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "",
  website: "https://www.addsofttech.com",
  headquarters:
    "Plot No. 647/2219, At: Nuapatna, Telengapentha, Cuttack - 754001, Odisha, India",
  vision:
    "To be a premier end-to-end application and product development company delivering the highest standards of IT solutions, enterprise infrastructure solutions, and manufacturing solutions—driving continuous innovation in both organizational growth and operational excellence.",
  mission:
    "To create interactive, value-driven solutions that address distinct business challenges by blending creativity with advanced technology—combining strategic thinking with people, processes, and engineering to maximize productivity and long-term value.",
  aboutSummary:
    "Established in 2005 and headquartered in Cuttack, Odisha, ADDsoft Technologies Limited unites software engineering, IT infrastructure services, end-user computing, and full-scale in-house hardware manufacturing. We design, fabricate, and deploy self-service kiosks, commercial LED video walls, digital signage ecosystems, vending machines, and enterprise software platforms across India.",
  procurementChannels: [
    {
      name: "Indian Railways",
      detail: "Ministry of Railways — crew management, ticketing & passenger display infrastructure",
    },
    {
      name: "GeM",
      detail: "Government e-Marketplace — institutional procurement channel",
    },
    {
      name: "IREPS",
      detail: "Indian Railways E-Procurement System — specialized transit hardware supply",
    },
  ],
};

export const SOCIAL_LINKS: SocialLink[] = [
  { label: "LinkedIn", href: "https://www.linkedin.com/company/addsofttechnologies/" },
  { label: "X / Twitter", href: "https://twitter.com/AddsoftPvtLtd" },
  { label: "Facebook", href: "https://www.facebook.com/adminaddsoft" },
  { label: "YouTube", href: "https://www.youtube.com/channel/UCWwBWedSubfY48sVID0EQKQ" },
];

/**
 * Genuine client logos sourced directly from https://www.addsofttech.com/clients.html
 */
export const CLIENT_LOGOS: ClientLogo[] = [
  { name: "Tata Steel", src: "/assets/clients/tatasteel.jpg", sector: "Manufacturing" },
  { name: "NALCO", src: "/assets/clients/nalco-02.png", sector: "PSU / Metals" },
  { name: "IndianOil", src: "/assets/clients/indianoil.jpg", sector: "Energy" },
  { name: "State Bank of India", src: "/assets/clients/sbi-04.png", sector: "Banking" },
  { name: "Larsen & Toubro", src: "/assets/clients/landt-05.png", sector: "Engineering" },
  { name: "Godrej", src: "/assets/clients/godrej.jpg", sector: "Enterprise" },
  { name: "AIIMS", src: "/assets/clients/aiims.jpg", sector: "Healthcare" },
  { name: "Panasonic", src: "/assets/clients/panasonic.jpg", sector: "Electronics" },
  { name: "HPCL", src: "/assets/clients/hpcl.jpg", sector: "Energy" },
  { name: "Vedanta", src: "/assets/clients/vedanta-18.png", sector: "Metals & Mining" },
  { name: "Michelin", src: "/assets/clients/michelin.jpg", sector: "Manufacturing" },
  { name: "ITC", src: "/assets/clients/ITC.jpg", sector: "Consumer Goods" },
  { name: "BEML", src: "/assets/clients/beml.jpg", sector: "Defense / Rail" },
  { name: "Dalmia Bharat", src: "/assets/clients/dalmia.jpg", sector: "Manufacturing" },
  { name: "IFFCO", src: "/assets/clients/iffco-10.png", sector: "Industrial" },
  { name: "BSNL", src: "/assets/clients/bsnl-01.png", sector: "Telecom" },
  { name: "Apollo Hospitals", src: "/assets/clients/apollo-16.png", sector: "Healthcare" },
  { name: "Marico", src: "/assets/clients/marico.jpg", sector: "Consumer Goods" },
  { name: "OPTCL", src: "/assets/clients/optcl-09.png", sector: "Power Grid" },
  { name: "OCAC", src: "/assets/clients/ocac-17.png", sector: "Government IT" },
  { name: "Paradip Port Trust", src: "/assets/clients/ppt-06.png", sector: "Ports & Logistics" },
  { name: "Uflex", src: "/assets/clients/uflex.png", sector: "Packaging" },
  { name: "Huntsman", src: "/assets/clients/huntsman.png", sector: "Chemicals" },
  { name: "Alembic", src: "/assets/clients/alembic.jpg", sector: "Pharmaceuticals" },
];

/**
 * Verified company heritage facts — no invented counts, no unverified active ISO claims.
 */
export const HERITAGE_FACTS = [
  {
    label: "Established",
    value: "2005",
    detail: "Registered public limited company headquartered in Cuttack, Odisha",
  },
  {
    label: "Office Network",
    value: "10 Cities",
    detail: "Corporate headquarters plus nine branch offices published on addsofttech.com",
  },
  {
    label: "Core Services",
    value: "11 Lines",
    detail: "Infrastructure, software, kiosks, displays, vending, hosting, manufacturing & IoT",
  },
  {
    label: "Core Discipline",
    value: "End-to-End",
    detail: "In-house steel fabrication, powder coating, software engineering & support",
  },
];

/**
 * Verified active offices listed on https://www.addsofttech.com/contact-us.html
 * (excluding commented-out entries).
 */
export const OFFICES: OfficeLocation[] = [
  {
    city: "Cuttack",
    label: "Corporate & Registered Office",
    address:
      "Plot No. 647/2219, At: Nuapatna, Telengapentha, Cuttack - 754001, Odisha, India",
    isHeadquarters: true,
  },
  {
    city: "Mumbai",
    label: "Regional Office",
    address:
      "Office No. 304, Omega Business Park, 3rd Floor, Road No. 33, Wagle Industrial Estate, MIDC, Thane (West), Maharashtra - 400604",
  },
  {
    city: "New Delhi",
    label: "Regional Office",
    address:
      "A-85 (Second Floor), DDA Shed, Okhla Industrial Area, Phase 2, New Delhi - 110020",
  },
  {
    city: "Bengaluru",
    label: "Regional Office",
    address:
      "103, 2nd Main Road, Banashankari 3rd Stage, 3rd Phase, Bengaluru - 560085, Karnataka",
  },
  {
    city: "Pune",
    label: "Regional Office",
    address:
      "Office No. A-102 & B-104, Gera Imperium Oasis, Finolex Chowk, Pimpri, Pune - 411018, Maharashtra",
  },
  {
    city: "Chennai",
    label: "Regional Office",
    address:
      "Old No. 602 / New No. 442, Anna Salai, Parsn Manere, B-Wing, Flat No. 6, 7th Floor, Thousand Lights, Chennai - 600006",
  },
  {
    city: "Hyderabad",
    label: "Regional Office",
    address:
      "1003 & 1004, First Floor, Emerald House, Door No. 1-7-264, S.D. Road, Secunderabad - 500003",
  },
  {
    city: "Kolkata",
    label: "Regional Office",
    address: "34A, Metcalfe Street, 3rd Floor, Kolkata - 700013",
  },
  {
    city: "Ahmedabad",
    label: "Regional Office",
    address:
      "Office No. A-408, Money Plant High Street, Jagatpur Road, SG Highway, Nr. BSNL Office, Gota, Ahmedabad, Gujarat - 382470",
  },
  {
    city: "Visakhapatnam",
    label: "Regional Office",
    address:
      "Flat No. S-5, 2nd Floor, Classic Plaza, Near Saraswati Park, Dabagardens, Visakhapatnam, Andhra Pradesh - 530020",
  },
];

/**
 * Audit note (Task 8):
 * Certificate images published on https://www.addsofttech.com/certification.html
 * are issued under the former name "ADDSOFT TECHNOLOGIES PVT. LTD." and carry
 * expiry dates in 2021–2022. Do NOT represent them as currently valid until
 * updated renewal certificates are supplied by the company.
 */
export const HISTORICAL_CERTIFICATIONS: CertificationItem[] = [
  {
    code: "ISO 9001:2015",
    title: "Quality Management System",
    certificateNumber: "QM/1909AD/2187",
    issuedDate: "28.09.2019",
    expiryDate: "27.09.2022",
    issuedEntity: "ADDSOFT TECHNOLOGIES PVT. LTD.",
    issuer: "International Benchmarking & Certifications (IB&C)",
    statusNote: "Published certificate expired — renewal confirmation pending",
    iconName: "shield",
  },
  {
    code: "ISO 14001:2015",
    title: "Environmental Management System",
    certificateNumber: "EM/1909AD/2188",
    issuedDate: "28.09.2019",
    expiryDate: "27.09.2022",
    issuedEntity: "ADDSOFT TECHNOLOGIES PVT. LTD.",
    issuer: "International Benchmarking & Certifications (IB&C)",
    statusNote: "Published certificate expired — renewal confirmation pending",
    iconName: "leaf",
  },
  {
    code: "ISO/IEC 20000-1:2011",
    title: "IT Service Management System",
    certificateNumber: "IT/1806AD/1473",
    issuedDate: "05.06.2018",
    expiryDate: "04.06.2021",
    issuedEntity: "ADDSOFT TECHNOLOGIES PVT. LTD.",
    issuer: "International Benchmarking & Certifications (IB&C)",
    statusNote: "Published certificate expired — renewal confirmation pending",
    iconName: "server",
  },
  {
    code: "ISO/IEC 27001:2013",
    title: "Information Security Management System",
    certificateNumber: "IS/1810AD/1691",
    issuedDate: "24.10.2018",
    expiryDate: "23.10.2021",
    issuedEntity: "ADDSOFT TECHNOLOGIES PVT. LTD.",
    issuer: "International Benchmarking & Certifications (IB&C)",
    statusNote: "Published certificate expired — renewal confirmation pending",
    iconName: "lock",
  },
];

/**
 * Complete Investor Relations directory matching https://www.addsofttech.com/
 * Entries whose official portal link currently points to "#" have href: null
 * rather than creating fake links or downloadable documents.
 */
export const INVESTOR_CATEGORIES: InvestorDocumentCategory[] = [
  {
    title: "Annual Return",
    description: "Statutory annual return filings maintained under corporate disclosures.",
    periodNote: "Official company filing",
    href: null,
    statusNote: "Direct URL not yet published on addsofttech.com — request via grievance desk",
  },
  {
    title: "Annual Reports",
    description: "Published corporate annual reports and performance disclosures for stakeholders.",
    periodNote: "Official investor portal",
    href: "https://www.addsofttech.com/Annual-Report.html",
  },
  {
    title: "Financials",
    description: "Audited financial statements and statutory financial disclosures.",
    periodNote: "Official investor portal",
    href: "https://www.addsofttech.com/financials.html",
  },
  {
    title: "Initial Public Offer (IPO)",
    description: "Draft Red Herring Prospectus (DRHP), public announcement, and industry report filings.",
    periodNote: "Public issue disclosures",
    href: "https://www.addsofttech.com/ipo.html",
  },
  {
    title: "Policies",
    description: "Board policies, code of conduct, insider trading code, whistle blower, POSH, and CSR policies.",
    periodNote: "17 published policy records",
    href: "https://www.addsofttech.com/polices.html",
  },
  {
    title: "Corporate Governance",
    description: "Board governance disclosures and statutory committee frameworks.",
    periodNote: "Official corporate governance section",
    href: null,
    statusNote: "Direct URL not yet published on addsofttech.com — request via grievance desk",
  },
  {
    title: "Shareholding Pattern",
    description: "Published shareholder lists for FY 23, FY 24, and FY 25.",
    periodNote: "FY 2022–23 through FY 2024–25",
    href: "https://www.addsofttech.com/shareholding-pattern.html",
  },
  {
    title: "Chartered Documents",
    description: "Memorandum and Articles of Association and constitutional filings.",
    periodNote: "Official corporate records",
    href: null,
    statusNote: "Direct URL not yet published on addsofttech.com — request via grievance desk",
  },
  {
    title: "Investor Grievances",
    description: "Dedicated corporate contact channel for shareholder queries and grievance redressal.",
    periodNote: "Direct escalation desk",
    href: "mailto:addsoft@addsofttech.com?subject=Investor%20Grievance%20%E2%80%94%20ADDsoft%20Technologies",
  },
  {
    title: "E-Waste Management",
    description: "E-Waste handling, recycling awareness, and environmental responsibility disclosures.",
    periodNote: "Official company information page",
    href: "/e-waste",
  },
];

export const FAQS: FaqItem[] = [
  {
    category: "Kiosks",
    question: "What types of self-service kiosks does ADDsoft Technologies manufacture?",
    answer:
      "We design and manufacture Information Kiosks (including ATINF), Bill Payment Kiosks, Railway Crew Management System (CMS) and PNR Kiosks, Mobile Charging Kiosks, Video Conference Kiosks, Feedback Kiosks, Safety Training Kiosks, Group Training Systems, Restaurant Self-Ordering Kiosks, Industrial Kiosks, and BFSI Passbook Printing Kiosks and UPI Coin Changers.",
  },
  {
    category: "Manufacturing",
    question: "Are steel enclosures and hardware peripherals customized in-house?",
    answer:
      "Yes. ADDsoft handles industrial design, sheet-metal fabrication, specialized powder coating, electromechanical assembly, and quality inspection in-house—configuring screens, breath analyzers, thermal printers, scanners, or locker modules to exact site requirements.",
  },
  {
    category: "Displays",
    question: "What digital signage and LED display systems are offered?",
    answer:
      "Our display range covers Digital Signage, Digital Notice Boards, Digital Directories, Way Finders, Integrated Dashboards, Flight Information Display Systems (FIDS), Digital Standees, Environment Displays, Online Data Monitoring Displays, Indoor LED Video Walls, Outdoor LED Video Walls, Variable Message Displays, Smart TVs, LED Monitors, and Interactive Panels.",
  },
  {
    category: "Procurement",
    question: "Are ADDsoft products supplied through government and railway channels?",
    answer:
      "Yes. ADDsoft participates in government and institutional procurement including GeM (Government e-Marketplace) and IREPS (Indian Railways E-Procurement System).",
  },
  {
    category: "Support",
    question: "How do clients reach ADDsoft for technical support or service requests?",
    answer:
      "Reach our support desk via toll-free 18008891980, corporate line +91-0671 3541001, or addsoft@addsofttech.com, backed by offices across 10 cities in India.",
  },
];
