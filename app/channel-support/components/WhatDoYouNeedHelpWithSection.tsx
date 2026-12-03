"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ChevronRight,
  Cpu,
  CreditCard,
  FileText,
  Info,
  PhoneCall,
  Shield,
  Smartphone,
  Truck,
  Users,
  type LucideIcon,
} from "lucide-react";

const sectionContent = {
  id: "partner-help-topics",
  step: "01",
  eyebrow: "TOPICS",
  headingPrefix: "What do you ",
  headingAccent: "need help with?",
  description:
    "Pick a topic to see what to include — and what never to include.",
  notice:
    "This page is for approved Zoiko partners. Online cases and live channel hours aren’t available here yet. End customers with a complaint should use our customer complaints route.",
  panel: {
    eyebrow: "WHAT TO INCLUDE",
    emptyTitle: "Choose a topic",
    routePrefix: "Usual route:",
    emptyRouteValue: "—",
    emptyMessage: "Pick a topic on the left.",
    securityWarning:
      "Never include passwords, SIM credentials, card numbers or full customer records.",
    ctaLabel: "Sign in to open a case",
    ctaHref: "/partners/portal?action=open-case",
  },
} as const;

type PartnerTopicId =
  | "account"
  | "orders"
  | "provisioning"
  | "mobile"
  | "voice"
  | "iot"
  | "billing"
  | "resources"
  | "security";

interface PartnerTopicItem {
  id: PartnerTopicId;
  label: string;
  usualRoute: string;
  icon: LucideIcon;
  iconBoxClass: string;
  includeItems: readonly string[];
  ctaHref: string;
}

const partnerTopics: readonly PartnerTopicItem[] = [
  {
    id: "account",
    label: "Account",
    usualRoute: "Partner Account & Onboarding",
    icon: Users,
    iconBoxClass: "bg-[#e8effd] text-[#2563eb]",
    includeItems: [
      "Your partner organisation name and registered contact details",
      "The account or user access question you need help with",
      "Any relevant onboarding or agreement reference ID",
    ],
    ctaHref: "/partners/portal?topic=account",
  },
  {
    id: "orders",
    label: "Orders",
    usualRoute: "Partner Order Desk",
    icon: Truck,
    iconBoxClass: "bg-[#fce7f3] text-[#e1187d]",
    includeItems: [
      "Your order reference or request ID (if raised)",
      "Service or hardware item details and requested delivery/site context",
      "What status update or order issue you need confirmed",
    ],
    ctaHref: "/partners/portal?topic=orders",
  },
  {
    id: "provisioning",
    label: "Provisioning",
    usualRoute: "Service Provisioning & Fulfilment",
    icon: Cpu,
    iconBoxClass: "bg-[#f1ebf9] text-[#7c3aed]",
    includeItems: [
      "Service type, site/line identifier, and target dates",
      "Where provisioning is stalled or what milestone needs checking",
      "Any appointment or access notes relevant to fulfilment",
    ],
    ctaHref: "/partners/portal?topic=provisioning",
  },
  {
    id: "mobile",
    label: "Mobile",
    usualRoute: "Partner Mobile Operations",
    icon: Smartphone,
    iconBoxClass: "bg-[#fce7f3] text-[#db2777]",
    includeItems: [
      "The mobile service or SIM/eSIM lifecycle action you’re asking about",
      "Relevant order or service reference ID (never full PINs or PUKs)",
      "Clear summary of the behaviour or change requested",
    ],
    ctaHref: "/partners/portal?topic=mobile",
  },
  {
    id: "voice",
    label: "Voice",
    usualRoute: "Voice & Numbering Support",
    icon: PhoneCall,
    iconBoxClass: "bg-[#e8effd] text-[#2f6df6]",
    includeItems: [
      "Voice line or numbering service reference and location context",
      "Whether the issue affects inbound, outbound, or porting/setup",
      "Observed call behaviour and approximate timestamps",
    ],
    ctaHref: "/partners/portal?topic=voice",
  },
  {
    id: "iot",
    label: "IoT",
    usualRoute: "Connected & IoT Solutions",
    icon: Cpu,
    iconBoxClass: "bg-[#fce7f3] text-[#e1187d]",
    includeItems: [
      "Deployment scope, device/connectivity profile, and region",
      "Whether your query relates to setup, coverage, or fleet lifecycle",
      "Any non-sensitive reference ID and clear summary of what you need",
    ],
    ctaHref: "/partners/portal?topic=iot",
  },
  {
    id: "billing",
    label: "Billing",
    usualRoute: "Partner Billing & Reconciliation",
    icon: CreditCard,
    iconBoxClass: "bg-[#f1ebf9] text-[#7c3aed]",
    includeItems: [
      "Billing period, invoice/statement reference, and partner account ID",
      "Specific line item or adjustment question you want reviewed",
      "Expected vs. billed summary without attaching card numbers",
    ],
    ctaHref: "/partners/portal?topic=billing",
  },
  {
    id: "resources",
    label: "Resources",
    usualRoute: "Partner Enablement & Documentation",
    icon: FileText,
    iconBoxClass: "bg-[#fce7f3] text-[#b81d78]",
    includeItems: [
      "Which guide, specification, or partner resource you’re looking for",
      "Your intended use case (sales, technical setup, or operations)",
      "Any clarification needed on terms, eligibility, or availability",
    ],
    ctaHref: "/partners/portal?topic=resources",
  },
  {
    id: "security",
    label: "Security",
    usualRoute: "Security & Access Governance",
    icon: Shield,
    iconBoxClass: "bg-[#e8effd] text-[#1d4ed8]",
    includeItems: [
      "Nature of the security, permissions, or compliance concern",
      "Affected workflow or account scope (without sharing secrets)",
      "Urgency and any steps already taken to isolate access",
    ],
    ctaHref: "/partners/portal?topic=security",
  },
] as const;

