"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, ChevronRight, Lock, Plus } from "lucide-react";

/* -------------------------------------------------------------------------- */
/* Section 05: Upgrading - Upgrade costs, kept separate                       */
/* -------------------------------------------------------------------------- */

const upgradingContent = {
  id: "upgrading-costs-kept-separate",
  badge: "NOT LIVE ONLINE",
  step: "05",
  eyebrow: "UPGRADING",
  headingLine1: "Upgrade costs, ",
  headingLine1Accent: "kept",
  headingLine2Accent: "separate",
  description:
    "A new phone, any trade-in credit and your mobile plan are different things.",
  checklist: [
    "Being a customer doesn’t automatically make you eligible to upgrade",
    "Check any remaining device finance or exit fees first",
    "A new handset and an airtime plan are separate agreements",
    "A trade-in estimate isn’t the same as the final credit",
  ],
  exploreLink: {
    label: "Explore mobile phones",
    href: "/devices/mobile-phones",
  },
  breakdownCard: {
    title: "An upgrade cost review shows",
    rows: [
      {
        id: "new-device-price",
        leftLabel: "New device price",
        rightLabel: "Dated quote",
        pillLabel: "New device",
        pillHref: "/devices/mobile-phones",
        pillClass:
          "bg-gradient-to-r from-[#5b21b6] via-[#7e22ce] to-[#86198f] text-white",
      },
      {
        id: "trade-in",
        leftLabel: "Trade-in",
        rightLabel: "Only after inspection",
        pillLabel: "Confirmed credit",
        pillHref: "#ask-about-trade-in-or-upgrade",
        pillClass: "bg-gradient-to-r from-[#2563eb] to-[#3b82f6] text-white",
      },
      {
        id: "mobile-plan",
        leftLabel: "Mobile plan",
        rightLabel: "Separate agreement",
        pillLabel: "Airtime",
        pillHref: "/mobile/plans",
        pillClass:
          "bg-gradient-to-r from-[#db2777] via-[#e1187d] to-[#f472b6] text-white",
      },
    ],
    summaryBoxes: [
      {
        id: "upfront",
        title: "Upfront",
        subtitle: "Paid at order",
      },
      {
        id: "monthly",
        title: "Monthly",
        subtitle: "If on a plan",
      },
      {
        id: "total-payable",
        title: "Total payable",
        subtitle: "Shown before you agree",
      },
    ],
  },
} as const;

/* -------------------------------------------------------------------------- */
/* Section: Terms, rights & recycling                                         */
/* -------------------------------------------------------------------------- */

const rightsRecyclingContent = {
  id: "terms-rights-and-recycling",
  badge: "YOUR RIGHTS",
  heading: "Terms, rights & recycling",
  image: "/Images/trade/7.png",
  alt: "Four colour-coded recycling bins in yellow, blue, red, and green lined up against a grey wall",
  checklist: [
    "Who receives and owns the device is set out in the trade-in terms",
    "A trade-in and a new device purchase are separate agreements",
    "Inspection, cancellation and return terms set out before you agree",
    "Recycling is a separate route — use an electrical recycling point and erase your data first",
  ],
} as const;

/* -------------------------------------------------------------------------- */
/* Section: Ask about trade-in or upgrade                                     */
/* -------------------------------------------------------------------------- */

const enquireContent = {
  id: "ask-about-trade-in-or-upgrade",
  badge: "ENQUIRE",
  heading: "Ask about trade-in or upgrade",
  image: "/Images/trade/8.png",
  alt: "Two people shaking hands across a table with a laptop and tablet showing charts",
  securityNotice:
    "Don’t include your IMEI, bank or card details, or any passwords in an enquiry.",
} as const;

type EnquirySegment = "personal" | "business";

interface SegmentConfig {
  id: EnquirySegment;
  label: string;
  checklist: readonly string[];
  ctaLabel: string;
  ctaHref: string;
}

