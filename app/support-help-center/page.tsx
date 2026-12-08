import type { Metadata } from "next";
import { HelpCentre } from "./components";

export const metadata: Metadata = {
  title: "Help Centre | Zoiko Telecom",
  description:
    "Find support for your mobile, broadband, billing and account — with safe, step-by-step guides and clear routes to a person when you need one.",
};

export default function Page() {
  return <HelpCentre />;
}
