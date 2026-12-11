"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  ChevronRight,
  Compass,
  CreditCard,
  Globe,
  Heart,
  Plus,
  Smartphone,
  Users,
  Wifi,
  type LucideIcon,
} from "lucide-react";

/* -------------------------------------------------------------------------- */
/* Section 01: Who's It For? - Tell us who you are                            */
/* -------------------------------------------------------------------------- */

type PersonaId = "student" | "young-person" | "buying-for-someone" | "not-sure";

interface PersonaOption {
  id: PersonaId;
  title: string;
  subtitle: string;
  icon: LucideIcon;
  iconBadgeClass: string;
  activeCardClass: string;
  detailEyebrow: string;
  detailTitle: string;
  detailPoints: readonly string[];
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
}

const tellUsWhoYouAreContent = {
  id: "tell-us-who-you-are",
  step: "01",
  eyebrow: "WHO’S IT FOR?",
  headingPrefix: "Tell us ",
  headingAccent: "who you are",
  description:
    "Pick one to see guidance that fits. We don’t ask for your age or any proof.",
  bannerImage: "/Images/footer-student-youth-plans/4.png",
  bannerAlt: "Person sitting on the floor with a notebook, pen, and laptop",
  personas: [
    {
      id: "student",
      title: "I’m a student",
      subtitle: "At college or university.",
      icon: Smartphone,
      iconBadgeClass: "bg-[#7c3aed] text-white",
      activeCardClass:
        "border-2 border-[#7c3aed] bg-[#f6f1fc] shadow-[0_8px_22px_rgba(124,58,237,0.1)]",
      detailEyebrow: "FOR STUDENTS",
      detailTitle: "Choosing a plan as a student",
      detailPoints: [
        "Think about how much data you use away from Wi-Fi",
        "A 30-day plan can be easier to change between terms",
        "Check the plan’s total cost and any price rises",
      ],
      primaryCta: { label: "View mobile plans", href: "/mobile/sim-only" },
      secondaryCta: { label: "Ask a question", href: "/contact" },
    },
    {
      id: "young-person",
      title: "I’m a young person",
      subtitle: "Getting my own plan.",
      icon: Users,
      iconBadgeClass: "bg-[#e1187d] text-white",
      activeCardClass:
        "border-2 border-[#e1187d] bg-[#fdf2f8] shadow-[0_8px_22px_rgba(225,24,125,0.1)]",
      detailEyebrow: "YOUNG PERSON",
      detailTitle: "Getting your own mobile plan",
      detailPoints: [
        "Check what’s included in your monthly allowance before you start",
        "Keep data roaming off unless you need it abroad",
        "Know how to reach support if you’re ever unsure about a charge",
      ],
      primaryCta: { label: "View mobile plans", href: "/mobile/sim-only" },
      secondaryCta: { label: "Ask a question", href: "/contact" },
    },
    {
      id: "buying-for-someone",
      title: "I’m buying for someone",
      subtitle: "A parent, carer or relative.",
      icon: Heart,
      iconBadgeClass: "bg-[#2f6df6] text-white",
      activeCardClass:
        "border-2 border-[#2f6df6] bg-[#eff6ff] shadow-[0_8px_22px_rgba(47,109,246,0.1)]",
      detailEyebrow: "PARENTS & CARERS",
      detailTitle: "Setting up a line for someone else",
      detailPoints: [
        "Decide whether you want separate line details or shared multi-line options",
        "Agree how usage and any out-of-plan extras will be handled",
        "Check billing terms and contract length before committing",
      ],
      primaryCta: { label: "Explore multi-line", href: "/mobile/multi-line" },
      secondaryCta: { label: "Ask a question", href: "/contact" },
    },
    {
      id: "not-sure",
      title: "I’m not sure",
      subtitle: "Just looking around.",
      icon: Compass,
      iconBadgeClass: "bg-[#059669] text-white",
      activeCardClass:
        "border-2 border-[#059669] bg-[#ecfdf5] shadow-[0_8px_22px_rgba(5,150,105,0.1)]",
      detailEyebrow: "GETTING STARTED",
      detailTitle: "Not sure where to start yet?",
      detailPoints: [
        "Start by estimating how much mobile data you use each month",
        "Compare flexible short-term options against longer commitments",
        "Reach out to our team if you’d like clear answers first",
      ],
      primaryCta: { label: "View mobile plans", href: "/mobile/sim-only" },
      secondaryCta: { label: "Ask a question", href: "/contact" },
    },
  ] as readonly PersonaOption[],
} as const;

