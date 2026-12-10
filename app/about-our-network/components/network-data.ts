import type { IconName } from "./icons";

export const IMG = "/Images/about-our-network";
export const OFCOM_URL = "https://checker.ofcom.org.uk/";

export type Tone = "pk" | "vi" | "gr" | "bl" | "am";

export const LAYERS: { img: string; icon: IconName; tone: Tone; kicker: string; title: string; body: string }[] = [
  { img: "layer-device", icon: "phone", tone: "pk", kicker: "Your device", title: "Phone, router or SIM", body: "Your phone, router or connected device sends and receives data." },
  { img: "layer-access", icon: "wifi", tone: "vi", kicker: "Access", title: "Mast or fibre line", body: "Signals travel to a nearby mast, or along a line to a street cabinet or exchange." },
  { img: "layer-wholesale", icon: "server", tone: "gr", kicker: "Partner network", title: "Wholesale infrastructure", body: "Much of this physical network is built and run by wholesale partners." },
  { img: "layer-core", icon: "globe", tone: "bl", kicker: "Core & internet", title: "Out to the world", body: "Traffic is routed through core networks and on to the internet." },
];

export type ServiceId = "mobile" | "broadband" | "phone" | "business" | "iot";

export const SERVICES: {
  id: ServiceId; tab: string; icon: IconName; tone: Tone; img: string;
  title: string; connects: string; check: string; affects: string;
  cta: { label: string; href: string };
}[] = [
  {
    id: "mobile", tab: "Mobile", icon: "phone", tone: "pk", img: "service-mobile",
    title: "SIM-only and mobile plans",
    connects: "Through mobile masts on a partner network, using 4G or 5G where available.",
    check: "Use the Ofcom checker for predicted indoor and outdoor coverage at your postcode.",
    affects: "Buildings, hills, distance from masts, and how busy the network is.",
    cta: { label: "See mobile plans", href: "/sim-only-plans" },
  },
  {
    id: "broadband", tab: "Broadband", icon: "wifi", tone: "gr", img: "help-steps",
    title: "Home broadband",
    connects: "Over full fibre (FTTP) or fibre to the cabinet (FTTC), depending on the line to your address.",
    check: "Ask us to check your address — we’ll tell you which line type and speeds are expected.",
    affects: "Line type, distance from the cabinet, in-home Wi-Fi and the number of devices in use.",
    cta: { label: "See broadband plans", href: "/home-broadband" },
  },
  {
    id: "phone", tab: "Home phone", icon: "call", tone: "am", img: "help-area",
    title: "Digital home phone",
    connects: "Over your broadband connection, as UK landlines move from copper to digital.",
    check: "Your phone service depends on a working broadband line at your address.",
    affects: "Power cuts and broadband faults — a digital line may stop working during either.",
    cta: { label: "See home phone", href: "/landlines-home-phone" },
  },
  {
    id: "business", tab: "Business", icon: "briefcase", tone: "vi", img: "help-status",
    title: "Business connectivity",
    connects: "Mobile, broadband and voice for one site or many, using the same partner networks.",
    check: "We check each site’s line type and coverage before recommending anything.",
    affects: "Each site’s building, location and line — one site can differ from the next.",
    cta: { label: "Business solutions", href: "/business-solutions" },
  },
  {
    id: "iot", tab: "IoT", icon: "cpu", tone: "bl", img: "faq",
    title: "IoT and connected devices",
    connects: "Data SIMs in sensors, trackers and devices, using mobile networks where available.",
    check: "Check coverage where devices will be installed, not just where you are.",
    affects: "Device placement, enclosures, signal strength and data usage patterns.",
    cta: { label: "IoT solutions", href: "/iot-solutions" },
  },
];

export const HELP: { img: string; icon: IconName; tone: Tone; title: string; body: string; link: string; href: string }[] = [
  { img: "help-status", icon: "alert", tone: "pk", title: "Something not working now?", body: "Check service status for known problems.", link: "Service status", href: "/service-status" },
  { img: "help-steps", icon: "wrench", tone: "bl", title: "Fix it step by step", body: "Guided troubleshooting for mobile, broadband and phone.", link: "Technical support", href: "/support-technical-support" },
  { img: "help-area", icon: "headphones", tone: "gr", title: "Ask about your area", body: "We’ll check broadband or business sites for you.", link: "Contact us", href: "/contact-support" },
];

export const BUSINESS_POINTS = [
  "Check each site’s line type and coverage",
  "Mobile, broadband and voice together",
  "Talk to a person about your needs",
];

export const CLAIMS = [
  "The UK’s fastest network",
  "100% coverage",
  "Never goes down",
  "Guaranteed speeds everywhere",
  "The most reliable network",
];

export const FAQS: [string, string][] = [
  ["Does Zoiko have its own network?", "No. Zoiko Telecom uses wholesale partner networks to deliver mobile, broadband and phone services. We’ll only name a partner where our agreement allows it."],
  ["Will I get 5G?", "5G is available in some areas on a compatible phone and plan. Use the Ofcom checker to see predicted 5G coverage at your postcode — where there’s no 5G, you’ll use 4G."],
  ["Can I get full fibre?", "It depends on the line to your address. Some addresses have full fibre (FTTP), others fibre to the cabinet (FTTC). Ask us to check and we’ll tell you what’s available."],
  ["Is the coverage map a guarantee?", "No. Coverage maps show predictions. Real signal can vary with buildings, terrain, weather and how busy the network is — especially indoors."],
  ["My service isn’t working — is it the network?", "Check service status first for known problems. If nothing is listed, try our step-by-step troubleshooting or contact us so we can look into it."],
  ["Will my home phone work in a power cut?", "Digital home phone services usually stop working in a power cut or broadband fault, unless you have a battery backup. Keep a charged mobile phone to call 999, and tell us if you rely on your landline — extra help may be available."],
];

export const MORE = [
  { img: "more-sim", kicker: "Mobile", title: "SIM-only plans", body: "Mobile plans on our partner network.", link: "See plans", href: "/sim-only-plans" },
  { img: "more-broadband", kicker: "Broadband", title: "Broadband plans", body: "Fibre broadband where available.", link: "See plans", href: "/home-broadband" },
  { img: "more-status", kicker: "Support", title: "Service status", body: "Known problems and updates.", link: "Check status", href: "/service-status" },
];
