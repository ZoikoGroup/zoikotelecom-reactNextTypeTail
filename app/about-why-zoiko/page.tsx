import type { Metadata } from "next";
import WhyZoiko from "./components/WhyZoiko";

export const metadata: Metadata = {
  title: "Why Zoiko? | Zoiko Telecom",
  description:
    "Honest reasons to consider Zoiko Telecom for your home, business or partnership — with what applies, and what to check first.",
};

export default function Page() {
  return <WhyZoiko />;
}