/* -------------------------------------------------------------------------- */
/* Section 02: Who Pays? - Line user and account holder                       */
/* -------------------------------------------------------------------------- */

const lineUserAndAccountHolderContent = {
  id: "line-user-and-account-holder",
  step: "02",
  eyebrow: "WHO PAYS?",
  headingPrefix: "Line user and ",
  headingAccent: "account holder",
  description: "They can be the same person, or different people.",
  centerLabel: "can be the same person",
  lineUser: {
    title: "The line user",
    points: [
      "Uses the phone and the plan every day",
      "Should know how to get help",
      "Their details should be kept private",
    ],
  },
  accountHolder: {
    title: "The account holder",
    points: [
      "Agrees the contract and pays the bill",
      "Responsible for the account",
      "Can talk to us about the account after security checks",
    ],
  },
} as const;

/* -------------------------------------------------------------------------- */
/* Section 03: How Much Data? - Find your data style                          */
/* -------------------------------------------------------------------------- */

interface DataStyleCard {
  id: "light" | "medium" | "heavy";
  badge: "LIGHT" | "MEDIUM" | "HEAVY";
  badgeClass: string;
  activeSegments: number;
  segmentActiveClass: string;
  title: string;
  description: string;
  image: string;
  alt: string;
}

const dataStyleContent = {
  id: "find-your-data-style",
  step: "03",
  eyebrow: "HOW MUCH DATA?",
  headingPrefix: "Find your ",
  headingAccent: "data style",
  description:
    "A rough guide to help you think about what you need. Your plan shows the exact allowance.",
  cards: [
    {
      id: "light",
      badge: "LIGHT",
      badgeClass: "bg-white text-[#059669]",
      activeSegments: 2,
      segmentActiveClass: "bg-[#10b981]",
      title: "Mostly messages",
      description: "Chatting, calls and maps, with Wi-Fi at home and college.",
      image: "/Images/footer-student-youth-plans/5.png",
      alt: "Two people chatting across a table with a laptop in a bright room",
    },
    {
      id: "medium",
      badge: "MEDIUM",
      badgeClass: "bg-[#1e293b] text-white",
      activeSegments: 3,
      segmentActiveClass: "bg-[#2f6df6]",
      title: "Social and music",
      description: "Scrolling, music and some video when you’re out.",
      image: "/Images/footer-student-youth-plans/6.png",
      alt: "Young people writing and working together at a study table",
    },
    {
      id: "heavy",
      badge: "HEAVY",
      badgeClass: "bg-[#0c1438] text-white",
      activeSegments: 5,
      segmentActiveClass: "bg-[#e1187d]",
      title: "Video and streaming",
      description:
        "Watching lots of video or using your phone instead of Wi-Fi.",
      image: "/Images/footer-student-youth-plans/7.png",
      alt: "Hands holding a pen over notes and study sheets at a desk",
    },
  ] as readonly DataStyleCard[],
} as const;

/* -------------------------------------------------------------------------- */
/* Section 04: Money Tips - Spend smart                                       */
/* -------------------------------------------------------------------------- */

interface SpendSmartTip {
  id: "keep-phone" | "think-term" | "use-wifi" | "travelling";
  title: string;
  description: string;
  icon: LucideIcon;
  iconBoxClass: string;
}