const segmentConfigs: Record<EnquirySegment, SegmentConfig> = {
  personal: {
    id: "personal",
    label: "Personal",
    checklist: [
      "The device type and model you have",
      "Whether you want to trade in, recycle or upgrade",
      "Any questions about your current agreement",
    ],
    ctaLabel: "Personal enquiry",
    ctaHref: "/contact?topic=trade-in&segment=personal",
  },
  business: {
    id: "business",
    label: "Business",
    checklist: [
      "Device counts, categories, and condition details across your team",
      "Whether you are asking about trade-in, recycling, or device upgrades",
      "Any existing device contracts, fleet terms, or handover questions",
    ],
    ctaLabel: "Business enquiry",
    ctaHref: "/contact?topic=trade-in&segment=business",
  },
} as const;

const segments: readonly EnquirySegment[] = ["personal", "business"] as const;

/* -------------------------------------------------------------------------- */
/* Section 06: Trade In & Upgrade FAQs                                        */
/* -------------------------------------------------------------------------- */

const faqsContent = {
  id: "trade-in-and-upgrade-faqs",
  step: "06",
  eyebrow: "QUESTIONS",
  headingPrefix: "Trade In & Upgrade ",
  headingAccent: "FAQs",
} as const;

interface FaqItem {
  id:
    | "currently-run-trade-in-programme"
    | "get-value-shown-in-estimate"
    | "prepare-phone-before-trading-in"
    | "inspection-value-lower-than-first-offer"
    | "trading-in-cancel-mobile-contract"
    | "recycle-device-instead";
  question: string;
  answer: string;
}

const faqItems: readonly FaqItem[] = [
  {
    id: "currently-run-trade-in-programme",
    question: "Does Zoiko Telecom currently run a trade-in programme?",
    answer:
      "A Zoiko trade-in programme, online valuations and collection aren’t confirmed yet. You can review how options and preparation work on this page and contact us to ask what’s currently available.",
  },
  {
    id: "get-value-shown-in-estimate",
    question: "Will I get the value shown in a trade-in estimate?",
    answer:
      "An initial estimate is based on what you tell us and isn’t guaranteed. Any final trade-in credit or value is confirmed only after inspection under written terms.",
  },
  {
    id: "prepare-phone-before-trading-in",
    question: "How should I prepare a phone before trading it in?",
    answer:
      "Back up your data and verify you can restore it, sign out of cloud, app store and messaging accounts, turn off Find My / Find My Device and activation locks, remove your SIM and memory card (and check eSIM steps), and follow the maker’s reset instructions to securely erase the device.",
  },
  {
    id: "inspection-value-lower-than-first-offer",
    question: "What if the inspection value is lower than the first offer?",
    answer:
      "If condition checks result in a revised offer with supporting evidence, you choose whether to accept or decline—with return terms agreed and set out beforehand.",
  },
  {
    id: "trading-in-cancel-mobile-contract",
    question: "Does trading in a phone cancel my mobile contract?",
    answer:
      "No. Trading in a device doesn’t automatically end a phone plan, airtime agreement, device finance or handset loan—always check your existing agreements and any remaining balance or fees.",
  },
  {
    id: "recycle-device-instead",
    question: "Can I recycle a device instead?",
    answer:
      "Yes. Passing on, reusing or recycling a device through an electrical recycling point is a separate route from trade-in—be sure to back up and erase your personal data first.",
  },
] as const;

/* -------------------------------------------------------------------------- */
/* Section 07: Keep exploring                                                 */
/* -------------------------------------------------------------------------- */

const relatedContent = {
  id: "keep-exploring-trade",
  step: "07",
  eyebrow: "RELATED",
  headingPrefix: "Keep ",
  headingAccent: "exploring",
} as const;

interface RelatedCardItem {
  id: "mobile-phones" | "tablets" | "accessories";
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  cta: {
    label: string;
    href: string;
  };
}

