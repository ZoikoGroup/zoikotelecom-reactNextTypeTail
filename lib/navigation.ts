export type NavLink = {
  readonly label: string;
  readonly href: string;
};

export type NavSection = {
  readonly id: string;
  readonly title: string;
  readonly icon:
    | "smartphone"
    | "wifi"
    | "phone"
    | "briefcase"
    | "network"
    | "laptop"
    | "headphones"
    | "info"
    | "handshake"
    | "layers";
  readonly href: string;
  readonly links: readonly NavLink[];
};

export const FOOTER_TAGLINE =
  "Connecting people, places and businesses across the UK." as const;

export const FOOTER_CONTACT = {
  addressTitle: "UK Headquarters",
  addressLines: ["35 Berkeley Square,", "London W1J 5BF"],
  phone: { label: "020 8154 4880", href: "tel:02081544880" },
  email: {
    label: "hello@zoikotelecom.com",
    href: "mailto:hello@zoikotelecom.com",
  },
} as const;

export const FOOTER_SOCIALS = [
  {
    id: "facebook",
    label: "Facebook",
    href: "https://www.facebook.com/zoikotelecom/",
  },
  {
    id: "instagram",
    label: "Instagram",
    href: "https://www.instagram.com/zoiko_telecom/",
  },
  { id: "x", label: "X", href: "https://x.com/zoikotelecom" },
  { id: "linkedin", label: "LinkedIn", href: "#" },
  {
    id: "youtube",
    label: "YouTube",
    href: "https://www.youtube.com/@zoikotelecom",
  },
] as const;

/** Row 1 */
export const FOOTER_TOP_SECTIONS: readonly NavSection[] = [
  {
    id: "mobile",
    title: "Mobile",
    icon: "smartphone",
    href: "/ee-mobile-plans",
    links: [
      { label: "Mobile Plans", href: "/footer-mobile-mobile-plans" },
      { label: "Phone & SIM Plans", href: "/sim-only-plans" },
      { label: "Multi-line Plans", href: "/multi-line-plans" },
      { label: "Roaming & International", href: "/roaming-international" },
      { label: "eSIM", href: "/esim" },
      { label: "Student & Youth Plans", href: "/student-youth-plans" },
    ],
  },
  {
    id: "broadband",
    title: "Broadband & Fibre",
    icon: "wifi",
    href: "/broadband-fibre",
    links: [
      { label: "Broadband Plans", href: "/footer-bb-broadband-plans" },
      { label: "Full Fibre", href: "/footer-broadband-full-fibre" },
      { label: "Ultrafast Broadband", href: "/footer-ultra-broadband" },
      { label: "Home Broadband", href: "/footer-home-broadband" },
      { label: "Business Fibre", href: "/footer-business-fibre" },
      { label: "Check Availability", href: "/footer-broadband-check-availability" },
    ],
  },
  {
    id: "landlines",
    title: "Landlines & Voice",
    icon: "phone",
    href: "/landlines",
    links: [
      { label: "Home Phone", href: "/landlines-home-phone" },
      { label: "Business Voice", href: "/landlines-business-voice" },
      { label: "SIP & VoIP", href: "/voice-sip-voip" },
      { label: "Virtual Numbers", href: "/landlines-virtual-numbers" },
      { label: "Call Features", href: "/call-features" },
      { label: "International Calling", href: "/international-calling" },
    ],
  },
  {
    id: "business",
    title: "Business",
    icon: "briefcase",
    href: "/business-solutions",
    links: [
      { label: "Business Solutions", href: "/business-solutions" },
      { label: "Connectivity & Cloud", href: "/connectivity-cloud" },
      { label: "Mobile for Business", href: "/mobile-for-business" },
      { label: "Unified Communications", href: "/unified-communications" },
      { label: "IT & Network Services", href: "/it-network-serivices" },
      { label: "Sector Solutions", href: "/sector-solutions" },
    ],
  },
  {
    id: "iot",
    title: "IoT & Connectivity",
    icon: "network",
    href: "#",
    links: [
      { label: "IoT Solutions", href: "/iot-solutions" },
      { label: "SIM for IoT", href: "/iot-sim" },
      { label: "Fleet & Asset Tracking", href: "/fleet-asset-tracking" },
      { label: "Smart Connectivity", href: "/iot-smart-connectivity" },
      { label: "Private Networks", href: "/iot-private-networks" },
      { label: "IoT Use Cases", href: "/iot-use-cases" },
    ],
  },
] as const;

