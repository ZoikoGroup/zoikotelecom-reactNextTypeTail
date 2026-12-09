import type { IconName } from "./icons";

export type SupplyArea = { id: string; label: string; short: string; icon: IconName; color: string; why: string; look: string };

/** Example categories only — not a list of our suppliers. */
export const SUPPLY_AREAS: SupplyArea[] = [
  { id: "devices", label: "Devices", short: "Devices", icon: "phone", color: "#3d7bff", why: "Phones, tablets and accessories are often made through long, global manufacturing chains.", look: "Where products are made and how labour risks are checked with suppliers." },
  { id: "network", label: "Network equipment", short: "Network kit", icon: "server", color: "#7b3fe4", why: "Network hardware relies on components and raw materials sourced across many countries.", look: "Where components come from and what standards suppliers apply to their own suppliers." },
  { id: "field", label: "Field works", short: "Field works", icon: "wrench", color: "#e0127c", why: "Installation and civil works can involve subcontracted and agency labour.", look: "How contractors recruit and pay their workers, and check their right to work." },
  { id: "logistics", label: "Logistics", short: "Logistics", icon: "truck", color: "#a3237d", why: "Warehousing and delivery often rely on temporary and agency workers.", look: "Working conditions, agency use and how workers can raise concerns on site." },
  { id: "support", label: "Support services", short: "Support services", icon: "headphones", color: "#1b2a6b", why: "Cleaning, security and outsourced services are sectors with known labour risks.", look: "Pay, hours and recruitment practices at the providers we use." },
];
