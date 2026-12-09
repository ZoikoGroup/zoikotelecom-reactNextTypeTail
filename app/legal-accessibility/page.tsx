import type { Metadata } from "next";
import { AccessibilityPage } from "./components";

export const metadata: Metadata = {
  title: "Accessibility | Zoiko Telecom",
  description:
    "How we’re making our website and services easier to use for everyone — and how to tell us when something doesn’t work for you.",
};

export default function Page() {
  return <AccessibilityPage />;
}
