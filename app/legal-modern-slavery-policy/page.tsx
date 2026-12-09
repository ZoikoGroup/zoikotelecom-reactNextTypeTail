import type { Metadata } from "next";
import { ModernSlaveryPolicy } from "./components";

export const metadata: Metadata = {
  title: "Modern Slavery Policy | Zoiko Telecom",
  description:
    "Our standing policy on preventing modern slavery and human trafficking in our business and supply chains — and how to raise a concern safely.",
};

export default function Page() {
  return <ModernSlaveryPolicy />;
}
