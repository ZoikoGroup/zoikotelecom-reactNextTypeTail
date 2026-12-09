import type { IconName } from "./icons";

export const IMG = "/Images/about-why-zoiko";

export type Label = "commitment" | "conditional" | "verifying";
export const LABEL_TEXT: Record<Label, string> = {
  commitment: "Commitment",
  conditional: "Conditional",
  verifying: "Being verified",
};

type Service = { label: string; href: string; icon: IconName; tone: "pk" | "bl" | "vi" | "am" | "nv" };

export const AUDIENCES = [
  {
    id: "home",
    kicker: "For households",
    name: "Home",
    img: "fit-home",
    heading: "Services for home",
    services: [
      { label: "Mobile", href: "/sim-only-plans", icon: "phone", tone: "pk" },
      { label: "Broadband", href: "/broadband", icon: "wifi", tone: "bl" },
      { label: "Home phone", href: "/landlines-home-phone", icon: "call", tone: "vi" },
      { label: "Devices", href: "/devices-accessories", icon: "wrench", tone: "am" },
    ],
    notes: [
      "Availability depends on your exact address",
      "Speeds vary by property and technology",
      "Check plan terms, fees and contract length",
    ],
  },
  {
    id: "business",
    kicker: "For organisations",
    name: "Business",
    img: "fit-business",
    heading: "Services for business",
    services: [
      { label: "Business mobile", href: "/business-mobile", icon: "phone", tone: "pk" },
      { label: "Business broadband", href: "/footer-business-fibre", icon: "wifi", tone: "bl" },
      { label: "Business voice", href: "/landlines-business-voice", icon: "call", tone: "vi" },
      { label: "IoT & connectivity", href: "/iot-solutions", icon: "cpu", tone: "am" },
    ],
    notes: [
      "What’s available depends on each site’s address",
      "Business terms can differ from home plans",
      "Ask us what applies to your sites before you sign",
    ],
  },
  {
    id: "partners",
    kicker: "For partners",
    name: "Partners",
    img: "fit-partners",
    heading: "Working with us as a partner",
    services: [
      { label: "Partner programme", href: "/partners-partner-programme", icon: "handshake", tone: "pk" },
      { label: "Become a reseller", href: "/become-a-reseller", icon: "building", tone: "bl" },
      { label: "Technology partners", href: "/partners-technology-partners", icon: "cpu", tone: "vi" },
      { label: "Channel support", href: "/channel-support", icon: "headphones", tone: "am" },
    ],
    notes: [
      "Programmes have their own eligibility criteria",
      "Partner terms are agreed individually",
      "We only name partners where agreements allow",
    ],
  },
] as const satisfies readonly { id: string; kicker: string; name: string; img: string; heading: string; services: readonly Service[]; notes: readonly string[] }[];

export const REASONS: { img: string; title: string; body: string; label: Label; tone: string; note: string }[] = [
  { img: "reason-services", title: "Several services, one provider", body: "Mobile, broadband, voice, business and IoT from one company.", label: "conditional", tone: "pk", note: "Not every service is available everywhere." },
  { img: "reason-broadband", title: "A choice of broadband", body: "Full fibre (FTTP) and SOGEA broadband, depending on your address.", label: "conditional", tone: "bl", note: "Speeds depend on your property." },
  { img: "reason-terms", title: "Clear terms before you buy", body: "Contract length, charges and fees shown before you agree.", label: "commitment", tone: "vi", note: "Set out in each plan’s details." },
  { img: "reason-support", title: "UK-based support", body: "Help from our support team when you need it.", label: "verifying", tone: "am", note: "Hours vary by channel — see Contact Support." },
];

/* ---------- service-fit explorer ---------- */

export const WHO = [
  { id: "household", label: "A household" },
  { id: "business", label: "A business" },
  { id: "partner", label: "A partner" },
] as const;

export const WHAT = [
  { id: "phones", label: "Phones" },
  { id: "internet", label: "My home or office internet" },
  { id: "landline", label: "A landline" },
  { id: "devices", label: "Devices or sensors" },
  { id: "business", label: "A whole business" },
] as const;

export type WhoId = (typeof WHO)[number]["id"];
export type WhatId = (typeof WHAT)[number]["id"];

type Fit = { title: string; body: string; links: { label: string; href: string }[]; check: string };

