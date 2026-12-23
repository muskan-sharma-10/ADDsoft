export interface OfficeLocation {
  city: string;
  label: string;
  address: string;
  isHeadquarters?: boolean;
}

export interface CertificationItem {
  code: string;
  title: string;
  certificateNumber: string;
  issuedDate: string;
  expiryDate: string;
  issuedEntity: string;
  issuer: string;
  statusNote: string;
  iconName: "shield" | "leaf" | "server" | "lock";
}

export interface ClientLogo {
  name: string;
  src: string;
  sector: string;
}

export interface SocialLink {
  label: string;
  href: string;
}

export interface ServiceItem {
  slug: string;
  index: string;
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
  | "Self Service Kiosk"
  | "Digital Signage"
  | "BFSI"
  | "Software"
  | "End User Computing"
  | "Vending Machines"
  | "LED Display"
  | "Other Products";

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductItem {
  slug: string;
  index: string;
  name: string;
  modelCode?: string;
  category: ProductCategory;
  featured: boolean;
  tagline: string;
  shortDescription: string;
  overview: string;
  image: string;
  features: string[];
  applications: string[];
  benefits: string[];
  specifications: ProductSpec[];
  relatedSlugs: string[];
}

export interface IndustryItem {
  id: string;
  index: string;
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
  context: string;
  solutions: string[];
  image: string;
  featuredProducts: string[];
}

export interface ApplicationStory {
  slug: string;
  index: string;
  title: string;
  sector: string;
  context: string;
  architecture: string;
  deploymentNote: string;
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
  href: string | null;
  statusNote?: string;
}

export interface NavItem {
  label: string;
  href: string;
  dropdown?: "company" | "capabilities" | "products";
}