const relatedCards: readonly RelatedCardItem[] = [
  {
    id: "mobile-phones",
    eyebrow: "DEVICES",
    title: "Mobile Phones",
    description: "Phone options and compatibility.",
    image: "/Images/trade/9.png",
    alt: "Smartphone displaying app icons beside a silver laptop on a textured white surface",
    cta: {
      label: "Explore phones",
      href: "/devices/mobile-phones",
    },
  },
  {
    id: "tablets",
    eyebrow: "DEVICES",
    title: "Tablets",
    description: "Wi-Fi or cellular — what to check.",
    image: "/Images/trade/10.png",
    alt: "Tablet with stylus resting on a dark desk with a vibrant display",
    cta: {
      label: "Explore tablets",
      href: "/devices/tablets",
    },
  },
  {
    id: "accessories",
    eyebrow: "DEVICES",
    title: "Accessories",
    description: "Chargers, cases and compatibility.",
    image: "/Images/trade/11.png",
    alt: "Smartwatch, smartphone, over-ear headphones, and laptop arranged on a light surface",
    cta: {
      label: "Explore accessories",
      href: "/devices/accessories",
    },
  },
] as const;

/* -------------------------------------------------------------------------- */
/* Section 8: Bottom CTA Banner - Ready for your next device?                 */
/* -------------------------------------------------------------------------- */

const bottomCtaContent = {
  id: "ready-for-your-next-device",
  headingPrefix: "Ready for ",
  headingAccent: "your next device?",
  description:
    "Ask us about trade-in, recycling and upgrade options available now.",
  primary: {
    label: "Ask about your options",
    href: "/contact?topic=trade-in&focus=options",
  },
  secondary: {
    label: "Existing customer support",
    href: "/support/trade-in",
  },
} as const;

