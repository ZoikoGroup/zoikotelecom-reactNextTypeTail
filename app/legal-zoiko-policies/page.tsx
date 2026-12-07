import type { Metadata } from "next";
import { ZoikoPolicies } from "./components";

export const metadata: Metadata = {
  title: "Zoiko Policies | Zoiko Telecom",
  description:
    "Find our current public policies in one place — privacy, terms, cookies, vulnerability, modern slavery and ESG. Each policy opens its own authoritative page.",
};

export default function Page() {
  return <ZoikoPolicies />;
}
