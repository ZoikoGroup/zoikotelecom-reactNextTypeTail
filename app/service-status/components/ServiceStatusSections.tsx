"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Briefcase,
  Check,
  ChevronRight,
  Cpu,
  Globe,
  Heart,
  Info,
  Phone,
  PhoneCall,
  Plus,
  Power,
  Smartphone,
  Wifi,
  type LucideIcon,
} from "lucide-react";

type ServiceSectionTabId =
  | "check-status"
  | "services-and-labels"
  | "incidents-and-safety"
  | "faqs-and-help";

interface SectionTabItem {
  id: ServiceSectionTabId;
  step: string;
  label: string;
  targetId: string;
}

const sectionTabs: readonly SectionTabItem[] = [
  {
    id: "check-status",
    step: "01",
    label: "Check a Service",
    targetId: "is-there-a-published-problem",
  },
  {
    id: "services-and-labels",
    step: "02–03",
    label: "Services & Status Labels",
    targetId: "services-and-their-limits",
  },
  {
    id: "incidents-and-safety",
    step: "04–05",
    label: "Incidents, Maintenance & Safety",
    targetId: "what-an-incident-page-will-show",
  },
  {
    id: "faqs-and-help",
    step: "06–07",
    label: "FAQs & More Help",
    targetId: "service-status-faqs",
  },
] as const;

/* -------------------------------------------------------------------------- */
/* Section 01: Check a Service - Is there a published problem?                */
/* -------------------------------------------------------------------------- */

const checkServiceContent = {
  id: "is-there-a-published-problem",
  step: "01",
  eyebrow: "CHECK A SERVICE",
  headingPrefix: "Is there a ",
  headingAccent: "published problem?",
  description:
    "Choose a service and, if you like, add a postcode. We don’t save what you enter.",
  noticePrefix: "We cannot currently confirm service status.",
  noticeBody:
    " Our live status feed isn’t connected yet. Reported incidents are not a live line test — if you’re having problems, troubleshoot or contact support.",
  serviceOptions: [
    "All services",
    "Broadband & Fibre",
    "Mobile",
    "Landlines & Voice",
    "Business connectivity",
    "IoT & Connectivity",
    "Website & account",
  ],
  disclaimer:
    "This check uses published incident reports. It does not test your individual connection.",
  resultPanel: {
    eyebrow: "RESULT",
    idleTitle: "Choose a service and check",
    idleDescription:
      "We’ll show any published incidents and planned work for your selection.",
    unavailableTitle: "Status unavailable",
    unavailableBody:
      "Our live status feed isn’t connected yet, so we can’t confirm live service health or verify postcode-level incidents right now.",
  },
} as const;

/* -------------------------------------------------------------------------- */
/* Section 02: What We Cover - Services & their limits                        */
/* -------------------------------------------------------------------------- */

const servicesCoverageContent = {
  id: "services-and-their-limits",
  step: "02",
  eyebrow: "WHAT WE COVER",
  headingPrefix: "Services ",
  headingAccent: "& their limits",
  description: "Status reports cover the network — not your own equipment.",
} as const;

interface ServiceLimitCardItem {
  id:
    | "broadband-and-fibre"
    | "mobile"
    | "landlines-and-voice"
    | "business-connectivity"
    | "iot-and-connectivity"
    | "website-and-account";
  title: string;
  description: string;
  icon: LucideIcon;
  iconBoxClass: string;
}

const serviceLimitCards: readonly ServiceLimitCardItem[] = [
  {
    id: "broadband-and-fibre",
    title: "Broadband & Fibre",
    description: "Home broadband and fibre access — not your router or Wi-Fi.",
    icon: Wifi,
    iconBoxClass: "bg-[#e8effd] text-[#2563eb]",
  },
  {
    id: "mobile",
    title: "Mobile",
    description:
      "Calls, texts and data — not your handset, SIM or signal at home.",
    icon: Smartphone,
    iconBoxClass: "bg-[#fce7f3] text-[#e1187d]",
  },
  {
    id: "landlines-and-voice",
    title: "Landlines & Voice",
    description:
      "Lines and digital voice. If you rely on emergency calls, see safety help below.",
    icon: PhoneCall,
    iconBoxClass: "bg-[#f1ebf9] text-[#7c3aed]",
  },
  {
    id: "business-connectivity",
    title: "Business connectivity",
    description:
      "Public view is high-level — organisation details stay private.",
    icon: Briefcase,
    iconBoxClass: "bg-[#eef0f7] text-[#334155]",
  },
  {
    id: "iot-and-connectivity",
    title: "IoT & Connectivity",
    description: "Managed SIMs and IoT services, without device details.",
    icon: Cpu,
    iconBoxClass: "bg-[#fce7f3] text-[#db2777]",
  },
  {
    id: "website-and-account",
    title: "Website & account",
    description:
      "Our website and account tools — separate from your connection.",
    icon: Globe,
    iconBoxClass: "bg-[#e8effd] text-[#2f6df6]",
  },
] as const;