export default function WhatDoYouNeedHelpWithSection() {
  const [selectedTopicId, setSelectedTopicId] = useState<PartnerTopicId | null>(
    null,
  );

  const selectedTopic =
    partnerTopics.find((topic) => topic.id === selectedTopicId) ?? null;

  return (
    <section
      id={sectionContent.id}
      className="w-full bg-white px-4 pb-12 sm:px-8 lg:px-12"
    >
      <div className="mx-auto max-w-[1120px]">
        {/* Top informational notice bar */}
        <div className="flex items-start gap-3 rounded-2xl border border-[#dce6fb] bg-[#f1f5fe] px-4 py-3.5 sm:items-center sm:px-5">
          <Info
            className="mt-0.5 h-4 w-4 shrink-0 stroke-[2.2] text-[#2563eb] sm:mt-0"
            aria-hidden="true"
          />
          <p className="text-[11px] font-medium leading-[1.55] text-[#1e3a8a]">
            {sectionContent.notice}
          </p>
        </div>

        {/* Left-aligned section header */}
        <div className="mt-10">
          <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em]">
            <span className="italic text-[#e093b9]">{sectionContent.step}</span>
            <span className="text-[#9d175d]">{sectionContent.eyebrow}</span>
          </p>

          <h2 className="mt-2.5 text-3xl font-extrabold tracking-[-0.025em] text-[#0c1438] sm:text-[36px]">
            {sectionContent.headingPrefix}
            <span className="text-[#b81d78]">
              {sectionContent.headingAccent}
            </span>
          </h2>

          <p className="mt-1.5 text-[12px] leading-[1.55] text-[#4b5563]">
            {sectionContent.description}
          </p>
        </div>

        {/* Two-column 3x3 topic selector grid + dark guidance panel */}
        <div className="mt-7 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
          {/* Left 3x3 topic buttons */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:col-span-7">
            {partnerTopics.map((topic) => {
              const Icon = topic.icon;
              const isSelected = selectedTopicId === topic.id;

              return (
                <button
                  key={topic.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() =>
                    setSelectedTopicId((prev) =>
                      prev === topic.id ? null : topic.id,
                    )
                  }
                  className={`flex min-h-[78px] items-center gap-3.5 rounded-[18px] border px-4 py-4 text-left transition ${
                    isSelected
                      ? "border-[#e1187d] bg-[#fdf2f8] shadow-[0_8px_20px_rgba(225,24,125,0.08)]"
                      : "border-[#e8ebf4] bg-white shadow-[0_4px_14px_rgba(15,23,42,0.025)] hover:border-[#cbd5e1]"
                  }`}
                >
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${topic.iconBoxClass}`}
                  >
                    <Icon className="h-4 w-4 stroke-[2.1]" aria-hidden="true" />
                  </span>

                  <span className="text-[13px] font-extrabold leading-snug text-[#0c1438]">
                    {topic.label}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right dark panel */}
          <div className="flex flex-col justify-between rounded-[24px] bg-[radial-gradient(ellipse_85%_65%_at_92%_10%,rgba(145,24,96,0.52)_0%,rgba(68,14,62,0.22)_50%,transparent_78%),linear-gradient(155deg,#07061e_0%,#0b0928_55%,#130b2e_100%)] p-6 text-white shadow-[0_14px_34px_rgba(12,7,28,0.22)] sm:p-7 lg:col-span-5">
            <div>
              <p className="text-[8px] font-extrabold uppercase tracking-[0.18em] text-[#f3a8cc]">
                {sectionContent.panel.eyebrow}
              </p>

              <h3 className="mt-1 text-[21px] font-extrabold tracking-[-0.02em] text-white">
                {selectedTopic
                  ? `${selectedTopic.label} details`
                  : sectionContent.panel.emptyTitle}
              </h3>

              <p className="mt-1 text-[10.5px] text-white/65">
                {sectionContent.panel.routePrefix}{" "}
                <span className="font-semibold text-[#f472b6]">
                  {selectedTopic
                    ? selectedTopic.usualRoute
                    : sectionContent.panel.emptyRouteValue}
                </span>
              </p>

              {/* Dashed guidance box */}
              <div className="mt-4 min-h-[76px] rounded-2xl border border-dashed border-white/20 bg-white/[0.03] px-4 py-3.5">
                {selectedTopic ? (
                  <ul className="space-y-2 text-[10.5px] leading-[1.5] text-white/90">
                    {selectedTopic.includeItems.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#f472b6]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className="flex h-[46px] items-center">
                    <p className="text-[10.5px] text-white/55">
                      {sectionContent.panel.emptyMessage}
                    </p>
                  </div>
                )}
              </div>

              <p className="mt-3 text-[9.5px] leading-[1.45] text-white/60">
                {sectionContent.panel.securityWarning}
              </p>
            </div>

            <div className="mt-5">
              <Link
                href={
                  selectedTopic
                    ? selectedTopic.ctaHref
                    : sectionContent.panel.ctaHref
                }
                className="inline-flex h-11 w-full items-center justify-center gap-1.5 rounded-lg bg-gradient-to-r from-[#e2187d] to-[#c91485] px-5 text-[12px] font-semibold text-white shadow-[0_8px_24px_rgba(226,24,125,0.45)] transition hover:brightness-110"
              >
                <span>{sectionContent.panel.ctaLabel}</span>
                <ChevronRight
                  className="h-3.5 w-3.5 shrink-0 stroke-[2.5]"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
