import type { NavItem } from "@/types";

export const PRIMARY_NAV: NavItem[] = [
  { label: "Company", href: "/about", dropdown: "company" },
  { label: "Capabilities", href: "/services", dropdown: "capabilities" },
  { label: "Products", href: "/products", dropdown: "products" },
  { label: "Industries", href: "/industries" },
  { label: "Investors", href: "/investors" },
];

export const COMPANY_DROPDOWN = [
  { label: "Overview", href: "/about", meta: "Heritage & leadership since 2005" },
  { label: "Clients", href: "/clients", meta: "Enterprises, PSUs & public sector" },
  { label: "Applications", href: "/case-studies", meta: "Solution deployment architectures" },
  { label: "Careers", href: "/careers", meta: "Engineering & growth opportunities" },
  { label: "Support", href: "/support", meta: "Customer care & AMC assistance" },
];

export const FOOTER_COMPANY_LINKS = [
  { label: "About ADDsoft", href: "/about" },
  { label: "Industries", href: "/industries" },
  { label: "Clients", href: "/clients" },
  { label: "Applications", href: "/case-studies" },
  { label: "Careers", href: "/careers" },
  { label: "Support", href: "/support" },
  { label: "Investors", href: "/investors" },
  { label: "Contact", href: "/contact" },
];