const spendSmartContent = {
  id: "spend-smart",
  step: "04",
  eyebrow: "MONEY TIPS",
  headingPrefix: "Spend ",
  headingAccent: "smart",
  tips: [
    {
      id: "keep-phone",
      title: "Keep the phone you have",
      description:
        "A SIM-only plan is often cheaper than a new phone and plan.",
      icon: Smartphone,
      iconBoxClass: "bg-[#7c3aed] text-white",
    },
    {
      id: "think-term",
      title: "Think about the term",
      description:
        "A 30-day plan is flexible; a longer one fixes your plan for longer.",
      icon: Calendar,
      iconBoxClass: "bg-[#e1187d] text-white",
    },
    {
      id: "use-wifi",
      title: "Use Wi-Fi when you can",
      description: "Save your data for when you’re out and about.",
      icon: Wifi,
      iconBoxClass: "bg-[#2f6df6] text-white",
    },
    {
      id: "travelling",
      title: "Travelling?",
      description: "Check roaming before you go abroad.",
      icon: Globe,
      iconBoxClass: "bg-[#059669] text-white",
    },
  ] as readonly SpendSmartTip[],
} as const;

/* -------------------------------------------------------------------------- */
/* Full-bleed Privacy Banner: We won't ask for proof here                    */
/* -------------------------------------------------------------------------- */

const privacyBannerContent = {
  id: "we-wont-ask-for-proof-here",
  eyebrow: "YOUR PRIVACY",
  heading: "We won’t ask for proof here",
  description:
    "This page doesn’t ask for your date of birth, student ID or any documents.",
  points: [
    "No age or ID questions on this page",
    "Never email us copies of ID or student cards",
    "If a check is ever needed, we’ll explain why first",
  ],
  linkLabel: "Read our Privacy Policy",
  linkHref: "/privacy-policy",
  image: "/Images/footer-student-youth-plans/8.png",
  alt: "Open laptop glowing softly on a desk in a dark room",
} as const;

/* -------------------------------------------------------------------------- */
/* Section 05: Questions - Student & Youth FAQs                               */
/* -------------------------------------------------------------------------- */

const faqsContent = {
  id: "student-and-youth-faqs",
  step: "05",
  eyebrow: "QUESTIONS",
  headingPrefix: "Student & Youth ",
  headingAccent: "FAQs",
  image: "/Images/footer-student-youth-plans/9.png",
  alt: "Student writing notes at a table near a sunlit window",
} as const;

interface FaqItem {
  id:
    | "student-discounts"
    | "young-person-own-plan"
    | "prove-im-a-student"
    | "which-plan-choose"
    | "parents-control-spending";
  question: string;
  answer: string;
}

const faqItems: readonly FaqItem[] = [
  {
    id: "student-discounts",
    question: "Do you have student discounts?",
    answer:
      "Any student offers or promotions depend on current terms and availability. Check our plans page or ask our team what options are available right now.",
  },
  {
    id: "young-person-own-plan",
    question: "Can a young person have their own plan?",
    answer:
      "Account eligibility and contract rules depend on age, account type, and any applicable checks. We’ll explain how account holding and line usage work before you sign up.",
  },
  {
    id: "prove-im-a-student",
    question: "Do I need to prove I’m a student?",
    answer:
      "You don’t need to enter your age or student ID to browse this guide. If a specific offer or eligibility check applies later, we’ll explain why first—and never ask you to email copies of ID or student cards.",
  },
  {
    id: "which-plan-choose",
    question: "Which plan should I choose?",
    answer:
      "Start with how much data you use away from Wi-Fi and whether you prefer a flexible 30-day rolling plan or a longer term—and compare the total cost.",
  },
  {
    id: "parents-control-spending",
    question: "Can parents control spending?",
    answer:
      "Account settings, spend controls, and multi-line options depend on the specific plan and account setup. Ask us how controls work for your plan before you commit.",
  },
] as const;

/* -------------------------------------------------------------------------- */
/* Section 06: More In Mobile - Keep exploring                                */
/* -------------------------------------------------------------------------- */

