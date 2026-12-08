import type { IconName } from "./icons";

export type CategoryId = "privacy" | "service" | "corporate";

export const CATEGORIES: { id: CategoryId; label: string }[] = [
  { id: "privacy", label: "Privacy & data" },
  { id: "service", label: "Service & consumer" },
  { id: "corporate", label: "Corporate responsibility" },
];

export type Policy = {
  n: string;
  title: string;
  category: CategoryId;
  icon: IconName;
  text: string;
  audience: string;
  /** Extra search terms — topics people might type. */
  topics: string;
  href: string;
  cta: string;
  /** No dedicated page yet: card shows a notice and routes to Support. */
  unavailable?: boolean;
};

export const POLICIES: Policy[] = [
  { n: "01", title: "Privacy Policy", category: "privacy", icon: "shield", text: "How we collect, use and protect personal information.", audience: "Customers and website visitors", topics: "personal data gdpr data protection your rights information", href: "/privacy-policy", cta: "Read Privacy Policy" },
  { n: "02", title: "Terms & Conditions", category: "service", icon: "file", text: "The terms for using our website. Your service may have its own separate terms.", audience: "Website visitors", topics: "terms of use website rules", href: "/terms-and-conditions", cta: "Read Terms & Conditions" },
  { n: "03", title: "Cookie Policy", category: "privacy", icon: "sun", text: "How our website uses cookies and similar technologies.", audience: "Website visitors", topics: "cookies tracking analytics consent", href: "/cookies-policy", cta: "Read Cookie Policy" },
  { n: "04", title: "Accessibility", category: "service", icon: "eye", text: "Our accessibility information and how to ask for support.", audience: "Everyone", topics: "accessible formats large print screen reader disability", href: "/contact", cta: "Ask Support for accessibility help", unavailable: true },
  { n: "05", title: "Vulnerability Policy", category: "service", icon: "heart", text: "Support for customers in vulnerable circumstances. Not for reporting security issues.", audience: "Customers who may need extra support", topics: "extra support vulnerable circumstances help", href: "/legal-vulnerability-policy", cta: "Read Vulnerability Policy" },
  { n: "06", title: "Modern Slavery Policy", category: "corporate", icon: "users", text: "Our standing policy on preventing modern slavery and human trafficking.", audience: "Customers, suppliers and partners", topics: "human trafficking suppliers statement", href: "/modern-slavery-policy", cta: "Read Modern Slavery Policy" },
  { n: "07", title: "ESG Policy", category: "corporate", icon: "globe", text: "Our environmental, social and governance commitments.", audience: "Customers, partners and investors", topics: "environment sustainability social governance", href: "/esg-policy", cta: "Read ESG Policy" },
];

export const categoryLabel = (id: CategoryId) => CATEGORIES.find((c) => c.id === id)?.label ?? "";
