import {
  ABOUT_MENU,
  BROADBAND_MENU,
  BUSINESS_MENU,
  DEVICES_MENU,
  IOT_MENU,
  LANDLINES_MENU,
  MOBILE_MENU,
  SUPPORT_MENU,
} from "./dropdowns";
import type { NavMainItem } from "./types";

export const NAV_LOGO = {
  src: "/image/logo.png",
  alt: "Zoiko Telecom",
  href: "/",
} as const;

export const NAV_REGION = { label: "United Kingdom" } as const;

export const NAV_AUDIENCE = [
  { label: "Personal", href: "/", active: true },
  { label: "Business", href: "/business-solutions", active: false },
  { label: "Partners", href: "/become-a-reseller", active: false },
] as const;

export const NAV_UTILITY = [
  { id: "accessibility", label: "Accessibility", href: "/legal-accessibility" },
  { id: "support", label: "Support", href: "/faqs" },
  { id: "store", label: "Find a Store", href: "#" },
] as const;

export const NAV_PHONE = {
  label: "0800 028 3030",
  href: "tel:08000283030",
} as const;

/** My Account goes to the dashboard when logged in, otherwise to the login page. */
export const NAV_ACCOUNT = {
  label: "My Account",
  href: "/login",
  loggedInHref: "/dashboard",
} as const;

export const NAV_MAIN: readonly NavMainItem[] = [
  {
    id: "mobile",
    label: "Mobile",
    href: "/ee-mobile-plans",
    dropdown: MOBILE_MENU,
  },
  {
    id: "broadband",
    label: "Broadband & Fibre",
    href: "/bt-broadband",
    dropdown: BROADBAND_MENU,
  },
  {
    id: "landlines",
    label: "Landlines & Voice",
    href: "/landlines",
    dropdown: LANDLINES_MENU,
  },
  {
    id: "business",
    label: "Business",
    href: "/business-solutions",
    dropdown: BUSINESS_MENU,
  },
  {
    id: "iot",
    label: "IoT & Connectivity",
    href: "/iot-&-connectivity-data-plans",
    dropdown: IOT_MENU,
  },
  {
    id: "devices",
    label: "Devices",
    href: "/phone-equipment",
    dropdown: DEVICES_MENU,
  },
  { id: "support", label: "Support", href: "/faqs", dropdown: SUPPORT_MENU },
  {
    id: "about",
    label: "Company",
    href: "/about-us",
    dropdown: ABOUT_MENU,
  },
] as const;