/* -------------------------------------------------------------------------- */
/* Section 03: Status Labels - What each status means                         */
/* -------------------------------------------------------------------------- */

const statusLabelsContent = {
  id: "what-each-status-means",
  step: "03",
  eyebrow: "STATUS LABELS",
  headingPrefix: "What each ",
  headingAccent: "status means",
  description:
    "Every label has a rule — so you know exactly what it does and doesn’t tell you.",
} as const;

interface StatusRuleRow {
  id: string;
  label: string;
  pillClass: string;
  dotClass: string;
  whatYouSee: string;
  whatItMeans: string;
}

const statusRuleRows: readonly StatusRuleRow[] = [
  {
    id: "status-unavailable",
    label: "Status unavailable",
    pillClass: "bg-[#eef0f7] text-[#475569]",
    dotClass: "bg-[#64748b]",
    whatYouSee: "We cannot currently confirm service status",
    whatItMeans: "No green “all clear” — we show how to get help instead.",
  },
  {
    id: "delayed",
    label: "Delayed",
    pillClass: "bg-[#fcf2e2] text-[#8a5314]",
    dotClass: "bg-[#d97706]",
    whatYouSee: "Our latest information is delayed",
    whatItMeans: "Shows the last verified update time.",
  },
  {
    id: "no-matching-incident",
    label: "No matching incident",
    pillClass: "bg-[#eef0f7] text-[#475569]",
    dotClass: "bg-[#475569]",
    whatYouSee: "No incident is published for your selection",
    whatItMeans: "Not a guarantee your service is working.",
  },
  {
    id: "investigating",
    label: "Investigating",
    pillClass: "bg-[#fcf2e2] text-[#92400e]",
    dotClass: "bg-[#d97706]",
    whatYouSee: "We’re investigating a reported issue",
    whatItMeans: "Only once an investigation is confirmed.",
  },
  {
    id: "identified",
    label: "Identified",
    pillClass: "bg-[#fce7f3] text-[#be185d]",
    dotClass: "bg-[#e1187d]",
    whatYouSee: "We’ve identified the issue",
    whatItMeans: "Cause shared only if verified and safe to publish.",
  },
  {
    id: "repair-in-progress",
    label: "Repair in progress",
    pillClass: "bg-[#f1ebf9] text-[#6d28d9]",
    dotClass: "bg-[#7c3aed]",
    whatYouSee: "Repair work is under way",
    whatItMeans: "No guaranteed time unless one is confirmed.",
  },
  {
    id: "monitoring",
    label: "Monitoring",
    pillClass: "bg-[#e8effd] text-[#1d4ed8]",
    dotClass: "bg-[#2563eb]",
    whatYouSee: "Being monitored after a fix",
    whatItMeans: "Not resolved until confirmed.",
  },
  {
    id: "resolved",
    label: "Resolved",
    pillClass: "bg-[#eef0f7] text-[#334155]",
    dotClass: "bg-[#334155]",
    whatYouSee: "Marked resolved",
    whatItMeans: "Shows when — plus help if you still have problems.",
  },
  {
    id: "scheduled",
    label: "Scheduled",
    pillClass: "bg-[#f1ebf9] text-[#6d28d9]",
    dotClass: "bg-[#7c3aed]",
    whatYouSee: "Planned maintenance",
    whatItMeans: "Start and end times in UK time, and the expected effect.",
  },
] as const;

/* -------------------------------------------------------------------------- */
/* Section 04: Incident Details & Planned Maintenance                         */
/* -------------------------------------------------------------------------- */

const incidentDetailsContent = {
  id: "what-an-incident-page-will-show",
  badge: "COMING SOON",
  step: "04",
  eyebrow: "INCIDENT DETAILS",
  headingLine1: "What an incident page",
  headingLine2Accent: "will show",
  description:
    "Only facts that have been checked and approved — never guesses.",
  checklist: [
    "A public reference and current status",
    "The service and broad area affected",
    "When it started and the last verified update",
    "A restoration time only if one is confirmed",
    "A timeline of changes — nothing quietly deleted",
  ],
  previewCard: {
    title: "Incident title",
    statusTag: "NOT LIVE YET",
    rows: [
      { label: "Reference", value: "—", muted: true },
      { label: "Status", value: "—", muted: true },
      { label: "Service", value: "—", muted: true },
      { label: "Area", value: "Reported in —", muted: true },
      { label: "Started", value: "—", muted: true },
      { label: "Last verified update", value: "— (UK time)", muted: true },
      {
        label: "Restoration",
        value: "No confirmed restoration time available",
        muted: true,
      },
    ],
  },
} as const;