const keepExploringContent = {
  id: "keep-exploring-student-youth",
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
      image: "/Images/footer-student-youth-plans/10.png",
      alt: "Close-up of a smartphone screen displaying app icons",
      ctaLabel: "Find out",
      ctaHref: "/mobile/sim-only",
    },
    {
      id: "multi-line-plans",
      eyebrow: "MOBILE",
      title: "Multi-line Plans",
      description: "Lines for a household.",
      image: "/Images/footer-student-youth-plans/11.png",
      alt: "Group of people standing together along the shore at sunset",
      ctaLabel: "Find out",
      ctaHref: "/mobile/multi-line",
    },
    {
      id: "esim",
      eyebrow: "MOBILE",
      title: "eSIM",
      description: "A digital SIM.",
      image: "/Images/footer-student-youth-plans/12.png",
      alt: "Smartphone screen showing apps held near a calm waterfront",
      ctaLabel: "Find out",
      ctaHref: "/mobile/sim-only",
    },
  ],
} as const;

/* -------------------------------------------------------------------------- */
/* Bottom Banner: Find a plan that fits                                       */
/* -------------------------------------------------------------------------- */

const bottomBannerContent = {
  id: "find-a-plan-that-fits",
  heading: "Find a plan that fits",
  description:
    "Start with our standard mobile plans, or ask us anything first.",
  primaryCta: {
    label: "View mobile plans",
    href: "/mobile/sim-only",
  },
  secondaryCta: {
    label: "Contact support",
    href: "/contact",
  },
} as const;

