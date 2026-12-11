"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  ChevronRight,
  FileCheck2,
  Info,
  MessageSquareText,
  Plus,
  ShieldCheck,
  Smartphone,
  X,
  type LucideIcon,
} from "lucide-react";

/* -------------------------------------------------------------------------- */
/* Section 01: Start Here - Who are the lines for?                            */
/* -------------------------------------------------------------------------- */

type AudienceId = "new-to-zoiko" | "existing-customer" | "business";

interface AudienceOption {
  id: AudienceId;
  title: string;
  subtitle: string;
  image: string;
  alt: string;
  bannerTitle: string;
  bannerDescription: string;
  ctaLabel: string;
  ctaHref: string;
}

const whoAreLinesForContent = {
  id: "who-are-the-lines-for",
  step: "01",
  eyebrow: "START HERE",
  headingPrefix: "Who are the lines ",
  headingAccent: "for?",
  description: "Choose one — we’ll show you the right next step.",
  options: [
    {
      id: "new-to-zoiko",
      title: "I’m new to Zoiko",
      subtitle: "Lines for a household, friends or a group.",
      image: "/Images/footer-multi-line-plans/5.png",
      alt: "Group of people standing together by the ocean at sunset",
      bannerTitle: "New lines for a household or group",
      bannerDescription:
        "Plan your lines below, then contact us. We’ll confirm which options are available and what they cost.",
      ctaLabel: "Contact us",
      ctaHref: "/contact",
    },
    {
      id: "existing-customer",
      title: "I’m already a customer",
      subtitle: "Add a line to an existing account.",
      image: "/Images/footer-multi-line-plans/6.png",
      alt: "Smartphone screen showing apps held near a calm waterfront",
      bannerTitle: "Adding a line to an existing account",
      bannerDescription:
        "Plan the extra line below, then sign in or contact us so we can check your current account and available options.",
      ctaLabel: "Contact us",
      ctaHref: "/contact",
    },
    {
      id: "business",
      title: "It’s for a business",
      subtitle: "Lines for staff or a company.",
      image: "/Images/footer-multi-line-plans/7.png",
      alt: "Presenter speaking to team members in a bright office space",
      bannerTitle: "Multi-line options for staff or a business",
      bannerDescription:
        "Outline your team’s lines below or explore business mobile options with our team.",
      ctaLabel: "Contact us",
      ctaHref: "/business/mobile",
    },
  ] as readonly AudienceOption[],
} as const;

/* -------------------------------------------------------------------------- */
/* Section 02: How Allowances Can Work - Separate or shared?                  */
/* -------------------------------------------------------------------------- */

const separateOrSharedContent = {
  id: "separate-or-shared",
  step: "02",
  eyebrow: "HOW ALLOWANCES CAN WORK",
  headingPrefix: "Separate or ",
  headingAccent: "shared?",
  description:
    "Two common ways multi-line plans work. This explains the idea — it doesn’t mean either is offered.",
  individual: {
    eyebrow: "INDIVIDUAL ALLOWANCES",
    title: "Each line has its own",
    description: "Every line gets its own data, minutes and texts.",
    bars: [
      { label: "Line 1", fillClass: "h-[66%] bg-[#e1187d]" },
      { label: "Line 2", fillClass: "h-[45%] bg-[#2f6df6]" },
      { label: "Line 3", fillClass: "h-[82%] bg-[#7c3aed]" },
      { label: "Line 4", fillClass: "h-[34%] bg-[#f59e0b]" },
    ],
    bullets: [
      "One person’s use doesn’t affect anyone else",
      "Each line can have a different allowance",
    ],
  },
  shared: {
    eyebrow: "SHARED ALLOWANCE",
    title: "Everyone draws from one pool",
    description: "Lines share one amount of data between them.",
    poolLabel: "One shared pool",
    nodes: ["bg-[#e1187d]", "bg-[#2f6df6]", "bg-[#7c3aed]", "bg-[#f59e0b]"],
    bullets: [
      "Flexible if some people use more than others",
      "One heavy user can use up the pool",
    ],
  },
  footerNote:
    "We’ll confirm which multi-line options are available, and their prices, when you contact us.",
} as const;

/* -------------------------------------------------------------------------- */
/* Section 03: Line Planner - Plan your lines                                 */
/* -------------------------------------------------------------------------- */

type UsageLevel = "Light use" | "Medium use" | "Heavy use";
type NumberChoice = "Keep their number" | "New number";
type SimChoice = "Physical SIM" | "eSIM";

interface PlannedLine {
  id: number;
  nickname: string;
  usage: UsageLevel;
  numberChoice: NumberChoice;
  simChoice: SimChoice;
}

