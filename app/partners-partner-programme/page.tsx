import type { Metadata } from "next";
import { PartnerProgramme } from "./components";

export const metadata: Metadata = {
  title: "Partner Programme | Zoiko Telecom",
  description:
    "Understand how partnering with Zoiko Telecom works — the partner models, who it’s for and what happens before any agreement.",
};

export default function Page() {
  return <PartnerProgramme />;
}
