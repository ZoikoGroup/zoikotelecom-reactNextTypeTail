import type { Metadata } from "next";
import { TechnicalSupport } from "./components";

export const metadata: Metadata = {
  title: "Technical Support | Zoiko Telecom",
  description:
    "Fix problems with your broadband, mobile, landline or business services — one safe step at a time, with a person when you need one.",
};

export default function Page() {
  return <TechnicalSupport />;
}