const linePlannerContent = {
  id: "plan-your-lines",
  step: "03",
  eyebrow: "LINE PLANNER",
  headingPrefix: "Plan your ",
  headingAccent: "lines",
  description:
    "Note who needs a line and how they use their phone. It helps when you talk to us — nothing is sent or saved.",
  cardTitle: "Your lines",
  cardSubtitle: "Use a nickname — no phone numbers or account details needed.",
  usageLegend:
    "Light: calls, texts and messaging. Medium: social media, maps, some video. Heavy: lots of video and streaming.",
  summaryEyebrow: "SUMMARY",
  summaryTitle: "Your plan so far",
  summaryFooter:
    "Bring this summary when you contact us. Prices and options are confirmed by our team.",
  copyLabel: "Copy summary",
  copiedLabel: "Copied summary",
  ctaLabel: "Contact us",
  ctaHref: "/contact",
} as const;

const usageOptions: readonly UsageLevel[] = [
  "Light use",
  "Medium use",
  "Heavy use",
];
const numberOptions: readonly NumberChoice[] = [
  "Keep their number",
  "New number",
];
const simOptions: readonly SimChoice[] = ["Physical SIM", "eSIM"];

/* -------------------------------------------------------------------------- */
/* Section 04: Who Can Do What - Keeping each line private                    */
/* -------------------------------------------------------------------------- */

interface PrivacyCardItem {
  id: "account-holder" | "each-line-user" | "moving-numbers";
  title: string;
  description: string;
  image: string;
  alt: string;
  icon: LucideIcon;
  iconBadgeClass: string;
}

const keepingPrivateContent = {
  id: "keeping-each-line-private",
  step: "04",
  eyebrow: "WHO CAN DO WHAT",
  headingPrefix: "Keeping each line ",
  headingAccent: "private",
  description:
    "Being on the same account shouldn’t mean seeing someone else’s details.",
  cards: [
    {
      id: "account-holder",
      title: "Account holder",
      description:
        "Manages the account after signing in securely. Changes are checked before they happen.",
      image: "/Images/footer-multi-line-plans/8.png",
      alt: "Modern corridor with glass walls and clean architectural lighting",
      icon: ShieldCheck,
      iconBadgeClass: "bg-[#10b981] text-white",
    },
    {
      id: "each-line-user",
      title: "Each line user",
      description:
        "Uses their own line. Their usage and details aren’t shared with others without permission.",
      image: "/Images/footer-multi-line-plans/9.png",
      alt: "Smartphone showing app icons in a bright workspace",
      icon: Smartphone,
      iconBadgeClass: "bg-[#2f6df6] text-white",
    },
    {
      id: "moving-numbers",
      title: "Moving numbers",
      description:
        "Each line can keep its number with its own PAC code. You give it in a secure step, not on this page.",
      image: "/Images/footer-multi-line-plans/10.png",
      alt: "Two people talking in an office beside shelves and a laptop",
      icon: MessageSquareText,
      iconBadgeClass: "bg-[#7c3aed] text-white",
    },
  ] as readonly PrivacyCardItem[],
} as const;

/* -------------------------------------------------------------------------- */
/* Section 05: Questions - Multi-line FAQs                                    */
/* -------------------------------------------------------------------------- */

const faqsContent = {
  id: "multi-line-faqs",
  step: "05",
  eyebrow: "QUESTIONS",
  headingPrefix: "Multi-line ",
  headingAccent: "FAQs",
  image: "/Images/footer-multi-line-plans/11.png",
  alt: "Family and friends standing together along the shore at sunset",
} as const;

interface FaqItem {
  id:
    | "family-discounts"
    | "share-data"
    | "add-line-to-account"
    | "everyone-keep-number"
    | "limit-on-lines"
    | "for-businesses";
  question: string;
  answer: string;
}

const faqItems: readonly FaqItem[] = [
  {
    id: "family-discounts",
    question: "Do you offer family discounts?",
    answer:
      "We don’t list multi-line bundles or discounts on this page yet. Plan your lines above and contact us so our team can confirm which options and prices are currently available.",
  },
  {
    id: "share-data",
    question: "Can we share data?",
    answer:
      "Multi-line plans can work with individual allowances per line or a shared pool, depending on what’s offered. We’ll confirm what’s available when you get in touch.",
  },
  {
    id: "add-line-to-account",
    question: "How do I add a line to my account?",
    answer:
      "Select “I’m already a customer” at the top, jot down the line details you need in the planner, and contact our team or sign in through your official account route.",
  },
  {
    id: "everyone-keep-number",
    question: "Can everyone keep their number?",
    answer:
      "Each line can request to keep its existing number using its own PAC code. We’ll ask for any transfer details through a secure step—not on this page.",
  },
  {
    id: "limit-on-lines",
    question: "Is there a limit on lines?",
    answer:
      "Any line limits depend on the specific multi-line option, account type, and eligibility checks. Our team will confirm the details before you commit.",
  },
  {
    id: "for-businesses",
    question: "Is this for businesses?",
    answer:
      "If you need lines for staff or a company, select “It’s for a business” or visit our business mobile section so we can point you to the right team.",
  },
] as const;

