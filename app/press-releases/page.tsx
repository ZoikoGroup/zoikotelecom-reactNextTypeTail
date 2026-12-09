import type { Metadata } from "next";
import { PressReleases } from "./components";

export const metadata: Metadata = {
  title: "Press Releases | Zoiko Telecom",
  description:
    "Official statements from Zoiko Telecom — approved, dated and attributed before they’re published.",
};

export default function Page() {
  return <PressReleases />;
}
