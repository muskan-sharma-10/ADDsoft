export interface OfficeLocation {
  city: string;
  label: string;
  address: string;
  isHeadquarters?: boolean;
}

export interface CertificationItem {
  code: string;
  title: string;
  scope: string;
  iconName: "shield" | "leaf" | "server" | "lock";
}

export interface ServiceItem {
  slug: string;
  title: string;
  shortTitle: string;
  category: string;
  iconName:
    | "server"
    | "code"
    | "globe"
    | "monitor"
    | "cpu"
    | "factory"
    | "cloud"
    | "compass";
  summary: string;
  overview: string;
  image: string;
  capabilities: string[];
  deliverables: string[];
  benefits: string[];
  relatedSlugs: string[];
}

export type ProductCategory =
  | "Self-Service Kiosks"
  | "Digital Displays & Signage"
  | "Vending & Automation"
  | "Enterprise Software";

export interface ProductSpec {
  label: string;
  value: string;
  verified: boolean;
}

export interface ProductItem {
  slug: string;
  name: string;
  modelCode?: string;
  category: ProductCategory;
  featured: boolean;
  layoutVariant?: "hero" | "wide" | "tall" | "standard";
  tagline: string;
  shortDescription: string;
  overview: string;
  image: string;
  imageNote?: string;
  features: string[];
  applications: string[];
  benefits: string[];
  specifications: ProductSpec[];
  relatedSlugs: string[];
}

export interface IndustryItem {
  id: string;
  name: string;
  shortName: string;
  iconName:
    | "landmark"
    | "train"
    | "factory"
    | "heartPulse"
    | "shoppingBag"
    | "building"
    | "utensils";
  summary: string;
  verifiedContext: string;
  solutions: string[];
  image: string;
  featuredProducts: string[];
}

export interface CaseStudyItem {
  slug: string;
  title: string;
  industry: string;
  isPlaceholder: boolean;
  statusLabel: string;
  challenge: string;
  solution: string;
  outcome: string;
  image: string;
  tags: string[];
}

export interface FaqItem {
  question: string;
  answer: string;
  category: string;
}

export interface CareerRole {
  id: string;
  title: string;
  department: string;
  location: string;
  type: string;
  summary: string;
  highlights: string[];
}

export interface InvestorDocumentCategory {
  title: string;
  description: string;
  periodNote: string;
  hrefNote: string;
}

export interface NavItem {
  label: string;
  href: string;
  megaMenu?: "services" | "products";
}

export interface ContactPayload {
  fullName: string;
  email: string;
  phone: string;
  companyName: string;
  interest: string;
  message: string;
}
