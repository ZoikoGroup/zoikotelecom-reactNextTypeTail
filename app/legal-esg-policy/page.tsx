import type { Metadata } from "next";
import { EsgPolicy } from "./components";

export const metadata: Metadata = {
  title: "ESG Policy | Zoiko Telecom",
  description:
    "Our environmental, social and governance commitments — with every claim clearly labelled, so you know what’s a promise and what’s proven.",
};

export default function Page() {
  return <EsgPolicy />;
}