const plannedMaintenanceContent = {
  id: "planned-maintenance",
  badge: "PLANNED WORK",
  heading: "Planned maintenance",
  description:
    "Sometimes we need to carry out planned work. When we publish it, you’ll see:",
  image: "/Images/service/2.png",
  alt: "Technician working at a laptop beside network wiring and hardware racks",
  checklist: [
    "Which service and broad area",
    "Start and end times in UK time",
    "What you might notice",
    "Any changes or cancellations — kept on record",
  ],
} as const;

/* -------------------------------------------------------------------------- */
/* Section 05: Safety - If you rely on your service                           */
/* -------------------------------------------------------------------------- */

const safetyContent = {
  id: "if-you-rely-on-your-service",
  step: "05",
  eyebrow: "SAFETY",
  headingPrefix: "If you rely on ",
  headingAccent: "your service",
  description: "Status pages don’t replace emergency planning.",
  bgImage: "/Images/service/3.jpg",
  bgAlt:
    "Group standing along a shoreline at dusk under deep purple and magenta sky tones",
  cards: [
    {
      id: "emergency-calls",
      title: "Emergency calls",
      description:
        "In an emergency, call 999. If your line can’t make calls, try another phone or a mobile.",
      icon: Phone,
      iconBgClass: "bg-[#e1187d] text-white",
    },
    {
      id: "telecare-and-alarms",
      title: "Telecare & alarms",
      description:
        "If you rely on a telecare alarm, contact us straight away if your service stops working.",
      icon: Heart,
      iconBgClass: "bg-[#7c3aed] text-white",
    },
    {
      id: "power-cuts",
      title: "Power cuts",
      description:
        "Digital phone services may not work in a power cut. Have another way to make calls.",
      icon: Power,
      iconBgClass: "bg-[#2f6df6] text-white",
    },
  ],
} as const;

/* -------------------------------------------------------------------------- */
/* Section 06: Service Status FAQs                                            */
/* -------------------------------------------------------------------------- */

const faqsContent = {
  id: "service-status-faqs",
  step: "06",
  eyebrow: "QUESTIONS",
  headingPrefix: "Service Status ",
  headingAccent: "FAQs",
} as const;

interface FaqItem {
  id:
    | "how-do-i-check-for-a-problem"
    | "what-if-no-issue-is-listed"
    | "does-the-checker-test-my-line"
    | "when-will-my-service-be-fixed"
    | "what-times-are-shown"
    | "can-i-get-updates";
  question: string;
  answer: string;
}

const faqItems: readonly FaqItem[] = [
  {
    id: "how-do-i-check-for-a-problem",
    question: "How do I check for a problem?",
    answer:
      "Select the relevant service type—and optionally add a postcode—to see published incident reports and planned work for your selection. Nothing you enter is saved.",
  },
  {
    id: "what-if-no-issue-is-listed",
    question: "What if no issue is listed?",
    answer:
      "No matching incident doesn’t guarantee your service is working, and our live status feed isn’t connected yet. If your service isn’t working, try basic checks or contact support.",
  },
  {
    id: "does-the-checker-test-my-line",
    question: "Does the checker test my line?",
    answer:
      "No. This check only looks at published incident reports—it does not run a live test on your individual line, router, handset, or home Wi-Fi.",
  },
  {
    id: "when-will-my-service-be-fixed",
    question: "When will my service be fixed?",
    answer:
      "We only display a restoration time once one is confirmed and verified. If no time is confirmed yet, no estimate is guaranteed.",
  },
  {
    id: "what-times-are-shown",
    question: "What times are shown?",
    answer:
      "Incident timestamps, last verified updates, and planned maintenance windows are shown in UK time.",
  },
  {
    id: "can-i-get-updates",
    question: "Can I get updates?",
    answer:
      "Published status updates and timelines are checked and approved before appearing—if you need direct help with an active problem on your service, use troubleshooting or contact support.",
  },
] as const;

/* -------------------------------------------------------------------------- */
/* Section 07: Support - More help                                            */
/* -------------------------------------------------------------------------- */

const moreHelpContent = {
  id: "more-help",
  step: "07",
  eyebrow: "SUPPORT",
  headingPrefix: "More ",
  headingAccent: "help",
  cards: [
    {
      id: "technical-support",
      eyebrow: "SUPPORT",
      title: "Technical Support",
      description: "Fix problems step by step.",
      image: "/Images/service/4.png",
      alt: "Hands using a precision screwdriver on internal electronic circuit hardware",
      cta: {
        label: "Troubleshoot",
        href: "/support/troubleshoot",
      },
    },
    {
      id: "help-centre",
      eyebrow: "SUPPORT",
      title: "Help Centre",
      description: "Guides and answers.",
      image: "/Images/service/5.png",
      alt: "People discussing support details across a table with a laptop and notebook",
      cta: {
        label: "Visit Help Centre",
        href: "/help",
      },
    },
    {
      id: "contact-support",
      eyebrow: "SUPPORT",
      title: "Contact Support",
      description: "Report a problem.",
      image: "/Images/service/6.png",
      alt: "Black-and-white view of colleagues reviewing laptops together at a table",
      cta: {
        label: "Contact us",
        href: "/contact",
      },
    },
  ],
} as const;

