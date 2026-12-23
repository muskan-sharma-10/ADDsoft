import type { NavItem } from "@/types";

export const PRIMARY_NAV: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services", megaMenu: "services" },
  { label: "Products", href: "/products", megaMenu: "products" },
  { label: "Industries", href: "/industries" },
  { label: "Clients", href: "/clients" },
  { label: "Investors", href: "/investors" },
  { label: "Contact Us", href: "/contact" },
];

export const FOOTER_QUICK_LINKS = [
  { label: "About Us", href: "/about" },
  { label: "Industries", href: "/industries" },
  { label: "Clients", href: "/clients" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Careers", href: "/careers" },
  { label: "Support", href: "/support" },
  { label: "Investors", href: "/investors" },
  { label: "Contact Us", href: "/contact" },
];
