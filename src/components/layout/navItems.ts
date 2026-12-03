// navItems.ts — one list of links, reused by Navbar and Footer (edit once, updates both)
import type { NavItem } from "@/types";

export const navItems: NavItem[] = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Contact", to: "/contact" },
];
