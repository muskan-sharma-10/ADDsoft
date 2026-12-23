import type {
  CertificationItem,
  FaqItem,
  InvestorDocumentCategory,
  OfficeLocation,
} from "@/types";

export const COMPANY = {
  legalName: "ADDsoft Technologies Limited",
  shortName: "ADDsoft Technologies",
  tagline: "Technology That Connects. Innovation That Transforms.",
  foundedYear: 2005,
  cin: "U72200OR2005PLC008408",
  email: "addsoft@addsofttech.com",
  phone: "+91-0671 3541001",
  tollFree: "18008891980",
  // WhatsApp number is not publicly verified on addsofttech.com; configure NEXT_PUBLIC_WHATSAPP_NUMBER to enable floating button.
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "",
  website: "https://www.addsofttech.com",
  headquarters:
    "Plot No: 647/2219, At: Nuapatna, Telengapentha, Cuttack - 754001, Odisha, India",
  vision:
    "To be a premier end-to-end application and product development company delivering the highest standards of IT solutions, enterprise infrastructure solutions, and manufacturing solutions—driving continuous innovation in both organizational growth and operational excellence.",
  mission:
    "To create interactive, value-driven solutions that address distinct business challenges by blending creativity with advanced technology—combining strategic thinking with people, processes, and engineering to maximize productivity and long-term value.",
  aboutSummary:
    "Established in 2005 and headquartered in Cuttack, Odisha, ADDsoft Technologies Limited blends deep business process understanding with emerging technology platforms and full-scale in-house hardware manufacturing. From self-service kiosks and LED display systems to enterprise software, IoT roadmaps, and agile IT infrastructure, we deliver integrated, scalable solutions across India.",
  procurementChannels: [
    {
      name: "Indian Railways (Ministry of Railways)",
      note: "Verified public-sector domain serving railway crew management, ticketing, and passenger information systems.",
    },
    {
      name: "GeM (Government e-Marketplace)",
      note: "Verified government procurement channel for IT hardware, self-service kiosks, and display deployments.",
    },
    {
      name: "IREPS",
      note: "Indian Railways E-Procurement System channel for railway automation and specialized hardware supply.",
    },
  ],
};

export const IMPACT_METRICS = [
  {
    label: "Established",
    value: "2005",
    detail: "Over two decades of IT, software & hardware engineering heritage",
    isVerified: true,
    numericCount: null as number | null,
    suffix: "",
  },
  {
    label: "Pan-India Offices",
    value: "10",
    detail: "Corporate HQ in Cuttack plus 9 regional branch offices across India",
    isVerified: true,
    numericCount: 10,
    suffix: "",
  },
  {
    label: "ISO Certifications",
    value: "4",
    detail: "Quality, Environment, IT Service & Information Security standards",
    isVerified: true,
    numericCount: 4,
    suffix: "",
  },
  {
    label: "Projects Delivered",
    value: "TBD",
    detail: "Verified project count to be added from official company records",
    isVerified: false,
    numericCount: null as number | null,
    suffix: "",
  },
];

export const OFFICES: OfficeLocation[] = [
  {
    city: "Cuttack (HQ)",
    label: "Corporate & Registered Office",
    address:
      "Plot No: 647/2219, At: Nuapatna, Telengapentha, Cuttack - 754001, Odisha, India",
    isHeadquarters: true,
  },
  {
    city: "Mumbai",
    label: "Regional Branch Office",
    address:
      "Office No. 304, Omega Business Park, 3rd Floor, Road No-33, Wagle Industrial Estate, MIDC, Thane (West), Maharashtra - 400604",
  },
  {
    city: "New Delhi",
    label: "Regional Branch Office",
    address:
      "A-85 (Second Floor), DDA Shed, Okhla Industrial Area, Phase 2, New Delhi - 110020",
  },
  {
    city: "Bengaluru",
    label: "Regional Branch Office",
    address:
      "103, 2nd Main Road, Banashankari 3rd Stage, 3rd Phase, Bangalore - 560085, Karnataka",
  },
  {
    city: "Pune",
    label: "Regional Branch Office",
    address:
      "Office No. A-102 & B-104, Gera Imperium Oasis, Finolex Chowk, Pimpri, Pune - 411018, Maharashtra",
  },
  {
    city: "Chennai",
    label: "Regional Branch Office",
    address:
      "Old No. 602 / New No. 442, Anna Salai, Parsn Manere, B-Wing, Flat No. 6, 7th Floor, Thousand Lights, Chennai - 600006",
  },
  {
    city: "Hyderabad",
    label: "Regional Branch Office",
    address:
      "1003 & 1004, First Floor, Emerald House, Door No. 1-7-264, S.D. Road, Secunderabad - 500003",
  },
  {
    city: "Kolkata",
    label: "Regional Branch Office",
    address: "34A, Metcalfe Street, 3rd Floor, Kolkata - 700013",
  },
  {
    city: "Ahmedabad",
    label: "Regional Branch Office",
    address:
      "Office No: A-408, Money Plant High Street, Jagatpur Road, SG Highway, Nr. BSNL Office, Gota, Ahmedabad, Gujarat - 382470",
  },
  {
    city: "Visakhapatnam",
    label: "Regional Branch Office",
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
    scope: "Responsible operational practices designed to minimize environmental impact across facilities.",
    iconName: "leaf",
  },
  {
    code: "ISO/IEC 20000-1:2011",
    title: "IT Service Management System",
    scope: "Structured IT service delivery, incident handling, and enterprise infrastructure support standards.",
    iconName: "server",
  },
  {
    code: "ISO/IEC 27001:2013",
    title: "Information Security Management",
    scope: "Rigorous security controls protecting corporate systems, client environments, and data integrity.",
    iconName: "lock",
  },
];