const FITS: Record<WhatId, Fit> = {
  phones: {
    title: "Mobile plans",
    body: "SIM-only plans, eSIM and handsets, with multi-line options for families.",
    links: [{ label: "SIM-only plans", href: "/sim-only-plans" }, { label: "Mobile phones", href: "/mobile-phones" }],
    check: "Check coverage where you live and work, and the plan’s data allowance.",
  },
  internet: {
    title: "Broadband",
    body: "Full fibre (FTTP) and SOGEA broadband, depending on what reaches your address.",
    links: [{ label: "Broadband plans", href: "/broadband" }, { label: "Check availability", href: "/broadband-check-availability" }],
    check: "“Up to” speeds are a maximum — check the estimate for your property.",
  },
  landline: {
    title: "Home phone & digital voice",
    body: "Landline calling over a digital connection, with international and virtual-number options.",
    links: [{ label: "Home phone", href: "/landlines-home-phone" }, { label: "International calls", href: "/landlines-international-calls" }],
    check: "Digital voice may not work in a power cut — have another way to call 999.",
  },
  devices: {
    title: "IoT & connected devices",
    body: "Data plans and connectivity for sensors, trackers and remote equipment.",
    links: [{ label: "IoT solutions", href: "/iot-solutions" }, { label: "IoT data plans", href: "/iot-&-connectivity-data-plans" }],
    check: "Check coverage at each device’s location and how much data it will use.",
  },
  business: {
    title: "Business solutions",
    body: "Mobile, broadband, voice and IoT for your organisation, from one provider.",
    links: [{ label: "Business solutions", href: "/business-solutions" }, { label: "Managed services", href: "/managed-services" }],
    check: "Availability and terms are confirmed per site — ask before you commit.",
  },
};

const BUSINESS_FITS: Partial<Record<WhatId, Partial<Fit>>> = {
  phones: { title: "Business mobile", links: [{ label: "Business mobile", href: "/business-mobile" }, { label: "Multi-line plans", href: "/multi-line-plans" }] },
  internet: { title: "Business broadband", links: [{ label: "Business fibre", href: "/footer-business-fibre" }, { label: "Check availability", href: "/broadband-check-availability" }] },
  landline: { title: "Business voice", body: "Hosted voice, SIP/VoIP and virtual numbers for teams of any size.", links: [{ label: "Business voice", href: "/landlines-business-voice" }, { label: "SIP & VoIP", href: "/voice-sip-voip" }] },
};

export function getFit(who: WhoId | null, what: WhatId): Fit {
  const base = who === "business" ? { ...FITS[what], ...BUSINESS_FITS[what] } : FITS[what];
  if (who !== "partner") return base;
  return { ...base, links: [...base.links.slice(0, 1), { label: "Partner programme", href: "/partners-partner-programme" }] };
}

/* ---------- other sections ---------- */

export const CHECKS: { icon: IconName; tone: string; title: string; body: string }[] = [
  { icon: "pin", tone: "bl", title: "Availability at your address", body: "A postcode check isn’t the same as confirming your property." },
  { icon: "wifi", tone: "vi", title: "Speeds for your property", body: "“Up to” speeds are a maximum, not what everyone gets." },
  { icon: "file", tone: "pk", title: "Terms and fees", body: "Contract length, set-up and exit fees, and any price changes." },
  { icon: "headphones", tone: "am", title: "Support hours", body: "When each support channel is staffed." },
  { icon: "power", tone: "nv", title: "Digital voice in a power cut", body: "Have another way to call 999, especially if you rely on telecare." },
];

export const HELP = [
  { img: "help-talk", tone: "bl", kicker: "Support", title: "Talk to us", body: "Hours vary by channel — they’re listed on Contact Support.", link: "Contact Support", href: "/contact-support" },
  { img: "help-status", tone: "am", kicker: "Status", title: "Is there a problem?", body: "See published issues and planned work.", link: "Service Status", href: "/service-status" },
  { img: "help-extra", tone: "pk", kicker: "Extra support", title: "If things are harder", body: "Support if your circumstances make things difficult.", link: "Vulnerability Policy", href: "/legal-vulnerability-policy" },
];

export const STEPS = [
  { img: "step-availability", tone: "bl", title: "Check availability", link: "Check your address", href: "/broadband-check-availability" },
  { img: "step-company", tone: "vi", title: "Get to know us", link: "Our Company", href: "/about-our-story" },
  { img: "step-support", tone: "pk", title: "Ask a question", link: "Contact Support", href: "/contact-support" },
];

export const FAQS: [string, string][] = [
  ["Is this the same as the Why Zoiko Broadband page?", "No. The broadband page explains why to choose Zoiko Broadband specifically. This page covers Zoiko Telecom as a whole — mobile, broadband, voice, business and IoT."],
  ["Can you guarantee my speed?", "No. Speeds depend on your property, the technology available and your line. We show an estimate for your address before you buy, and “up to” speeds are a maximum."],
  ["Is your support available 24/7?", "Not every channel is. Hours vary by channel, and they’re listed on our Contact Support page."],
  ["Which networks do you work with?", "We only name network partners and their brands where our agreements allow us to. Each plan’s details show what applies to it."],
  ["Are there hidden fees?", "Contract length, charges and fees — including set-up and exit fees — are shown in each plan’s details before you agree."],
  ["What do the labels on each reason mean?", "“Commitment” is something we do for every plan. “Conditional” depends on the product, plan or your address. “Being verified” means we’re still confirming the detail, so check before relying on it."],
];

export const MORE = [
  { img: "more-company", kicker: "About Zoiko", title: "Our Company", body: "Who we are, with sources.", link: "Find out", href: "/about-our-story" },
  { img: "more-broadband", kicker: "Broadband", title: "Broadband plans", body: "Home broadband and full fibre.", link: "Explore", href: "/broadband" },
  { img: "more-sim", kicker: "Mobile", title: "SIM-only plans", body: "Mobile plans for you.", link: "Explore", href: "/sim-only-plans" },
];