/* -------------------------------------------------------------------------- */
/* Section 06: More In Mobile - Keep exploring                                */
/* -------------------------------------------------------------------------- */

const keepExploringContent = {
  id: "keep-exploring-multiline",
  step: "06",
  eyebrow: "MORE IN MOBILE",
  headingPrefix: "Keep ",
  headingAccent: "exploring",
  cards: [
    {
      id: "mobile-plans",
      eyebrow: "MOBILE",
      title: "Mobile Plans",
      description: "SIM-only plans for your phone.",
      image: "/Images/footer-multi-line-plans/12.png",
      alt: "Close-up of a smartphone screen displaying app icons",
      ctaLabel: "Find out",
      ctaHref: "/mobile/sim-only",
    },
    {
      id: "phone-and-sim-plans",
      eyebrow: "MOBILE",
      title: "Phone & SIM Plans",
      description: "Thinking about a new phone?",
      image: "/Images/footer-multi-line-plans/13.png",
      alt: "Smartphone lock screen beside wireless earbuds on a wooden table",
      ctaLabel: "Find out",
      ctaHref: "/mobile/phone-sim-plans",
    },
    {
      id: "mobile-for-business",
      eyebrow: "BUSINESS",
      title: "Mobile for business",
      description: "Lines for your team.",
      image: "/Images/footer-multi-line-plans/14.png",
      alt: "Team meeting in a modern office with a display screen and daylight",
      ctaLabel: "See more",
      ctaHref: "/business/mobile",
    },
  ],
} as const;

/* -------------------------------------------------------------------------- */
/* Bottom Banner: Talk to us about multiple lines                             */
/* -------------------------------------------------------------------------- */

const bottomBannerContent = {
  id: "talk-to-us-multiple-lines",
  heading: "Talk to us about multiple lines",
  description:
    "Bring your line plan and we’ll confirm which options are available.",
  primaryCta: {
    label: "Contact us",
    href: "/contact",
  },
  secondaryCta: {
    label: "SIM-only plans",
    href: "/mobile/sim-only",
  },
} as const;

const badgeColors = [
  "bg-[#e1187d]",
  "bg-[#2f6df6]",
  "bg-[#7c3aed]",
  "bg-[#0d9488]",
  "bg-[#b81d78]",
] as const;