/** Row 2 */
export const FOOTER_BOTTOM_SECTIONS: readonly NavSection[] = [
  {
    id: "devices",
    title: "Devices",
    icon: "laptop",
    href: "/phone-equipment",
    links: [
      { label: "Mobile Phones", href: "/mobile-phones" },
      { label: "Tablets", href: "/tablets" },
      { label: "Laptops", href: "/laptops" },
      { label: "Routers & Hubs", href: "/dev-routers-hub" },
      { label: "Accessories", href: "/footer-accessories" },
      { label: "Trade In & Upgrade", href: "/trade-in-upgrade" },
    ],
  },
  {
    id: "support",
    title: "Support",
    icon: "headphones",
    href: "/faqs",
    links: [
      { label: "Help Centre & FAQs", href: "/help-center-faqs" },
      { label: "Billing & Payments", href: "/support-billing-payments" },
      { label: "Manage My Account", href: "/dashboard" },
      { label: "Help Centre", href: "/help-centre" },
      { label: "Billing & Payments", href: "#" },
      { label: "Manage My Account", href: "/support-manage-my-account" },
      { label: "Troubleshoot a Service", href: "/support-troubleshoot-a-service" },
      { label: "Service Status", href: "/service-status" },
      { label: "Technical Support", href: "#" },
      { label: "Contact Support", href: "/contact-support" },
      { label: "Help Centre", href: "/support-help-center" },
      { label: "Billing & Payments", href: "#" },
      { label: "Manage My Account", href: "/support-manage-my-account" },
      { label: "Troubleshoot a Service", href: "/support-troubleshoot-a-service" },
      { label: "Service Status", href: "#" },
      { label: "Technical Support", href: "/support-technical-support" },
      { label: "Contact Support", href: "/contact" },
    ],
  },
  {
    id: "about",
    title: "About Zoiko",
    icon: "info",
    href: "/about-us",
    links: [
      { label: "Our Company", href: "/about-our-story" },
      { label: "Why Zoiko", href: "/about-why-zoiko" },
      { label: "Leadership & Governance", href: "/leadership-board" },
      { label: "Sustainability (ESG)", href: "/sustainability-esg" },
      { label: "Careers", href: "/careers-at-zoiko" },
      { label: "Our Network", href: "/about-our-network" },
      { label: "Contact Us", href: "/contact" },
    ],
  },
  {
    id: "partners",
    title: "Partners",
    icon: "handshake",
    href: "/become-a-reseller",
    links: [
      { label: "Partner Programme", href: "/partners-partner-programme" },
      { label: "Become a Partner", href: "/become-a-reseller" },
      { label: "Partner Resources", href: "#" },
      { label: "Technology Partners", href: "/partners-technology-partners" },
      { label: "Channel Support", href: "/channel-support" },
      { label: "Partner Login", href: "/partner-login" },
    ],
  },
  {
    id: "resources",
    title: "News & Resources",
    icon: "layers",
    href: "/blogs-news",
    links: [
      { label: "News", href: "/footer-news-news" },
      { label: "Blogs", href: "/blogs-news" },
      { label: "Press Releases", href: "/press-releases" },
      { label: "Case Studies", href: "#" },
      { label: "Insights & Guides", href: "/footer-news-insights-guides" },
      { label: "FAQs", href: "/faqs" },
    ],
  },
] as const;

export const FOOTER_POLICY_LINKS: readonly NavLink[] = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms-and-conditions" },
  { label: "Cookie Policy", href: "/cookies-policy" },
  { label: "Accessibility", href: "/legal-accessibility" },
  { label: "Modern Slavery Policy", href: "/legal-modern-slavery-policy" },
  { label: "ESG Policy", href: "/legal-esg-policy" },
  { label: "Zoiko Policies", href: "/legal-zoiko-policies" },
  { label: "Vulnerability Policy", href: "/legal-vulnerability-policy" },
] as const;

export const FOOTER_LEGAL = [
  "© 2026 Zoiko Telecom Ltd is Registered in England and Wales (No. 15021457). Information Commissioner's Office Registration Number ZB585887. All rights reserved.",
  "VAT Registration Number: 465 1110 23",
] as const;