export default function TradeUpgradingAndClosingSections() {
  const [activeSegment, setActiveSegment] =
    useState<EnquirySegment>("personal");
  const [openFaqIds, setOpenFaqIds] = useState<Record<string, boolean>>({});

  const currentConfig = segmentConfigs[activeSegment];

  const toggleFaq = (id: FaqItem["id"]) => {
    setOpenFaqIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <div className="w-full">
      {/* 1. Section 05: Upgrade costs, kept separate (White background) */}
      <section
        id={upgradingContent.id}
        className="w-full bg-white px-4 py-14 sm:px-8 lg:px-12"
      >
        <div className="mx-auto max-w-[1120px]">
          <div className="grid grid-cols-1 items-center gap-9 lg:grid-cols-12 lg:gap-10">
            {/* Left column */}
            <div className="lg:col-span-5">
              <span className="inline-flex items-center rounded-full border border-[#f2dec0] bg-[#fcf2e2] px-3 py-1 text-[8.5px] font-extrabold uppercase tracking-[0.14em] text-[#8a5314]">
                {upgradingContent.badge}
              </span>

              <p className="mt-3 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em]">
                <span className="italic text-[#e093b9]">
                  {upgradingContent.step}
                </span>
                <span className="text-[#9d175d]">
                  {upgradingContent.eyebrow}
                </span>
              </p>

              <h2 className="mt-2.5 text-3xl font-extrabold tracking-[-0.025em] text-[#0c1438] sm:text-[36px] sm:leading-[1.12]">
                {upgradingContent.headingLine1}
                <span className="text-[#b81d78]">
                  {upgradingContent.headingLine1Accent}
                </span>
                <br />
                <span className="text-[#b81d78]">
                  {upgradingContent.headingLine2Accent}
                </span>
              </h2>

              <p className="mt-2.5 max-w-[390px] text-[12px] leading-[1.55] text-[#4b5563]">
                {upgradingContent.description}
              </p>

              <ul className="mt-4 space-y-2.5">
                {upgradingContent.checklist.map((item) => (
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

              <div className="mt-5">
                <Link
                  href={upgradingContent.exploreLink.href}
                  className="inline-flex items-center gap-1 text-[11px] font-bold text-[#c81878] transition hover:underline"
                >
                  <span>{upgradingContent.exploreLink.label}</span>
                  <ChevronRight
                    className="h-3.5 w-3.5 shrink-0 stroke-[2.2]"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>

            {/* Right column: Upgrade cost review breakdown card */}
            <div className="lg:col-span-7">
              <div className="rounded-[26px] border border-[#eceef6] bg-white p-5 shadow-[0_12px_32px_rgba(15,23,42,0.045)] sm:p-7">
                <h3 className="text-[16px] font-extrabold tracking-[-0.015em] text-[#0c1438]">
                  {upgradingContent.breakdownCard.title}
                </h3>

                <div className="mt-5 space-y-4">
                  {upgradingContent.breakdownCard.rows.map((row) => (
                    <div key={row.id}>
                      <div className="flex items-center justify-between gap-2 text-[10.5px]">
                        <span className="font-bold text-[#0c1438]">
                          {row.leftLabel}
                        </span>
                        <span className="font-semibold text-[#475569]">
                          {row.rightLabel}
                        </span>
                      </div>

                      <Link
                        href={row.pillHref}
                        className={`mt-1.5 flex h-11 w-full items-center justify-center rounded-xl px-4 text-[11.5px] font-extrabold shadow-xs transition hover:brightness-105 ${row.pillClass}`}
                      >
                        {row.pillLabel} —
                      </Link>
                    </div>
                  ))}
                </div>

                {/* Bottom 3 summary tiles */}
                <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {upgradingContent.breakdownCard.summaryBoxes.map((box) => (
                    <div
                      key={box.id}
                      className="rounded-xl border border-[#eef0f7] bg-[#f8f9fc] px-3.5 py-2.5"
                    >
                      <p className="text-[10.5px] font-extrabold text-[#0c1438]">
                        {box.title}
                      </p>
                      <p className="mt-0.5 text-[9px] text-[#64748b]">
                        {box.subtitle}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Section: Terms, rights & recycling (Soft blush #faf1f6 background) */}
      <section
        id={rightsRecyclingContent.id}
        className="w-full bg-[#faf1f6] px-4 py-14 sm:px-8 lg:px-12"
      >
        <div className="mx-auto max-w-[1120px]">
          <article className="grid grid-cols-1 overflow-hidden rounded-[26px] border border-[#efe2ea] bg-white shadow-[0_10px_28px_rgba(15,23,42,0.04)] lg:grid-cols-12">
            {/* Left content column */}
            <div className="flex flex-col justify-center p-6 sm:p-8 lg:col-span-6 lg:px-10 lg:py-9">
              <div>
                <span className="inline-flex items-center rounded-full border border-[#f8d7e8] bg-[#fdf2f8] px-3 py-1 text-[8px] font-extrabold uppercase tracking-[0.15em] text-[#b81d78]">
                  {rightsRecyclingContent.badge}
                </span>

                <h2 className="mt-3 text-2xl font-extrabold tracking-[-0.025em] text-[#0c1438] sm:text-[26px] sm:leading-[1.2]">
                  {rightsRecyclingContent.heading}
                </h2>

                <ul className="mt-4 space-y-2.5">
                  {rightsRecyclingContent.checklist.map((item) => (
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

            {/* Right photograph column */}
            <div className="relative min-h-[240px] w-full bg-[#cbd5e1] sm:min-h-[280px] lg:col-span-6">
              <Image
                src={rightsRecyclingContent.image}
                alt={rightsRecyclingContent.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center"
              />
            </div>
          </article>
        </div>
      </section>

      {/* 3. Section: Ask about trade-in or upgrade (White background) */}
      <section
        id={enquireContent.id}
        className="w-full bg-white px-4 py-14 sm:px-8 lg:px-12"
      >
        <div className="mx-auto max-w-[1120px]">
          <div className="grid grid-cols-1 overflow-hidden rounded-[28px] border border-[#eceef6] bg-white shadow-[0_12px_32px_rgba(15,23,42,0.05)] lg:grid-cols-12">
            {/* Left full-height photograph */}
            <div className="relative min-h-[260px] w-full bg-[#1e293b] sm:min-h-[340px] lg:col-span-6 lg:min-h-[400px]">
              <Image
                src={enquireContent.image}
                alt={enquireContent.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center"
              />
            </div>

            {/* Right enquiry card content */}
            <div className="flex flex-col justify-center p-6 sm:p-9 lg:col-span-6 lg:px-11 lg:py-10">
              <div>
                <span className="inline-flex items-center rounded-full bg-[#eef0f7] px-3 py-1 text-[8.5px] font-extrabold uppercase tracking-[0.15em] text-[#475569]">
                  {enquireContent.badge}
                </span>

                <h2 className="mt-3 text-3xl font-extrabold tracking-[-0.025em] text-[#0c1438] sm:text-[34px]">
                  {enquireContent.heading}
                </h2>

                {/* Personal / Business pill switcher */}
                <div
                  role="tablist"
                  aria-label="Trade-in or upgrade enquiry type"
                  className="mt-4 inline-flex items-center rounded-full bg-[#f1f3f9] p-1"
                >
                  {segments.map((segmentId) => {
                    const isActive = activeSegment === segmentId;
                    const config = segmentConfigs[segmentId];

                    return (
                      <button
                        key={segmentId}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setActiveSegment(segmentId)}
                        className={`rounded-full px-5 py-2 text-[11px] font-extrabold transition ${
                          isActive
                            ? "bg-[#090829] text-white shadow-xs"
                            : "text-[#64748b] hover:text-[#0c1438]"
                        }`}
                      >
                        {config.label}
                      </button>
                    );
                  })}
                </div>

                {/* Checklist items */}
                <ul className="mt-5 space-y-2.5">
                  {currentConfig.checklist.map((item) => (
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

                {/* Primary magenta CTA */}
                <div className="mt-6">
                  <Link
                    href={currentConfig.ctaHref}
                    className="inline-flex h-11 w-full items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#e2187d] to-[#c91485] px-5 text-[12.5px] font-semibold text-white shadow-[0_8px_24px_rgba(226,24,125,0.4)] transition hover:brightness-110"
                  >
                    <span>{currentConfig.ctaLabel}</span>
                    <ChevronRight
                      className="h-3.5 w-3.5 shrink-0 stroke-[2.5]"
                      aria-hidden="true"
                    />
                  </Link>
                </div>

                {/* Bottom soft pink security warning bar */}
                <div className="mt-3 flex items-center gap-2 rounded-xl border border-[#f8d7e8] bg-[#fdf2f8] px-3.5 py-2.5">
                  <Lock
                    className="h-3.5 w-3.5 shrink-0 stroke-[2.2] text-[#b81d78]"
                    aria-hidden="true"
                  />
                  <p className="text-[10px] font-medium leading-snug text-[#831843]">
                    {enquireContent.securityNotice}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Section 06: Trade In & Upgrade FAQs (Soft blush #faf1f6 background) */}
      <section
        id={faqsContent.id}
        className="w-full bg-[#faf1f6] px-4 py-14 sm:px-8 lg:px-12"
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
                  className="overflow-hidden rounded-2xl border border-[#efe2ea] bg-white shadow-[0_2px_10px_rgba(15,23,42,0.025)] transition hover:border-[#e2c9d8]"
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
                    <div className="border-t border-[#f4e8ef] px-5 py-3.5 text-[12px] leading-[1.6] text-[#4b5563]">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Section 07: Keep exploring (White background) */}
      <section
        id={relatedContent.id}
        className="w-full bg-white px-4 py-14 sm:px-8 lg:px-12"
      >
        <div className="mx-auto max-w-[1120px]">
          <div>
            <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em]">
              <span className="italic text-[#e093b9]">
                {relatedContent.step}
              </span>
              <span className="text-[#9d175d]">{relatedContent.eyebrow}</span>
            </p>

            <h2 className="mt-2.5 text-3xl font-extrabold tracking-[-0.025em] text-[#0c1438] sm:text-[36px]">
              {relatedContent.headingPrefix}
              <span className="text-[#b81d78]">
                {relatedContent.headingAccent}
              </span>
            </h2>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-3">
            {relatedCards.map((card) => (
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

      {/* 6. Bottom CTA Banner: Ready for your next device? */}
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
    </div>
  );
}
