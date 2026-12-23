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
    "Plot No: 647/2219, At: Nuapatna, Telengapentha, Cuttack - 754001, Odisha, India",
  vision:
    "To be a premier end-to-end application and product development company delivering the highest standards of IT solutions, enterprise infrastructure solutions, and manufacturing solutions—driving continuous innovation in both organizational growth and operational excellence.",
  mission:
    "To create interactive, value-driven solutions that address distinct business challenges by blending creativity with advanced technology—combining strategic thinking with people, processes, and engineering to maximize productivity and long-term value.",
  aboutSummary:
    "Established in 2005 and headquartered in Cuttack, Odisha, ADDsoft Technologies Limited unites software engineering, IT infrastructure services, and full-scale in-house hardware manufacturing. We design, fabricate, and deploy self-service kiosks, commercial LED video walls, digital signage ecosystems, and enterprise software platforms across India.",
  procurementChannels: [
    {
      name: "Indian Railways",
      detail: "Ministry of Railways — crew management, ticketing & passenger display infrastructure",
    },
    {
      name: "GeM",
      detail: "Government e-Marketplace — verified institutional procurement channel",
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
 * Genuine verified client logos sourced directly from https://www.addsofttech.com/clients.html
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

export const HERITAGE_FACTS = [
  { label: "Established", value: "2005", detail: "Cuttack, Odisha — registered public limited company" },
  { label: "Regional Presence", value: "10 Cities", detail: "Headquarters plus nine branch offices across India" },
  { label: "Certified Standards", value: "4 ISO", detail: "Quality, environment, IT service & information security" },
  { label: "Core Discipline", value: "End-to-End", detail: "In-house steel fabrication, software & deployment" },
];

export const OFFICES: OfficeLocation[] = [
  {
    city: "Cuttack",
    label: "Corporate & Registered Office",
    address:
      "Plot No: 647/2219, At: Nuapatna, Telengapentha, Cuttack - 754001, Odisha, India",
    isHeadquarters: true,
  },
  {
    city: "Mumbai",
    label: "Regional Office",
    address:
      "Office No. 304, Omega Business Park, 3rd Floor, Road No-33, Wagle Industrial Estate, MIDC, Thane (West), Maharashtra - 400604",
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
      "103, 2nd Main Road, Banashankari 3rd Stage, 3rd Phase, Bangalore - 560085, Karnataka",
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
      "Office No: A-408, Money Plant High Street, Jagatpur Road, SG Highway, Nr. BSNL Office, Gota, Ahmedabad, Gujarat - 382470",
  },
  {
    city: "Visakhapatnam",
    label: "Regional Office",
    address:
      "Flat No: S-5, 2nd Floor, Classic Plaza, Near Saraswati Park, Dabagardens, Visakhapatnam, A.P. - 530020",
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    code: "ISO 9001:2015",
    title: "Quality Management Systems",
    scope: "Consistent quality processes across software engineering, IT services, and hardware manufacturing.",
    iconName: "shield",
  },
  {
    code: "ISO 14001:2015",
    title: "Environmental Management System",
    scope: "Structured environmental responsibility across manufacturing and operational facilities.",
    iconName: "leaf",
  },
  {
    code: "ISO/IEC 20000-1:2011",
    title: "IT Service Management System",
    scope: "Disciplined IT service delivery, incident management, and enterprise infrastructure support.",
    iconName: "server",
  },
  {
    code: "ISO/IEC 27001:2013",
    title: "Information Security Management",
    scope: "Verified security controls protecting corporate systems, client environments, and data integrity.",
    iconName: "lock",
  },
];

export const INVESTOR_CATEGORIES: InvestorDocumentCategory[] = [
  {
    title: "Annual Reports",
    description: "Published corporate annual reports and performance disclosures for stakeholders.",
    periodNote: "FY 2020–21 through FY 2024–25",
    href: "https://www.addsofttech.com/Annual-Report.html",
  },
  {
    title: "Financials & Annual Returns",
    description: "Audited financial statements and statutory annual return filings.",
    periodNote: "Published per regulatory schedule",
    href: "https://www.addsofttech.com/financials.html",
  },
  {
    title: "Initial Public Offer (IPO)",
    description: "Draft Red Herring Prospectus (DRHP) and public issue filings.",
    periodNote: "Public issue disclosures",
    href: "https://www.addsofttech.com/ipo.html",
  },
  {
    title: "Shareholding Pattern",
    description: "Shareholder category breakdowns and equity ownership records.",
    periodNote: "FY 2022–23 through FY 2024–25",
    href: "https://www.addsofttech.com/shareholding-pattern.html",
  },
  {
    title: "Corporate Policies",
    description: "Chartered documents, board policies, codes of conduct, and governance disclosures.",
    periodNote: "Official governance repository",
    href: "https://www.addsofttech.com/polices.html",
  },
  {
    title: "Investor Grievances",
    description: "Dedicated compliance contact channel for shareholder queries and grievance redressal.",
    periodNote: "Direct corporate desk",
    href: "mailto:addsoft@addsofttech.com",
  },
];

export const FAQS: FaqItem[] = [
  {
    category: "Kiosks",
    question: "What types of self-service kiosks does ADDsoft Technologies manufacture?",
    answer:
      "We design and manufacture Information Kiosks (ATINF), Bill Payment Kiosks, Railway Crew Management System (CMS) and PNR Kiosks, Safety Training Kiosks (STK / ASTK) and Group Training Systems (GTS), Restaurant Self-Ordering Kiosks, and BFSI kiosks including Passbook Printing Kiosks and UPI Coin Changers.",
  },
  {
    category: "Manufacturing",
    question: "Are steel enclosures and hardware peripherals customized in-house?",
    answer:
      "Yes. ADDsoft handles rapid industrial design, sheet-metal fabrication, specialized powder coating, electromechanical assembly, and quality inspection in-house—configuring screens, breath analyzers, thermal printers, scanners, or locker modules to exact site requirements.",
  },
  {
    category: "Displays",
    question: "How does AT-Signage manage multi-location displays?",
    answer:
      "AT-Signage provides centralized, remote-controlled scheduling and content distribution across distributed locations—supporting video, imagery, scrollable tickers, HTML/web dashboards, digital notice boards, wayfinders, FIDS, and indoor/outdoor LED video walls.",
  },
  {
    category: "Procurement",
    question: "Are ADDsoft products procured through government and railway channels?",
    answer:
      "Yes. ADDsoft actively supplies government bodies, PSUs, defense, and the Ministry of Railways through GeM (Government e-Marketplace) and IREPS (Indian Railways E-Procurement System).",
  },
  {
    category: "Support",
    question: "How do clients reach ADDsoft for technical support or AMC?",
    answer:
      "Reach our support desk via toll-free 18008891980, corporate line +91-0671 3541001, or addsoft@addsofttech.com, backed by field teams across 10 cities in India.",
  },
];