export default function MultiLinePlansSections() {
  const [selectedAudience, setSelectedAudience] =
    useState<AudienceId>("new-to-zoiko");
  const [lines, setLines] = useState<PlannedLine[]>([
    {
      id: 1,
      nickname: "Line 1",
      usage: "Light use",
      numberChoice: "Keep their number",
      simChoice: "Physical SIM",
    },
    {
      id: 2,
      nickname: "Line 2",
      usage: "Light use",
      numberChoice: "Keep their number",
      simChoice: "Physical SIM",
    },
  ]);
  const [nextLineId, setNextLineId] = useState<number>(3);
  const [copiedSummary, setCopiedSummary] = useState<boolean>(false);
  const [openFaqIds, setOpenFaqIds] = useState<Record<string, boolean>>({});

  const activeAudience =
    whoAreLinesForContent.options.find((opt) => opt.id === selectedAudience) ??
    whoAreLinesForContent.options[0];

  const handleAddLine = () => {
    setLines((prev) => [
      ...prev,
      {
        id: nextLineId,
        nickname: `Line ${nextLineId}`,
        usage: "Light use",
        numberChoice: "Keep their number",
        simChoice: "Physical SIM",
      },
    ]);
    setNextLineId((n) => n + 1);
  };

  const handleRemoveLine = (id: number) => {
    setLines((prev) =>
      prev.length > 1 ? prev.filter((l) => l.id !== id) : prev,
    );
  };

  const updateLine = <K extends keyof PlannedLine>(
    id: number,
    field: K,
    value: PlannedLine[K],
  ) => {
    setLines((prev) =>
      prev.map((line) => (line.id === id ? { ...line, [field]: value } : line)),
    );
  };

  const handleCopySummary = async () => {
    const summaryText = [
      `Audience: ${activeAudience.title}`,
      `Lines (${lines.length}):`,
      ...lines.map(
        (line, index) =>
          `- ${line.nickname.trim() || `Line ${index + 1}`}: ${line.usage} · ${line.numberChoice} · ${line.simChoice}`,
      ),
    ].join("\n");

    try {
      await navigator.clipboard.writeText(summaryText);
      setCopiedSummary(true);
      setTimeout(() => setCopiedSummary(false), 2000);
    } catch {
      setCopiedSummary(false);
    }
  };

  const toggleFaq = (id: FaqItem["id"]) => {
    setOpenFaqIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <>
      {/* 1. Section 01: Who are the lines for? (Pure white background) */}
      <section
        id={whoAreLinesForContent.id}
        className="w-full bg-white px-4 py-14 sm:px-8 lg:px-12"
      >
        <div className="mx-auto max-w-[1120px]">
          <div className="mx-auto max-w-[660px] text-center">
            <p className="flex items-center justify-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em]">
              <span className="italic text-[#e093b9]">
                {whoAreLinesForContent.step}
              </span>
              <span className="text-[#9d175d]">
                {whoAreLinesForContent.eyebrow}
              </span>
            </p>

            <h2 className="mt-2.5 text-3xl font-extrabold tracking-[-0.025em] text-[#0c1438] sm:text-[36px]">
              {whoAreLinesForContent.headingPrefix}
              <span className="text-[#b81d78]">
                {whoAreLinesForContent.headingAccent}
              </span>
            </h2>

            <p className="mt-1.5 text-[12px] leading-[1.55] text-[#4b5563]">
              {whoAreLinesForContent.description}
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
            {whoAreLinesForContent.options.map((option) => {
              const isSelected = selectedAudience === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setSelectedAudience(option.id)}
                  className={`flex flex-col overflow-hidden rounded-[22px] bg-white text-left transition ${
                    isSelected
                      ? "border-2 border-[#b81d78] shadow-[0_10px_26px_rgba(184,29,120,0.12)]"
                      : "border border-[#eceef6] shadow-[0_6px_20px_rgba(15,23,42,0.03)] hover:border-[#d5dbea]"
                  }`}
                >
                  <div className="relative h-[136px] w-full overflow-hidden bg-[#1e293b]">
                    <Image
                      src={option.image}
                      alt={option.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover object-center"
                    />
                    <span
                      aria-hidden="true"
                      className={`absolute top-3 right-3 flex h-5 w-5 items-center justify-center rounded-full shadow-xs ${
                        isSelected
                          ? "border-2 border-white bg-[#b81d78]"
                          : "border border-white/80 bg-white"
                      }`}
                    >
                      {isSelected && (
                        <span className="h-2 w-2 rounded-full bg-white" />
                      )}
                    </span>
                  </div>

                  <div className="p-5">
                    <h3 className="text-[14px] font-extrabold leading-snug tracking-[-0.015em] text-[#0c1438]">
                      {option.title}
                    </h3>
                    <p className="mt-1 text-[10.5px] leading-[1.5] text-[#64748b]">
                      {option.subtitle}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Dark contextual banner below audience cards */}
          <div className="mt-6 flex flex-col justify-between gap-4 rounded-[20px] bg-[#041819] px-6 py-5 text-white shadow-[0_10px_24px_rgba(4,24,25,0.16)] sm:flex-row sm:items-center sm:px-7">
            <div>
              <h3 className="text-[14.5px] font-extrabold tracking-[-0.015em] text-white">
                {activeAudience.bannerTitle}
              </h3>
              <p className="mt-1 text-[11px] leading-[1.55] text-white/75">
                {activeAudience.bannerDescription}
              </p>
            </div>

            <Link
              href={activeAudience.ctaHref}
              className="inline-flex h-10 shrink-0 items-center justify-center gap-1 rounded-xl bg-gradient-to-r from-[#e2187d] to-[#c91485] px-4 text-[11px] font-bold text-white shadow-[0_8px_20px_rgba(226,24,125,0.4)] transition hover:brightness-110"
            >
              <span>{activeAudience.ctaLabel}</span>
              <ChevronRight
                className="h-3.5 w-3.5 shrink-0 stroke-[2.5]"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </section>

      {/* 2. Section 02: Separate or shared? (Soft lilac #f8f3fc background) */}
      <section
        id={separateOrSharedContent.id}
        className="w-full bg-[#f8f3fc] px-4 py-14 sm:px-8 lg:px-12"
      >
        <div className="mx-auto max-w-[1120px]">
          <div className="mx-auto max-w-[660px] text-center">
            <p className="flex items-center justify-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em]">
              <span className="italic text-[#e093b9]">
                {separateOrSharedContent.step}
              </span>
              <span className="text-[#9d175d]">
                {separateOrSharedContent.eyebrow}
              </span>
            </p>

            <h2 className="mt-2.5 text-3xl font-extrabold tracking-[-0.025em] text-[#0c1438] sm:text-[36px]">
              {separateOrSharedContent.headingPrefix}
              <span className="text-[#b81d78]">
                {separateOrSharedContent.headingAccent}
              </span>
            </h2>

            <p className="mt-1.5 text-[12px] leading-[1.55] text-[#4b5563]">
              {separateOrSharedContent.description}
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {/* Left card: Individual allowances */}
            <article className="flex flex-col justify-between rounded-[24px] border border-[#ece4f5] bg-white p-6 shadow-[0_8px_24px_rgba(15,23,42,0.035)] sm:p-7">
              <div>
                <p className="text-[8px] font-extrabold uppercase tracking-[0.16em] text-[#2f6df6]">
                  {separateOrSharedContent.individual.eyebrow}
                </p>

                <h3 className="mt-1.5 text-[17px] font-extrabold tracking-[-0.015em] text-[#0c1438]">
                  {separateOrSharedContent.individual.title}
                </h3>

                <p className="mt-1 text-[11px] text-[#64748b]">
                  {separateOrSharedContent.individual.description}
                </p>

                <div className="mt-6 grid grid-cols-4 gap-4 px-2 sm:px-6">
                  {separateOrSharedContent.individual.bars.map((bar) => (
                    <div
                      key={bar.label}
                      className="flex flex-col items-center gap-2"
                    >
                      <div className="relative flex h-24 w-10 items-end overflow-hidden rounded-xl bg-[#eef2fb]">
                        <div className={`w-full rounded-xl ${bar.fillClass}`} />
                      </div>
                      <span className="text-[9.5px] font-bold text-[#334155]">
                        {bar.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <ul className="mt-6 space-y-2 border-t border-[#f1f3f9] pt-4">
                {separateOrSharedContent.individual.bullets.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex items-start gap-2 text-[10.5px] text-[#4b5563]"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2f6df6]"
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </article>

            {/* Right card: Shared allowance */}
            <article className="flex flex-col justify-between rounded-[24px] border border-[#ece4f5] bg-white p-6 shadow-[0_8px_24px_rgba(15,23,42,0.035)] sm:p-7">
              <div>
                <p className="text-[8px] font-extrabold uppercase tracking-[0.16em] text-[#059669]">
                  {separateOrSharedContent.shared.eyebrow}
                </p>

                <h3 className="mt-1.5 text-[17px] font-extrabold tracking-[-0.015em] text-[#0c1438]">
                  {separateOrSharedContent.shared.title}
                </h3>

                <p className="mt-1 text-[11px] text-[#64748b]">
                  {separateOrSharedContent.shared.description}
                </p>

                <div className="mt-6 flex flex-col items-center">
                  <div className="relative flex h-24 w-48 items-center justify-center overflow-hidden rounded-2xl border border-[#b9f0d9] bg-[#e6faf2]">
                    <div className="absolute inset-x-0 bottom-0 h-[55%] rounded-b-2xl bg-[#10b981]/85" />
                    <span className="relative z-10 text-[10.5px] font-extrabold text-[#065f46]">
                      {separateOrSharedContent.shared.poolLabel}
                    </span>
                  </div>

                  <div className="mt-2.5 flex items-center gap-5">
                    {separateOrSharedContent.shared.nodes.map(
                      (dotClass, idx) => (
                        <div
                          key={idx}
                          className="flex flex-col items-center gap-1"
                        >
                          <span className="h-2.5 w-px bg-[#cbd5e1]" />
                          <span
                            className={`h-3 w-3 rounded-full ${dotClass}`}
                          />
                        </div>
                      ),
                    )}
                  </div>
                </div>
              </div>

              <ul className="mt-6 space-y-2 border-t border-[#f1f3f9] pt-4">
                {separateOrSharedContent.shared.bullets.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex items-start gap-2 text-[10.5px] text-[#4b5563]"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#059669]"
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </article>
          </div>

          <div className="mt-6 flex items-center justify-center gap-2 rounded-2xl border border-[#f5e1b8] bg-[#fdf7ea] px-4 py-3 text-center text-[10.5px] font-medium text-[#7c4d0c]">
            <Info
              className="h-3.5 w-3.5 shrink-0 stroke-[2.2] text-[#b45309]"
              aria-hidden="true"
            />
            <span>{separateOrSharedContent.footerNote}</span>
          </div>
        </div>
      </section>

      {/* 3. Section 03: Plan your lines (Pure white background) */}
      <section
        id={linePlannerContent.id}
        className="w-full bg-white px-4 py-14 sm:px-8 lg:px-12"
      >
        <div className="mx-auto max-w-[1120px]">
          <div className="mx-auto max-w-[680px] text-center">
            <p className="flex items-center justify-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em]">
              <span className="italic text-[#e093b9]">
                {linePlannerContent.step}
              </span>
              <span className="text-[#9d175d]">
                {linePlannerContent.eyebrow}
              </span>
            </p>

            <h2 className="mt-2.5 text-3xl font-extrabold tracking-[-0.025em] text-[#0c1438] sm:text-[36px]">
              {linePlannerContent.headingPrefix}
              <span className="text-[#b81d78]">
                {linePlannerContent.headingAccent}
              </span>
            </h2>

            <p className="mt-1.5 text-[12px] leading-[1.55] text-[#4b5563]">
              {linePlannerContent.description}
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
            {/* Left planner card */}
            <div className="rounded-[24px] border border-[#eceef6] bg-white p-6 shadow-[0_8px_24px_rgba(15,23,42,0.035)] sm:p-7 lg:col-span-8">
              <h3 className="text-[16px] font-extrabold tracking-[-0.015em] text-[#0c1438]">
                {linePlannerContent.cardTitle}
              </h3>
              <p className="mt-1 text-[10.5px] text-[#64748b]">
                {linePlannerContent.cardSubtitle}
              </p>
              <p className="mt-1.5 text-[9.5px] text-[#94a3b8]">
                {linePlannerContent.usageLegend}
              </p>

              <div className="mt-5 divide-y divide-[#f1f3f9]">
                {lines.map((line, idx) => {
                  const badgeClass = badgeColors[idx % badgeColors.length];
                  return (
                    <div
                      key={line.id}
                      className="flex items-start gap-3.5 py-4 first:pt-1"
                    >
                      <span
                        className={`mt-5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[11px] font-extrabold text-white ${badgeClass}`}
                      >
                        {idx + 1}
                      </span>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-end gap-3">
                          <div className="flex-1">
                            <label
                              htmlFor={`line-nickname-${line.id}`}
                              className="block text-[9.5px] font-bold text-[#334155]"
                            >
                              Nickname
                            </label>
                            <input
                              id={`line-nickname-${line.id}`}
                              type="text"
                              value={line.nickname}
                              onChange={(e) =>
                                updateLine(line.id, "nickname", e.target.value)
                              }
                              className="mt-1 h-9 w-full rounded-lg border border-[#e2e6f0] bg-white px-3 text-[11px] font-bold text-[#0c1438] outline-none focus:border-[#b81d78]"
                            />
                          </div>

                          <button
                            type="button"
                            aria-label={`Remove ${line.nickname || `Line ${idx + 1}`}`}
                            disabled={lines.length <= 1}
                            onClick={() => handleRemoveLine(line.id)}
                            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#f5c2c2] text-[#dc2626] transition hover:bg-[#fef2f2] disabled:cursor-not-allowed disabled:opacity-40"
                          >
                            <X className="h-3.5 w-3.5 stroke-[2.2]" />
                          </button>
                        </div>

                        <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
                          <div>
                            <label
                              htmlFor={`line-usage-${line.id}`}
                              className="block text-[9.5px] font-bold text-[#334155]"
                            >
                              How they use it
                            </label>
                            <select
                              id={`line-usage-${line.id}`}
                              value={line.usage}
                              onChange={(e) =>
                                updateLine(
                                  line.id,
                                  "usage",
                                  e.target.value as UsageLevel,
                                )
                              }
                              className="mt-1 h-9 w-full rounded-lg border border-[#e2e6f0] bg-white px-2.5 text-[10.5px] font-bold text-[#0c1438] outline-none focus:border-[#b81d78]"
                            >
                              {usageOptions.map((opt) => (
                                <option key={opt} value={opt}>
                                  {opt}
                                </option>
                              ))}
                            </select>
                          </div>

                          <div>
                            <label
                              htmlFor={`line-number-${line.id}`}
                              className="block text-[9.5px] font-bold text-[#334155]"
                            >
                              Number
                            </label>
                            <select
                              id={`line-number-${line.id}`}
                              value={line.numberChoice}
                              onChange={(e) =>
                                updateLine(
                                  line.id,
                                  "numberChoice",
                                  e.target.value as NumberChoice,
                                )
                              }
                              className="mt-1 h-9 w-full rounded-lg border border-[#e2e6f0] bg-white px-2.5 text-[10.5px] font-bold text-[#0c1438] outline-none focus:border-[#b81d78]"
                            >
                              {numberOptions.map((opt) => (
                                <option key={opt} value={opt}>
                                  {opt}
                                </option>
                              ))}
                            </select>
                          </div>

                          <div>
                            <label
                              htmlFor={`line-sim-${line.id}`}
                              className="block text-[9.5px] font-bold text-[#334155]"
                            >
                              SIM
                            </label>
                            <select
                              id={`line-sim-${line.id}`}
                              value={line.simChoice}
                              onChange={(e) =>
                                updateLine(
                                  line.id,
                                  "simChoice",
                                  e.target.value as SimChoice,
                                )
                              }
                              className="mt-1 h-9 w-full rounded-lg border border-[#e2e6f0] bg-white px-2.5 text-[10.5px] font-bold text-[#0c1438] outline-none focus:border-[#b81d78]"
                            >
                              {simOptions.map((opt) => (
                                <option key={opt} value={opt}>
                                  {opt}
                                </option>
                              ))}
                            </select>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-4">
                <button
                  type="button"
                  onClick={handleAddLine}
                  className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-dashed border-[#6ee7b7] bg-[#ecfdf5] px-4 text-[11px] font-bold text-[#047857] transition hover:bg-[#d1fae5]"
                >
                  <Plus className="h-3.5 w-3.5 stroke-[2.5]" />
                  <span>Add a line</span>
                </button>
              </div>
            </div>

            {/* Right dark summary card */}
            <aside className="rounded-[24px] bg-[#041819] p-6 text-white shadow-[0_12px_28px_rgba(4,24,25,0.2)] sm:p-7 lg:col-span-4">
              <p className="text-[7.5px] font-extrabold uppercase tracking-[0.18em] text-[#34d399]">
                {linePlannerContent.summaryEyebrow}
              </p>

              <h3 className="mt-1 text-[17px] font-extrabold tracking-[-0.015em] text-white">
                {linePlannerContent.summaryTitle}
              </h3>

              <div className="mt-4 space-y-3">
                {lines.map((line, idx) => {
                  const badgeClass = badgeColors[idx % badgeColors.length];
                  return (
                    <div
                      key={line.id}
                      className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.05] p-3"
                    >
                      <span
                        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[10px] font-extrabold text-white ${badgeClass}`}
                      >
                        {idx + 1}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="text-[11px] font-bold text-white">
                          {line.nickname.trim() || `Line ${idx + 1}`}
                        </p>
                        <p className="mt-0.5 text-[9.5px] leading-[1.4] text-white/70">
                          {line.usage} · {line.numberChoice} · {line.simChoice}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3 text-[11px]">
                <span className="font-semibold text-white/75">Lines</span>
                <span className="font-extrabold text-white">
                  {lines.length}
                </span>
              </div>

              <p className="mt-2.5 text-[9.5px] leading-[1.5] text-white/65">
                {linePlannerContent.summaryFooter}
              </p>

              <div className="mt-4 space-y-2.5">
                <button
                  type="button"
                  onClick={handleCopySummary}
                  className="inline-flex h-10 w-full items-center justify-center rounded-xl border border-white/25 bg-white/[0.04] px-4 text-[11px] font-bold text-white transition hover:border-white/45 hover:bg-white/[0.1]"
                >
                  {copiedSummary
                    ? linePlannerContent.copiedLabel
                    : linePlannerContent.copyLabel}
                </button>

                <Link
                  href={linePlannerContent.ctaHref}
                  className="inline-flex h-10 w-full items-center justify-center gap-1 rounded-xl bg-gradient-to-r from-[#e2187d] to-[#c91485] px-4 text-[11px] font-bold text-white shadow-[0_8px_20px_rgba(226,24,125,0.4)] transition hover:brightness-110"
                >
                  <span>{linePlannerContent.ctaLabel}</span>
                  <ChevronRight
                    className="h-3.5 w-3.5 shrink-0 stroke-[2.5]"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* 4. Section 04: Keeping each line private (Soft lilac #f8f3fc background) */}
      <section
        id={keepingPrivateContent.id}
        className="w-full bg-[#f8f3fc] px-4 py-14 sm:px-8 lg:px-12"
      >
        <div className="mx-auto max-w-[1120px]">
          <div className="mx-auto max-w-[660px] text-center">
            <p className="flex items-center justify-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em]">
              <span className="italic text-[#e093b9]">
                {keepingPrivateContent.step}
              </span>
              <span className="text-[#9d175d]">
                {keepingPrivateContent.eyebrow}
              </span>
            </p>

            <h2 className="mt-2.5 text-3xl font-extrabold tracking-[-0.025em] text-[#0c1438] sm:text-[36px]">
              {keepingPrivateContent.headingPrefix}
              <span className="text-[#b81d78]">
                {keepingPrivateContent.headingAccent}
              </span>
            </h2>

            <p className="mt-1.5 text-[12px] leading-[1.55] text-[#4b5563]">
              {keepingPrivateContent.description}
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {keepingPrivateContent.cards.map((card) => {
              const Icon = card.icon;
              return (
                <article
                  key={card.id}
                  className="relative flex min-h-[210px] flex-col justify-end overflow-hidden rounded-[22px] bg-[#161a26] p-5 text-white shadow-[0_10px_26px_rgba(15,23,42,0.12)]"
                >
                  <Image
                    src={card.image}
                    alt={card.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover object-center opacity-70"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0d111c]/95 via-[#111726]/80 to-[#0d111c]/20" />

                  <div className="relative z-10">
                    <span
                      className={`mb-3 inline-flex h-7 w-7 items-center justify-center rounded-lg shadow-sm ${card.iconBadgeClass}`}
                    >
                      <Icon
                        className="h-3.5 w-3.5 stroke-[2.2]"
                        aria-hidden="true"
                      />
                    </span>

                    <h3 className="text-[14px] font-extrabold leading-snug tracking-[-0.015em] text-white">
                      {card.title}
                    </h3>

                    <p className="mt-1 text-[10px] leading-[1.5] text-white/80">
                      {card.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Section 05: Multi-line FAQs (Pure white background) */}
      <section
        id={faqsContent.id}
        className="w-full bg-white px-4 py-14 sm:px-8 lg:px-12"
      >
        <div className="mx-auto max-w-[1120px]">
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <div className="relative h-[340px] w-full overflow-hidden rounded-[24px] bg-[#1e293b] shadow-[0_10px_28px_rgba(15,23,42,0.06)] sm:h-[380px]">
                <Image
                  src={faqsContent.image}
                  alt={faqsContent.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover object-center"
                />
              </div>
            </div>

            <div className="lg:col-span-8">
              <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em]">
                <span className="italic text-[#e093b9]">
                  {faqsContent.step}
                </span>
                <span className="text-[#9d175d]">{faqsContent.eyebrow}</span>
              </p>

              <h2 className="mt-2 text-3xl font-extrabold tracking-[-0.025em] text-[#0c1438] sm:text-[34px]">
                {faqsContent.headingPrefix}
                <span className="text-[#b81d78]">
                  {faqsContent.headingAccent}
                </span>
              </h2>

              <div className="mt-5 space-y-3">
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
                        className="flex w-full items-center justify-between gap-4 px-5 py-3.5 text-left"
                      >
                        <span className="text-[12.5px] font-bold leading-snug text-[#0c1438]">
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
                        <div className="border-t border-[#f1f3f9] px-5 py-3.5 text-[11.5px] leading-[1.6] text-[#4b5563]">
                          {item.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Section 06: Keep exploring + Bottom CTA Banner (Soft lilac #f8f3fc background) */}
      <section
        id={keepExploringContent.id}
        className="w-full bg-[#f8f3fc] px-4 py-14 sm:px-8 lg:px-12"
      >
        <div className="mx-auto max-w-[1120px]">
          <div>
            <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em]">
              <span className="italic text-[#e093b9]">
                {keepExploringContent.step}
              </span>
              <span className="text-[#9d175d]">
                {keepExploringContent.eyebrow}
              </span>
            </p>

            <h2 className="mt-2.5 text-3xl font-extrabold tracking-[-0.025em] text-[#0c1438] sm:text-[36px]">
              {keepExploringContent.headingPrefix}
              <span className="text-[#b81d78]">
                {keepExploringContent.headingAccent}
              </span>
            </h2>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-3">
            {keepExploringContent.cards.map((card) => (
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
                      href={card.ctaHref}
                      className="inline-flex items-center gap-1 text-[11px] font-bold text-[#c81878] transition hover:underline"
                    >
                      <span>{card.ctaLabel}</span>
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

          {/* Bottom dark gradient banner */}
          <div
            id={bottomBannerContent.id}
            className="relative mt-10 overflow-hidden rounded-[26px] bg-[#0c071c] bg-[radial-gradient(ellipse_55%_95%_at_92%_12%,rgba(131,20,88,0.62)_0%,rgba(66,13,56,0.28)_48%,transparent_78%),radial-gradient(ellipse_50%_80%_at_12%_92%,rgba(34,20,78,0.65)_0%,transparent_70%),linear-gradient(115deg,#0f0a24_0%,#140921_55%,#2b0b28_100%)] px-6 py-10 text-white shadow-[0_14px_34px_rgba(12,7,28,0.22)] sm:px-10"
          >
            <div className="flex flex-col items-stretch justify-between gap-6 md:flex-row md:items-center">
              <div className="max-w-[600px]">
                <h2 className="text-2xl font-extrabold tracking-[-0.025em] text-white sm:text-[32px] sm:leading-[1.15]">
                  {bottomBannerContent.heading}
                </h2>

                <p className="mt-2 text-[12.5px] leading-[1.6] text-white/70">
                  {bottomBannerContent.description}
                </p>
              </div>

              <div className="flex w-full shrink-0 flex-col gap-2.5 md:w-[215px]">
                <Link
                  href={bottomBannerContent.primaryCta.href}
                  className="inline-flex h-10 w-full items-center justify-center gap-1.5 whitespace-nowrap rounded-lg bg-gradient-to-r from-[#e2187d] to-[#c91485] px-4 text-[12px] font-semibold text-white shadow-[0_8px_20px_rgba(226,24,125,0.45)] transition hover:brightness-110"
                >
                  <span>{bottomBannerContent.primaryCta.label}</span>
                  <ChevronRight
                    className="h-3.5 w-3.5 shrink-0 stroke-[2.5]"
                    aria-hidden="true"
                  />
                </Link>

                <Link
                  href={bottomBannerContent.secondaryCta.href}
                  className="inline-flex h-10 w-full items-center justify-center whitespace-nowrap rounded-lg border border-white/25 bg-white/[0.03] px-4 text-[12px] font-semibold text-white/90 transition hover:border-white/45 hover:bg-white/[0.08]"
                >
                  {bottomBannerContent.secondaryCta.label}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Unused icon helper to keep imports clean if needed */}
      {false && <Check className="h-3 w-3" /> && (
        <FileCheck2 className="h-3 w-3" />
      )}
    </>
  );
}