export default function StudentYouthPlansSections() {
  const [selectedPersona, setSelectedPersona] = useState<PersonaId>("student");
  const [selectedDataStyle, setSelectedDataStyle] = useState<
    DataStyleCard["id"] | null
  >(null);
  const [openFaqIds, setOpenFaqIds] = useState<Record<string, boolean>>({});

  const activePersona =
    tellUsWhoYouAreContent.personas.find((p) => p.id === selectedPersona) ??
    tellUsWhoYouAreContent.personas[0];

  const toggleFaq = (id: FaqItem["id"]) => {
    setOpenFaqIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <>
      {/* 1. Section 01: Tell us who you are (Pure white background) */}
      <section
        id={tellUsWhoYouAreContent.id}
        className="w-full bg-white px-4 py-14 sm:px-8 lg:px-12"
      >
        <div className="mx-auto max-w-[1120px]">
          <div className="mx-auto max-w-[680px] text-center">
            <p className="flex items-center justify-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em]">
              <span className="italic text-[#e093b9]">
                {tellUsWhoYouAreContent.step}
              </span>
              <span className="text-[#9d175d]">
                {tellUsWhoYouAreContent.eyebrow}
              </span>
            </p>

            <h2 className="mt-2.5 text-3xl font-extrabold tracking-[-0.025em] text-[#0c1438] sm:text-[36px]">
              {tellUsWhoYouAreContent.headingPrefix}
              <span className="text-[#b81d78]">
                {tellUsWhoYouAreContent.headingAccent}
              </span>
            </h2>

            <p className="mt-1.5 text-[12px] leading-[1.55] text-[#4b5563]">
              {tellUsWhoYouAreContent.description}
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {tellUsWhoYouAreContent.personas.map((persona) => {
              const Icon = persona.icon;
              const isSelected = selectedPersona === persona.id;
              return (
                <button
                  key={persona.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setSelectedPersona(persona.id)}
                  className={`flex flex-col items-start rounded-2xl p-5 text-left transition ${
                    isSelected
                      ? persona.activeCardClass
                      : "border border-[#e7eaf3] bg-white shadow-[0_4px_14px_rgba(15,23,42,0.025)] hover:border-[#cfd6e6]"
                  }`}
                >
                  <span
                    className={`flex h-8 w-8 items-center justify-center rounded-lg shadow-xs ${persona.iconBadgeClass}`}
                  >
                    <Icon className="h-4 w-4 stroke-[2.2]" aria-hidden="true" />
                  </span>

                  <h3 className="mt-3.5 text-[13px] font-extrabold text-[#0c1438]">
                    {persona.title}
                  </h3>
                  <p className="mt-1 text-[10px] text-[#64748b]">
                    {persona.subtitle}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Contextual split card below persona selector */}
          <div className="mt-6 grid grid-cols-1 overflow-hidden rounded-[24px] border border-[#e7eaf3] bg-white shadow-[0_8px_24px_rgba(15,23,42,0.04)] md:grid-cols-12">
            <div className="relative min-h-[200px] bg-[#1e293b] md:col-span-5">
              <Image
                src={tellUsWhoYouAreContent.bannerImage}
                alt={tellUsWhoYouAreContent.bannerAlt}
                fill
                sizes="(max-width: 768px) 100vw, 42vw"
                className="object-cover object-center"
              />
            </div>

            <div className="flex flex-col justify-center p-6 sm:p-8 md:col-span-7">
              <p className="text-[8px] font-extrabold uppercase tracking-[0.18em] text-[#7c3aed]">
                {activePersona.detailEyebrow}
              </p>

              <h3 className="mt-1.5 text-[18px] font-extrabold tracking-[-0.02em] text-[#0c1438]">
                {activePersona.detailTitle}
              </h3>

              <ul className="mt-3.5 space-y-2">
                {activePersona.detailPoints.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2 text-[11px] text-[#334155]"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-0.5 text-[11px] font-bold text-[#e1187d]"
                    >
                      ✓
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <Link
                  href={activePersona.primaryCta.href}
                  className="inline-flex h-9 items-center justify-center rounded-xl bg-gradient-to-r from-[#e2187d] to-[#c91485] px-4 text-[10.5px] font-bold text-white shadow-[0_6px_16px_rgba(226,24,125,0.35)] transition hover:brightness-110"
                >
                  {activePersona.primaryCta.label}
                </Link>

                <Link
                  href={activePersona.secondaryCta.href}
                  className="inline-flex h-9 items-center justify-center rounded-xl border border-[#d5dbea] bg-white px-4 text-[10.5px] font-bold text-[#0c1438] transition hover:bg-[#f8f9fc]"
                >
                  {activePersona.secondaryCta.label}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Section 02: Line user and account holder (Soft lilac #f8f3fc background) */}
      <section
        id={lineUserAndAccountHolderContent.id}
        className="w-full bg-[#f8f3fc] px-4 py-14 sm:px-8 lg:px-12"
      >
        <div className="mx-auto max-w-[1120px]">
          <div className="mx-auto max-w-[660px] text-center">
            <p className="flex items-center justify-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em]">
              <span className="italic text-[#e093b9]">
                {lineUserAndAccountHolderContent.step}
              </span>
              <span className="text-[#9d175d]">
                {lineUserAndAccountHolderContent.eyebrow}
              </span>
            </p>

            <h2 className="mt-2.5 text-3xl font-extrabold tracking-[-0.025em] text-[#0c1438] sm:text-[36px]">
              {lineUserAndAccountHolderContent.headingPrefix}
              <span className="text-[#b81d78]">
                {lineUserAndAccountHolderContent.headingAccent}
              </span>
            </h2>

            <p className="mt-1.5 text-[12px] leading-[1.55] text-[#4b5563]">
              {lineUserAndAccountHolderContent.description}
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 items-center gap-4 md:grid-cols-11">
            <article className="rounded-[24px] border border-[#e7eaf3] bg-white p-6 shadow-[0_8px_24px_rgba(15,23,42,0.035)] sm:p-7 md:col-span-5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#e1187d] text-white shadow-xs">
                <Smartphone
                  className="h-4 w-4 stroke-[2.2]"
                  aria-hidden="true"
                />
              </span>

              <h3 className="mt-4 text-[15px] font-extrabold text-[#0c1438]">
                {lineUserAndAccountHolderContent.lineUser.title}
              </h3>

              <ul className="mt-3 space-y-2">
                {lineUserAndAccountHolderContent.lineUser.points.map(
                  (point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2 text-[10.5px] text-[#4b5563]"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-0.5 text-[10.5px] font-bold text-[#e1187d]"
                      >
                        ✓
                      </span>
                      <span>{point}</span>
                    </li>
                  ),
                )}
              </ul>
            </article>

            <div className="flex flex-col items-center justify-center py-1 text-center md:col-span-1">
              <div className="flex flex-col items-center gap-0.5 leading-none">
                <span className="text-[14px] font-bold text-[#7c3aed]">→</span>
                <span className="text-[14px] font-bold text-[#e1187d]">←</span>
              </div>
              <p className="mt-1 max-w-[78px] text-[8px] font-bold leading-[1.35] text-[#7c3aed]">
                {lineUserAndAccountHolderContent.centerLabel}
              </p>
            </div>

            <article className="rounded-[24px] border border-[#e7eaf3] bg-white p-6 shadow-[0_8px_24px_rgba(15,23,42,0.035)] sm:p-7 md:col-span-5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#7c3aed] text-white shadow-xs">
                <CreditCard
                  className="h-4 w-4 stroke-[2.2]"
                  aria-hidden="true"
                />
              </span>

              <h3 className="mt-4 text-[15px] font-extrabold text-[#0c1438]">
                {lineUserAndAccountHolderContent.accountHolder.title}
              </h3>

              <ul className="mt-3 space-y-2">
                {lineUserAndAccountHolderContent.accountHolder.points.map(
                  (point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2 text-[10.5px] text-[#4b5563]"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-0.5 text-[10.5px] font-bold text-[#e1187d]"
                      >
                        ✓
                      </span>
                      <span>{point}</span>
                    </li>
                  ),
                )}
              </ul>
            </article>
          </div>
        </div>
      </section>

      {/* 3. Section 03: Find your data style (Pure white background) */}
      <section
        id={dataStyleContent.id}
        className="w-full bg-white px-4 py-14 sm:px-8 lg:px-12"
      >
        <div className="mx-auto max-w-[1120px]">
          <div className="mx-auto max-w-[680px] text-center">
            <p className="flex items-center justify-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em]">
              <span className="italic text-[#e093b9]">
                {dataStyleContent.step}
              </span>
              <span className="text-[#9d175d]">{dataStyleContent.eyebrow}</span>
            </p>

            <h2 className="mt-2.5 text-3xl font-extrabold tracking-[-0.025em] text-[#0c1438] sm:text-[36px]">
              {dataStyleContent.headingPrefix}
              <span className="text-[#b81d78]">
                {dataStyleContent.headingAccent}
              </span>
            </h2>

            <p className="mt-1.5 text-[12px] leading-[1.55] text-[#4b5563]">
              {dataStyleContent.description}
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {dataStyleContent.cards.map((card) => {
              const isHighlighted = selectedDataStyle === card.id;
              return (
                <button
                  key={card.id}
                  type="button"
                  aria-pressed={isHighlighted}
                  onClick={() =>
                    setSelectedDataStyle((prev) =>
                      prev === card.id ? null : card.id,
                    )
                  }
                  className={`flex flex-col overflow-hidden rounded-[22px] bg-white text-left transition ${
                    isHighlighted
                      ? "border-2 border-[#b81d78] shadow-[0_10px_26px_rgba(184,29,120,0.12)]"
                      : "border border-[#e7eaf3] shadow-[0_6px_20px_rgba(15,23,42,0.03)] hover:border-[#cfd6e6]"
                  }`}
                >
                  <div className="relative h-[136px] w-full overflow-hidden bg-[#1e293b]">
                    <Image
                      src={card.image}
                      alt={card.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover object-center"
                    />
                    <span
                      className={`absolute top-3 right-3 inline-flex items-center rounded-full px-2.5 py-0.5 text-[7.5px] font-extrabold uppercase tracking-[0.15em] shadow-xs ${card.badgeClass}`}
                    >
                      {card.badge}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <h3 className="text-[14px] font-extrabold text-[#0c1438]">
                        {card.title}
                      </h3>
                      <p className="mt-1 text-[10px] leading-[1.5] text-[#64748b]">
                        {card.description}
                      </p>
                    </div>

                    <div className="mt-4 grid grid-cols-5 gap-1.5">
                      {Array.from({ length: 5 }, (_, index) => {
                        const active = index < card.activeSegments;
                        return (
                          <span
                            key={index}
                            className={`h-1.5 rounded-full ${
                              active ? card.segmentActiveClass : "bg-[#e9ecf5]"
                            }`}
                          />
                        );
                      })}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Section 04: Spend smart (Soft lilac #f8f3fc background) */}
      <section
        id={spendSmartContent.id}
        className="w-full bg-[#f8f3fc] px-4 py-14 sm:px-8 lg:px-12"
      >
        <div className="mx-auto max-w-[1120px]">
          <div>
            <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em]">
              <span className="italic text-[#e093b9]">
                {spendSmartContent.step}
              </span>
              <span className="text-[#9d175d]">
                {spendSmartContent.eyebrow}
              </span>
            </p>

            <h2 className="mt-2.5 text-3xl font-extrabold tracking-[-0.025em] text-[#0c1438] sm:text-[36px]">
              {spendSmartContent.headingPrefix}
              <span className="text-[#b81d78]">
                {spendSmartContent.headingAccent}
              </span>
            </h2>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
            {spendSmartContent.tips.map((tip) => {
              const Icon = tip.icon;
              return (
                <div
                  key={tip.id}
                  className="flex items-center gap-4 rounded-2xl border border-dashed border-[#e8cf8d] bg-[#fdf8e8] px-5 py-4"
                >
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl shadow-xs ${tip.iconBoxClass}`}
                  >
                    <Icon className="h-4 w-4 stroke-[2.2]" aria-hidden="true" />
                  </span>

                  <div>
                    <h3 className="text-[12.5px] font-extrabold text-[#0c1438]">
                      {tip.title}
                    </h3>
                    <p className="mt-0.5 text-[10px] leading-[1.45] text-[#64748b]">
                      {tip.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Separate Full-Bleed Banner: We won't ask for proof here */}
      <section
        id={privacyBannerContent.id}
        className="w-full bg-[#190e33] text-white"
      >
        <div className="grid w-full grid-cols-1 lg:grid-cols-2">
          <div className="flex items-center justify-center px-6 py-12 sm:px-10 lg:justify-end lg:py-14 lg:pr-12">
            <div className="w-full max-w-[520px]">
              <p className="text-[8px] font-extrabold uppercase tracking-[0.18em] text-[#f3a8cc]">
                {privacyBannerContent.eyebrow}
              </p>

              <h2 className="mt-1.5 text-[24px] font-extrabold tracking-[-0.02em] text-white sm:text-[30px]">
                {privacyBannerContent.heading}
              </h2>

              <p className="mt-1.5 text-[11.5px] leading-[1.55] text-white/75">
                {privacyBannerContent.description}
              </p>

              <ul className="mt-4 space-y-2.5">
                {privacyBannerContent.points.map((point) => (
                  <li
                    key={point}
                    className="flex items-center gap-2.5 text-[11px] text-white/90"
                  >
                    <span
                      aria-hidden="true"
                      className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#f59e0b] text-[9px] font-black text-[#190e33]"
                    >
                      ✓
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5">
                <Link
                  href={privacyBannerContent.linkHref}
                  className="inline-flex items-center gap-1 text-[11px] font-bold text-[#f59e0b] transition hover:underline"
                >
                  <span>{privacyBannerContent.linkLabel}</span>
                  <ArrowRight className="h-3 w-3 shrink-0" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>

          <div className="relative min-h-[240px] w-full bg-[#05040a] lg:min-h-[300px]">
            <Image
              src={privacyBannerContent.image}
              alt={privacyBannerContent.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-center"
            />
          </div>
        </div>
      </section>

      {/* 6. Section 05: Student & Youth FAQs (Soft lilac #f8f3fc background) */}
      <section
        id={faqsContent.id}
        className="w-full bg-[#f8f3fc] px-4 py-14 sm:px-8 lg:px-12"
      >
        <div className="mx-auto max-w-[1120px]">
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <div className="relative h-[310px] w-full overflow-hidden rounded-[24px] bg-[#1e293b] shadow-[0_10px_28px_rgba(15,23,42,0.06)] sm:h-[350px]">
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

      {/* 7. Section 06: Keep exploring + Bottom CTA Banner (Pure white background) */}
      <section
        id={keepExploringContent.id}
        className="w-full bg-white px-4 py-14 sm:px-8 lg:px-12"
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
    </>
  );
}
