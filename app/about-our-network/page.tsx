import type { Metadata } from "next";
import OurNetwork from "./components/OurNetwork";

export const metadata: Metadata = {
  title: "Our Network | Zoiko Telecom",
  description:
    "How your Zoiko mobile, broadband and phone services reach you — and how to check what’s available where you are.",
};

export default function Page() {
  return <OurNetwork />;
}
