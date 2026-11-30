import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "My Account | Zoiko Telecom",
  description: "Manage your Zoiko Telecom orders, services, billing and profile.",
  robots: { index: false, follow: false },
};

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return children;
}