export const WHY_CHOOSE_STRENGTHS = [
  {
    title: "End-to-End Engineering",
    description:
      "From industrial enclosure fabrication and powder coating to embedded software and enterprise applications, we manage product development comprehensively in-house.",
  },
  {
    title: "Customized Solutions",
    description:
      "Every kiosk, signage network, vending system, and enterprise software rollout is tailored to client workflows, site conditions, and integration requirements.",
  },
  {
    title: "Integrated Hardware + Software",
    description:
      "Our solutions combine durable steel hardware, peripherals, and remote management software into unified systems built for continuous public and industrial operation.",
  },
  {
    title: "Certified Quality & Security",
    description:
      "Operations are aligned with ISO 9001:2015, ISO 14001:2015, ISO/IEC 20000-1:2011, and ISO/IEC 27001:2013 management frameworks.",
  },
  {
    title: "Pan-India Implementation Footprint",
    description:
      "Headquartered in Cuttack with regional branch offices in 9 major Indian cities supporting enterprise, PSU, railway, and government deployments.",
  },
  {
    title: "Lifecycle Support & AMC",
    description:
      "Dedicated support channels, toll-free customer assistance, software/driver resources, and proactive maintenance keep mission-critical systems running.",
  },
];

export const INVESTOR_CATEGORIES: InvestorDocumentCategory[] = [
  {
    title: "Annual Reports",
    description: "Published corporate annual reports and performance disclosures for stakeholders.",
    periodNote: "FY 2020–21 through FY 2024–25",
    hrefNote: "Document links pending direct PDF hosting from official investor portal",
  },
  {
    title: "Financials & Annual Returns",
    description: "Audited financial statements and statutory annual return filings.",
    periodNote: "Available per regulatory filing schedule",
    hrefNote: "Document links pending direct PDF hosting from official investor portal",
  },
  {
    title: "Initial Public Offer (IPO) & DRHP",
    description: "Draft Red Herring Prospectus (DRHP) and public issue disclosures.",
    periodNote: "SME listing filings (NSE Emerge targeted per public disclosures)",
    hrefNote: "Link official SEBI/exchange PDF filings prior to launch",
  },
  {
    title: "Shareholding Pattern",
    description: "Shareholder category breakdowns and equity ownership records.",
    periodNote: "FY 2022–23 through FY 2024–25",
    hrefNote: "Document links pending direct PDF hosting from official investor portal",
  },
  {
    title: "Corporate Governance & Policies",
    description: "Chartered documents, board policies, codes of conduct, and governance disclosures.",
    periodNote: "Updated as mandated by applicable corporate regulations",
    hrefNote: "Document links pending direct PDF hosting from official investor portal",
  },
  {
    title: "Investor Grievances",
    description: "Dedicated compliance contact channel for shareholder queries and grievance redressal.",
    periodNote: "Direct escalation via corporate office",
    hrefNote: "Email: addsoft@addsofttech.com | Tel: +91-0671 3541001",
  },
];

export const FAQS: FaqItem[] = [
  {
    category: "Products",
    question: "What types of self-service kiosks does ADDsoft Technologies manufacture?",
    answer:
      "We design and manufacture Information Kiosks (including the ATINF model), Bill Payment Kiosks, Railway Crew Management System (CMS) and PNR Kiosks, Safety Training Kiosks (STK) and Group Training Systems (GTS), Restaurant Self-Ordering Kiosks, and BFSI kiosks including Passbook Printing Kiosks and UPI Coin Changers.",
  },
  {
    category: "Manufacturing",
    question: "Can kiosks and enclosures be customized for specific industrial or public environments?",
    answer:
      "Yes. ADDsoft operates in-house manufacturing, prototyping, assembly, and quality control using superior-grade steel cabinets finished with specialized powder coatings. Enclosures, screen configurations, and integrated peripherals such as thermal printers, scanners, or breath analyzers are configured based on project requirements.",
  },
  {
    category: "Digital Signage",
    question: "How is content managed across multi-location Digital Signage deployments?",
    answer:
      "Our AT-Signage platform supports centralized, remote-controlled content distribution across distributed screens—enabling images, videos, scrollable tickers, and web/HTML layouts for digital notice boards, directories, wayfinders, dashboards, FIDS, and standees.",
  },
  {
    category: "Services",
    question: "Does ADDsoft provide both software development and IT infrastructure services?",
    answer:
      "Yes. Alongside hardware manufacturing, we provide IT Infrastructure Services (design, build, run, and agile management), Enterprise Application & Web Development, Web Hosting & Co-location, IoT roadmap consulting, End-User Computing support, and enterprise software including ERP, Payroll, and Warehouse Management systems.",
  },
  {
    category: "Support",
    question: "How can organizations reach ADDsoft for technical support or service requests?",
    answer:
      "You can contact our support team via our toll-free number 18008891980, corporate line +91-0671 3541001, or email addsoft@addsofttech.com. We also support clients across India through our regional branch offices in Mumbai, New Delhi, Bengaluru, Pune, Chennai, Hyderabad, Kolkata, Ahmedabad, and Visakhapatnam.",
  },
  {
    category: "Procurement",
    question: "Are ADDsoft products available for government and railway procurement?",
    answer:
      "Yes. ADDsoft Technologies participates in government and institutional procurement through platforms including GeM (Government e-Marketplace) and IREPS (Indian Railways E-Procurement System), supporting Ministry of Railways and PSU requirements.",
  },
];
