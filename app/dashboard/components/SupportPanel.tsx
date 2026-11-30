"use client";

import Link from "next/link";
import { ArrowUpRight, BookOpen, CreditCard, Gauge, Mail, MessageCircle, Phone, Settings, Wrench } from "lucide-react";
import { Card, PanelHeader } from "./ui";

const TOPICS = [
  { title: "Help centre & FAQs", text: "Answers to the most common questions.", href: "/help-center-faqs", icon: BookOpen },
  { title: "Billing & payments", text: "Understand your bill and payment options.", href: "/support-billing-payments", icon: CreditCard },
  { title: "Manage my account", text: "Changes to your account and plans.", href: "/support-manage-my-account", icon: Settings },
  { title: "Troubleshoot a service", text: "Fix broadband, mobile or landline issues.", href: "/support-troubleshoot-a-service", icon: Wrench },
  { title: "Check your speed", text: "Run a quick broadband speed test.", href: "/check-your-speed", icon: Gauge },
  { title: "Report a problem", text: "Tell us about a fault and we'll fix it.", href: "/report-a-problem", icon: MessageCircle },
];

export default function SupportPanel() {
  return (
    <>
      <PanelHeader title="Help & support" subtitle="Find answers fast, or get in touch with our team." />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {TOPICS.map(({ title, text, href, icon: Icon }) => (
          <Link key={href} href={href} className="group">
            <Card className="h-full p-5 transition group-hover:-translate-y-0.5 group-hover:border-[#c4237f]/40 group-hover:shadow-lg">
              <div className="flex items-start justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#c4237f]/10 text-[#c4237f]">
                  <Icon className="h-5 w-5" />
                </span>
                <ArrowUpRight className="h-5 w-5 text-slate-300 transition group-hover:text-[#c4237f]" />
              </div>
              <h3 className="mt-4 font-bold text-[#0f1b3d] dark:text-white">{title}</h3>
              <p className="mt-1 text-sm text-slate-500">{text}</p>
            </Card>
          </Link>
        ))}
      </div>

      <div className="relative mt-6 overflow-hidden rounded-3xl bg-[#0a0e4a] p-6 text-white sm:p-8">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_100%_100%,rgba(196,35,127,0.5),transparent_55%)]" />
        <div className="relative flex flex-wrap items-center justify-between gap-6">
          <div>
            <h3 className="text-xl font-extrabold">Still need help?</h3>
            <p className="mt-1 text-sm text-white/75">Our UK-based team is happy to help with anything on your account.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/contact" className="inline-flex h-11 items-center gap-2 rounded-full bg-white px-5 text-sm font-semibold text-[#0a0e4a] hover:bg-white/90">
              <Mail className="h-4 w-4" /> Contact us
            </Link>
            <Link href="/contact" className="inline-flex h-11 items-center gap-2 rounded-full border border-white/30 px-5 text-sm font-semibold text-white hover:bg-white/10">
              <Phone className="h-4 w-4" /> Call support
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