/* -------------------------------------------------------------------------- */
/* Bottom CTA Banner: Still having problems?                                  */
/* -------------------------------------------------------------------------- */

const bottomCtaContent = {
  id: "still-having-problems",
  headingPrefix: "Still having ",
  headingAccent: "problems?",
  description: "Troubleshoot step by step, or tell us what’s happening.",
  primary: {
    label: "Troubleshoot",
    href: "/support/troubleshoot",
  },
  secondary: {
    label: "Contact Support",
    href: "/contact",
  },
} as const;

export default function ServiceStatusSections() {
  const [activeTab, setActiveTab] =
    useState<ServiceSectionTabId>("check-status");
  const [serviceType, setServiceType] = useState<string>("All services");
  const [postcode, setPostcode] = useState<string>("");
  const [hasCheckedStatus, setHasCheckedStatus] = useState<boolean>(false);
  const [openFaqIds, setOpenFaqIds] = useState<Record<string, boolean>>({});

  const handleTabClick = (tab: ServiceSectionTabId, targetId: string) => {
    setActiveTab(tab);
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleCheckStatus = (e: React.FormEvent) => {
    e.preventDefault();
    setHasCheckedStatus(true);
  };

  const handleClear = () => {
    setServiceType("All services");
    setPostcode("");
    setHasCheckedStatus(false);
  };

  const toggleFaq = (id: FaqItem["id"]) => {
    setOpenFaqIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <>
      {/* 1. Section 01: Is there a published problem? (White background) */}
      <section
        id={checkServiceContent.id}
        className="w-full bg-white px-4 pb-12 sm:px-8 lg:px-12"
      >
        <div className="mx-auto max-w-[1120px]">
          {/* Top info notice bar */}
          <div className="flex items-start gap-3 rounded-2xl border border-[#dce6fb] bg-[#f1f5fe] px-4 py-3.5 sm:items-center sm:px-5">
            <Info
              className="mt-0.5 h-4 w-4 shrink-0 stroke-[2.2] text-[#2563eb] sm:mt-0"
              aria-hidden="true"
            />
            <p className="text-[11px] leading-[1.55] text-[#1e3a8a]">
              <strong className="font-bold">
                {checkServiceContent.noticePrefix}
              </strong>
              {checkServiceContent.noticeBody}
            </p>
          </div>

          {/* Left-aligned section header */}
          <div className="mt-10">
            <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em]">
              <span className="italic text-[#e093b9]">
                {checkServiceContent.step}
              </span>
              <span className="text-[#9d175d]">
                {checkServiceContent.eyebrow}
              </span>
            </p>

            <h2 className="mt-2.5 text-3xl font-extrabold tracking-[-0.025em] text-[#0c1438] sm:text-[36px]">
              {checkServiceContent.headingPrefix}
              <span className="text-[#b81d78]">
                {checkServiceContent.headingAccent}
              </span>
            </h2>

            <p className="mt-1.5 text-[12px] leading-[1.55] text-[#4b5563]">
              {checkServiceContent.description}
            </p>
          </div>

          {/* Two-column checker form + dark result panel */}
          <div className="mt-7 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
            {/* Left form card */}
            <form
              onSubmit={handleCheckStatus}
              className="flex flex-col justify-between rounded-[24px] border border-[#eceef6] bg-white p-6 shadow-[0_8px_24px_rgba(15,23,42,0.035)] sm:p-7 lg:col-span-6"
            >
              <div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="status-service-type"
                      className="block text-[10.5px] font-extrabold text-[#0c1438]"
                    >
                      Service type
                    </label>
                    <select
                      id="status-service-type"
                      value={serviceType}
                      onChange={(e) => setServiceType(e.target.value)}
                      className="mt-1.5 h-10 w-full rounded-xl border border-[#e2e6f0] bg-white px-3.5 text-[11.5px] font-medium text-[#0c1438] outline-none transition focus:border-[#b81d78]"
                    >
                      {checkServiceContent.serviceOptions.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="status-postcode"
                      className="block text-[10.5px] font-extrabold text-[#0c1438]"
                    >
                      Postcode{" "}
                      <span className="font-normal text-[#94a3b8]">
                        (optional)
                      </span>
                    </label>
                    <input
                      id="status-postcode"
                      type="text"
                      value={postcode}
                      onChange={(e) => setPostcode(e.target.value)}
                      className="mt-1.5 h-10 w-full rounded-xl border border-[#e2e6f0] bg-white px-3.5 text-[11.5px] font-medium text-[#0c1438] outline-none transition focus:border-[#b81d78]"
                    />
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-2.5">
                  <button
                    type="submit"
                    className="inline-flex h-10 items-center justify-center rounded-xl bg-gradient-to-r from-[#e2187d] via-[#b81d98] to-[#7c3aed] px-5 text-[11.5px] font-bold text-white shadow-[0_6px_18px_rgba(225,24,125,0.3)] transition hover:brightness-110"
                  >
                    Check status
                  </button>

                  <button
                    type="button"
                    onClick={handleClear}
                    className="inline-flex h-10 items-center justify-center rounded-xl border border-[#e2e6f0] bg-white px-4 text-[11.5px] font-semibold text-[#475569] transition hover:border-[#cbd5e1] hover:text-[#0c1438]"
                  >
                    Clear
                  </button>
                </div>
              </div>

              <p className="mt-5 text-[9.5px] leading-[1.5] text-[#94a3b8]">
                {checkServiceContent.disclaimer}
              </p>
            </form>

            {/* Right dark navy result card */}
            <div className="flex flex-col justify-between rounded-[24px] bg-[#040324] p-6 text-white shadow-[0_14px_34px_rgba(4,3,36,0.22)] sm:p-8 lg:col-span-6">
              <div>
                <p className="text-[8px] font-extrabold uppercase tracking-[0.18em] text-[#93c5fd]">
                  {checkServiceContent.resultPanel.eyebrow}
                </p>

                <h3 className="mt-2 text-[21px] font-extrabold tracking-[-0.02em] text-white">
                  {hasCheckedStatus
                    ? checkServiceContent.resultPanel.unavailableTitle
                    : checkServiceContent.resultPanel.idleTitle}
                </h3>

                <p className="mt-2 max-w-[430px] text-[11px] leading-[1.6] text-white/70">
                  {hasCheckedStatus
                    ? `${checkServiceContent.resultPanel.unavailableBody} Selection: ${serviceType}${postcode.trim() ? ` · ${postcode.trim().toUpperCase()}` : ""}.`
                    : checkServiceContent.resultPanel.idleDescription}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Section 02: Services & their limits (Soft ice-lavender #f8f9fe background) */}
      <section
        id={servicesCoverageContent.id}
        className="w-full bg-[#f8f9fe] px-4 py-14 sm:px-8 lg:px-12"
      >
        <div className="mx-auto max-w-[1120px]">
          {/* Centered header */}
          <div className="mx-auto max-w-[640px] text-center">
            <p className="flex items-center justify-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em]">
              <span className="italic text-[#e093b9]">
                {servicesCoverageContent.step}
              </span>
              <span className="text-[#9d175d]">
                {servicesCoverageContent.eyebrow}
              </span>
            </p>

            <h2 className="mt-2.5 text-3xl font-extrabold tracking-[-0.025em] text-[#0c1438] sm:text-[36px]">
              {servicesCoverageContent.headingPrefix}
              <span className="text-[#b81d78]">
                {servicesCoverageContent.headingAccent}
              </span>
            </h2>

            <p className="mt-1.5 text-[12px] leading-[1.55] text-[#4b5563]">
              {servicesCoverageContent.description}
            </p>
          </div>

          {/* 3x2 service coverage cards */}
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {serviceLimitCards.map((card) => {
              const Icon = card.icon;

              return (
                <article
                  key={card.id}
                  className="flex flex-col items-center rounded-[24px] border border-[#eceef6] bg-white px-6 py-7 text-center shadow-[0_8px_24px_rgba(15,23,42,0.035)]"
                >
                  <span
                    className={`flex h-10 w-10 items-center justify-center rounded-full ${card.iconBoxClass}`}
                  >
                    <Icon className="h-4 w-4 stroke-[2.1]" aria-hidden="true" />
                  </span>

                  <h3 className="mt-4 text-[14.5px] font-extrabold leading-snug tracking-[-0.015em] text-[#0c1438]">
                    {card.title}
                  </h3>

                  <p className="mt-1.5 max-w-[255px] text-[10.5px] leading-[1.55] text-[#64748b]">
                    {card.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Section 03: What each status means (Pure white background) */}
      <section
        id={statusLabelsContent.id}
        className="w-full bg-white px-4 py-14 sm:px-8 lg:px-12"
      >
        <div className="mx-auto max-w-[1120px]">
          <div>
            <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em]">
              <span className="italic text-[#e093b9]">
                {statusLabelsContent.step}
              </span>
              <span className="text-[#9d175d]">
                {statusLabelsContent.eyebrow}
              </span>
            </p>

            <h2 className="mt-2.5 text-3xl font-extrabold tracking-[-0.025em] text-[#0c1438] sm:text-[36px]">
              {statusLabelsContent.headingPrefix}
              <span className="text-[#b81d78]">
                {statusLabelsContent.headingAccent}
              </span>
            </h2>

            <p className="mt-1.5 text-[12px] leading-[1.55] text-[#4b5563]">
              {statusLabelsContent.description}
            </p>
          </div>

          <div className="mt-7 overflow-x-auto rounded-[22px] border border-[#e7eaf3] bg-white shadow-[0_8px_24px_rgba(15,23,42,0.03)]">
            <table className="w-full min-w-[640px] border-collapse text-left">
              <thead>
                <tr className="bg-[#070624] text-white">
                  <th className="px-5 py-3.5 text-[10.5px] font-bold">Label</th>
                  <th className="px-5 py-3.5 text-[10.5px] font-bold">
                    What you’ll see
                  </th>
                  <th className="px-5 py-3.5 text-[10.5px] font-bold">
                    What it means
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#eef0f7]">
                {statusRuleRows.map((row) => (
                  <tr key={row.id} className="hover:bg-[#fafbfe]">
                    <td className="px-5 py-3">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[9px] font-extrabold ${row.pillClass}`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${row.dotClass}`}
                        />
                        <span>{row.label}</span>
                      </span>
                    </td>
                    <td className="px-5 py-3 text-[11px] font-medium text-[#334155]">
                      {row.whatYouSee}
                    </td>
                    <td className="px-5 py-3 text-[11px] font-medium text-[#334155]">
                      {row.whatItMeans}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 4. Section 04: What an incident page will show + Planned maintenance (Soft ice-lavender #f8f9fe background) */}
      <section
        id={incidentDetailsContent.id}
        className="w-full bg-[#f8f9fe] px-4 py-14 sm:px-8 lg:px-12"
      >
        <div className="mx-auto max-w-[1120px]">
          <div className="grid grid-cols-1 items-center gap-9 lg:grid-cols-12 lg:gap-10">
            {/* Left column */}
            <div className="lg:col-span-5">
              <span className="inline-flex items-center rounded-full border border-[#f2dec0] bg-[#fcf2e2] px-3 py-1 text-[8.5px] font-extrabold uppercase tracking-[0.14em] text-[#8a5314]">
                {incidentDetailsContent.badge}
              </span>

              <p className="mt-3 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em]">
                <span className="italic text-[#e093b9]">
                  {incidentDetailsContent.step}
                </span>
                <span className="text-[#9d175d]">
                  {incidentDetailsContent.eyebrow}
                </span>
              </p>

              <h2 className="mt-2.5 text-3xl font-extrabold tracking-[-0.025em] text-[#0c1438] sm:text-[36px] sm:leading-[1.12]">
                {incidentDetailsContent.headingLine1}
                <br />
                <span className="text-[#b81d78]">
                  {incidentDetailsContent.headingLine2Accent}
                </span>
              </h2>

              <p className="mt-2.5 max-w-[390px] text-[12px] leading-[1.55] text-[#4b5563]">
                {incidentDetailsContent.description}
              </p>

              <ul className="mt-4 space-y-2.5">
                {incidentDetailsContent.checklist.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-[11.5px] font-medium leading-[1.45] text-[#334155]"
                  >
                    <Check
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 stroke-[2.5] text-[#e1187d]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right column: Incident preview card */}
            <div className="lg:col-span-7">
              <div className="rounded-[24px] border border-[#dce3f3] bg-white p-6 shadow-[0_10px_28px_rgba(15,23,42,0.04)] sm:p-7">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-[14.5px] font-extrabold tracking-[-0.015em] text-[#0c1438]">
                    {incidentDetailsContent.previewCard.title}
                  </h3>

                  <span className="inline-flex items-center rounded-full border border-[#f2dec0] bg-[#fcf2e2] px-2.5 py-0.5 text-[7.5px] font-extrabold uppercase tracking-[0.14em] text-[#8a5314]">
                    {incidentDetailsContent.previewCard.statusTag}
                  </span>
                </div>

                <dl className="mt-4 space-y-2.5">
                  {incidentDetailsContent.previewCard.rows.map((row) => (
                    <div
                      key={row.label}
                      className="grid grid-cols-12 items-baseline gap-2 text-[10.5px]"
                    >
                      <dt className="col-span-4 font-bold text-[#0c1438]">
                        {row.label}
                      </dt>
                      <dd className="col-span-8 font-medium text-[#94a3b8]">
                        {row.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>

          {/* Planned maintenance split card */}
          <article
            id={plannedMaintenanceContent.id}
            className="mt-12 grid grid-cols-1 overflow-hidden rounded-[26px] border border-[#eceef6] bg-white shadow-[0_10px_28px_rgba(15,23,42,0.04)] lg:grid-cols-12"
          >
            <div className="relative min-h-[240px] w-full bg-[#1e293b] sm:min-h-[290px] lg:col-span-6">
              <Image
                src={plannedMaintenanceContent.image}
                alt={plannedMaintenanceContent.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center"
              />
            </div>

            <div className="flex flex-col justify-center p-6 sm:p-8 lg:col-span-6 lg:px-10 lg:py-9">
              <div>
                <span className="inline-flex items-center rounded-full bg-[#eef2fd] px-3 py-1 text-[8px] font-extrabold uppercase tracking-[0.15em] text-[#2563eb]">
                  {plannedMaintenanceContent.badge}
                </span>

                <h3 className="mt-3 text-2xl font-extrabold tracking-[-0.025em] text-[#0c1438] sm:text-[26px] sm:leading-[1.2]">
                  {plannedMaintenanceContent.heading}
                </h3>

                <p className="mt-2 max-w-[440px] text-[11px] leading-[1.55] text-[#4b5563]">
                  {plannedMaintenanceContent.description}
                </p>

                <ul className="mt-4 space-y-2.5">
                  {plannedMaintenanceContent.checklist.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-[11px] font-medium leading-[1.45] text-[#334155]"
                    >
                      <Check
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 stroke-[2.5] text-[#e1187d]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* 5. Section 05: If you rely on your service (Dark sunset silhouette banner) */}
      <section
        id={safetyContent.id}
        className="relative w-full overflow-hidden bg-[#19102c] px-4 py-16 text-white sm:px-8 lg:px-12"
      >
        <div className="absolute inset-0">
          <Image
            src={safetyContent.bgImage}
            alt={safetyContent.bgAlt}
            fill
            sizes="100vw"
            className="object-cover object-center opacity-55"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1a1033]/80 via-[#2a1548]/68 to-[#591548]/78" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#130c26]/70 via-transparent to-[#120b24]/80" />
        </div>

        <div className="relative mx-auto max-w-[1120px]">
          <div className="mx-auto max-w-[660px] text-center">
            <p className="flex items-center justify-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em]">
              <span className="italic text-[#e093b9]">
                {safetyContent.step}
              </span>
              <span className="text-[#e8b4d0]">{safetyContent.eyebrow}</span>
            </p>

            <h2 className="mt-2.5 text-3xl font-extrabold tracking-[-0.025em] text-white sm:text-4xl lg:text-[40px] lg:leading-[1.14]">
              {safetyContent.headingPrefix}
              <span className="text-[#f472b6]">
                {safetyContent.headingAccent}
              </span>
            </h2>

            <p className="mt-2 text-[12px] leading-[1.55] text-white/80">
              {safetyContent.description}
            </p>
          </div>

          <div className="mt-9 grid grid-cols-1 gap-6 md:grid-cols-3">
            {safetyContent.cards.map((card) => {
              const Icon = card.icon;

              return (
                <article
                  key={card.id}
                  className="flex flex-col rounded-[24px] border border-white/15 bg-white/[0.08] p-6 shadow-[0_12px_32px_rgba(10,8,24,0.3)] backdrop-blur-md"
                >
                  <span
                    className={`inline-flex h-9 w-9 items-center justify-center rounded-xl shadow-sm ${card.iconBgClass}`}
                  >
                    <Icon className="h-4 w-4 stroke-[2.2]" aria-hidden="true" />
                  </span>

                  <h3 className="mt-4 text-[15px] font-extrabold leading-snug tracking-[-0.015em] text-white">
                    {card.title}
                  </h3>

                  <p className="mt-2 text-[11px] leading-[1.6] text-white/80">
                    {card.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Section 06: Service Status FAQs (Soft ice-lavender #f8f9fe background) */}
      <section
        id={faqsContent.id}
        className="w-full bg-[#f8f9fe] px-4 py-14 sm:px-8 lg:px-12"
      >
        <div className="mx-auto max-w-[1120px]">
          <div>
            <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em]">
              <span className="italic text-[#e093b9]">{faqsContent.step}</span>
              <span className="text-[#9d175d]">{faqsContent.eyebrow}</span>
            </p>

            <h2 className="mt-2.5 text-3xl font-extrabold tracking-[-0.025em] text-[#0c1438] sm:text-[36px]">
              {faqsContent.headingPrefix}
              <span className="text-[#b81d78]">
                {faqsContent.headingAccent}
              </span>
            </h2>
          </div>

          <div className="mt-7 grid grid-cols-1 items-start gap-4 md:grid-cols-2">
            {faqItems.map((item) => {
              const isOpen = Boolean(openFaqIds[item.id]);

              return (
                <div
                  key={item.id}
                  className="overflow-hidden rounded-2xl border border-[#e7eaf3] bg-white shadow-[0_2px_10px_rgba(15,23,42,0.025)] transition hover:border-[#d5dbea]"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggleFaq(item.id)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                  >
                    <span className="text-[13.5px] font-bold leading-snug text-[#0c1438]">
                      {item.question}
                    </span>

                    <Plus
                      className={`h-4 w-4 shrink-0 stroke-[2.2] text-[#e11874] transition-transform duration-200 ${
                        isOpen ? "rotate-45" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {isOpen && (
                    <div className="border-t border-[#f1f3f9] px-5 py-3.5 text-[12px] leading-[1.6] text-[#4b5563]">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. Section 07: More help (Pure white background) */}
      <section
        id={moreHelpContent.id}
        className="w-full bg-white px-4 py-14 sm:px-8 lg:px-12"
      >
        <div className="mx-auto max-w-[1120px]">
          <div>
            <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em]">
              <span className="italic text-[#e093b9]">
                {moreHelpContent.step}
              </span>
              <span className="text-[#9d175d]">{moreHelpContent.eyebrow}</span>
            </p>

            <h2 className="mt-2.5 text-3xl font-extrabold tracking-[-0.025em] text-[#0c1438] sm:text-[36px]">
              {moreHelpContent.headingPrefix}
              <span className="text-[#b81d78]">
                {moreHelpContent.headingAccent}
              </span>
            </h2>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-3">
            {moreHelpContent.cards.map((card) => (
              <article
                key={card.id}
                className="flex flex-col overflow-hidden rounded-3xl border border-[#eceef6] bg-white shadow-[0_8px_24px_rgba(15,23,42,0.045)]"
              >
                <div className="relative h-[165px] w-full overflow-hidden bg-[#1e293b]">
                  <Image
                    src={card.image}
                    alt={card.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover object-center"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p className="text-[8.5px] font-extrabold uppercase tracking-[0.16em] text-[#b81d78]">
                      {card.eyebrow}
                    </p>

                    <h3 className="mt-1.5 text-[15px] font-extrabold leading-snug tracking-[-0.015em] text-[#0c1438]">
                      {card.title}
                    </h3>

                    <p className="mt-1 text-[11px] leading-[1.55] text-[#4b5563]">
                      {card.description}
                    </p>
                  </div>

                  <div className="mt-4">
                    <Link
                      href={card.cta.href}
                      className="inline-flex items-center gap-1 text-[11px] font-bold text-[#c81878] transition hover:underline"
                    >
                      <span>{card.cta.label}</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 shrink-0 stroke-[2.2]"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Bottom CTA Banner: Still having problems? (Dark gradient banner) */}
      <section
        id={bottomCtaContent.id}
        className="relative w-full overflow-hidden bg-[#0c071c] bg-[radial-gradient(ellipse_55%_95%_at_92%_12%,rgba(131,20,88,0.62)_0%,rgba(66,13,56,0.28)_48%,transparent_78%),radial-gradient(ellipse_50%_80%_at_12%_92%,rgba(34,20,78,0.65)_0%,transparent_70%),linear-gradient(115deg,#0f0a24_0%,#140921_55%,#2b0b28_100%)] px-4 py-14 sm:px-8 lg:px-12"
      >
        <div className="mx-auto flex max-w-[1120px] flex-col items-stretch justify-between gap-8 md:flex-row md:items-center">
          {/* Left heading & subtext */}
          <div className="max-w-[700px]">
            <h2 className="text-3xl font-extrabold tracking-[-0.025em] text-white sm:text-4xl lg:text-[42px] lg:leading-[1.12]">
              {bottomCtaContent.headingPrefix}
              <span className="font-normal italic text-[#f3a8cc]">
                {bottomCtaContent.headingAccent}
              </span>
            </h2>

            <p className="mt-2.5 text-[14px] leading-[1.6] text-white/65 sm:text-[15px]">
              {bottomCtaContent.description}
            </p>
          </div>

          {/* Right stacked buttons */}
          <div className="flex w-full shrink-0 flex-col gap-3 md:w-[272px]">
            <Link
              href={bottomCtaContent.primary.href}
              className="inline-flex h-12 w-full items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-gradient-to-r from-[#e2187d] to-[#c91485] px-5 text-[13.5px] font-semibold text-white shadow-[0_8px_24px_rgba(226,24,125,0.45)] transition hover:brightness-110"
            >
              <span>{bottomCtaContent.primary.label}</span>
              <ChevronRight
                className="h-4 w-4 shrink-0 stroke-[2.5]"
                aria-hidden="true"
              />
            </Link>

            <Link
              href={bottomCtaContent.secondary.href}
              className="inline-flex h-12 w-full items-center justify-center whitespace-nowrap rounded-lg border border-white/25 bg-white/[0.03] px-5 text-[13.5px] font-semibold text-white/90 transition hover:border-white/45 hover:bg-white/[0.08]"
            >
              {bottomCtaContent.secondary.label}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
