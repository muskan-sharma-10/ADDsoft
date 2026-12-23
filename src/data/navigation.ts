import type { NavItem } from "@/types";

export const PRIMARY_NAV: NavItem[] = [
  { label: "Company", href: "/about", dropdown: "company" },
  { label: "Capabilities", href: "/services", dropdown: "capabilities" },
  { label: "Products", href: "/products", dropdown: "products" },
  { label: "Industries", href: "/industries" },
  { label: "Investors", href: "/investors" },
];

export const COMPANY_DROPDOWN = [
  { label: "Overview", href: "/about", meta: "Heritage & mission since 2005" },
  { label: "Clients", href: "/clients", meta: "Enterprises, PSUs & public sector" },
  { label: "Applications", href: "/case-studies", meta: "Product deployment architectures" },
  { label: "Careers", href: "/careers", meta: "Engineering & growth roles" },
  { label: "Support", href: "/support", meta: "Customer care & AMC assistance" },
  { label: "E-Waste", href: "/e-waste", meta: "Handling & recycling responsibility" },
];

export const FOOTER_COMPANY_LINKS = [
  { label: "About ADDsoft", href: "/about" },
  { label: "Industries", href: "/industries" },
  { label: "Clients", href: "/clients" },
  { label: "Applications", href: "/case-studies" },
  { label: "Careers", href: "/careers" },
  { label: "Support", href: "/support" },
  { label: "Investors", href: "/investors" },
  { label: "E-Waste Management", href: "/e-waste" },
  { label: "Contact", href: "/contact" },
];
