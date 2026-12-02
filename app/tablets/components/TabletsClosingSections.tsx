"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, ChevronRight, Lock, Plus } from "lucide-react";

const deliverySupportContent = {
  id: "delivery-support-and-updates",
  badge: "AFTER YOU BUY",
  heading: "Delivery, support & updates",
  image: "/Images/tablets/8.png",
  alt: "Tablet displaying lock screen with stylus resting beside it on a dark textured surface",
  checklist: [
    "Delivery and tracking shown only when confirmed",
    "Cancellation, return and warranty terms set out before you order — your statutory rights still apply",
    "How long software and security updates are provided for the exact model",
    "Recycle old tablets at an electrical recycling point — erase your data first",
  ],
} as const;

const enquireContent = {
  id: "ask-about-tablet",
  badge: "ENQUIRE",
  heading: "Ask about a tablet",
  image: "/Images/tablets/9.png",
  alt: "Overhead view of hands using a tablet and stylus on a white desk beside a keyboard and plant",
  securityNotice:
    "Don’t include ID numbers, payment details or school or employee data in an enquiry.",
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
      "How you’ll use it — and where",
      "Wi-Fi only or cellular",
      "Any accessibility needs",
    ],
    ctaLabel: "Personal enquiry",
    ctaHref: "/contact?topic=tablets&segment=personal",
  },
  business: {
    id: "business",
    label: "Business",
    checklist: [
      "How many tablets you need and how staff will use them",
      "Wi-Fi only, cellular, or a mix — plus any MDM/enrolment needs",
      "Any accessibility, accessory, or rollout requirements",
    ],
    ctaLabel: "Business enquiry",
    ctaHref: "/contact?topic=tablets&segment=business",
  },
} as const;

const segments: readonly EnquirySegment[] = ["personal", "business"] as const;

const faqsContent = {
  id: "tablets-faqs",
  step: "06",
  eyebrow: "QUESTIONS",
  headingPrefix: "Tablets ",
  headingAccent: "FAQs",
} as const;

interface FaqItem {
  id:
    | "buy-tablets-online"
    | "wifi-vs-cellular-tablet"
    | "esim-on-any-tablet"
    | "pen-keyboard-or-charger-included"
    | "business-order-or-remote-manage"
    | "how-to-ask-about-tablet-or-plan";
  question: string;
  answer: string;
}

const faqItems: readonly FaqItem[] = [
  {
    id: "buy-tablets-online",
    question: "Can I buy tablets from Zoiko online?",
    answer:
      "Our online tablet shop isn’t live yet, so we don’t display specific models, live stock levels or prices on this page. You can use the sections above to map out what you need and send an enquiry to check availability.",
  },
  {
    id: "wifi-vs-cellular-tablet",
    question: "What’s the difference between a Wi-Fi and a cellular tablet?",
    answer:
      "A Wi-Fi-only tablet connects over home, workplace, public Wi-Fi, or an eligible phone hotspot without a separate mobile data plan. A cellular tablet supports mobile data on the move (subject to model, 4G/5G support, coverage, and a compatible data plan).",
  },
  {
    id: "esim-on-any-tablet",
    question: "Can I use an eSIM on any tablet?",
    answer:
      "No. eSIM support depends on the exact tablet model and region—Wi-Fi-only tablets do not use eSIM, and not every cellular tablet supports eSIM or works with every plan.",
  },
  {
    id: "pen-keyboard-or-charger-included",
    question: "Do tablets come with a pen, keyboard or charger?",
    answer:
      "Not always. Styluses, keyboards, docks, and chargers vary by model and generation and are often sold separately. Always check what’s listed in the box and confirm exact accessory compatibility before buying.",
  },
  {
    id: "business-order-or-remote-manage",
    question: "Can a business order several tablets or manage them remotely?",
    answer:
      "You can enquire about multi-tablet sourcing for your team, and we’ll discuss whether devices are company-owned or BYOD alongside any device management or enrolment requirements—these are confirmed separately rather than assumed.",
  },
  {
    id: "how-to-ask-about-tablet-or-plan",
    question: "How do I ask about a tablet or a data plan?",
    answer:
      "Use the “Ask about a tablet” section above, select Personal or Business, bring along your usage notes and connectivity preferences, and submit an enquiry without including ID numbers, payment details, or school/employee records.",
  },
] as const;

const relatedContent = {
  id: "keep-exploring-tablets",
  step: "07",
  eyebrow: "RELATED",
  headingPrefix: "Keep ",
  headingAccent: "exploring",
} as const;

interface RelatedCardItem {
  id: "laptops" | "accessories" | "esim";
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
    id: "laptops",
    eyebrow: "DEVICES",
    title: "Laptops",
    description: "Specs and connectivity, decoded.",
    image: "/Images/tablets/10.png",
    alt: "Open laptop resting on a wooden desk beside a small plant and brass accent",
    cta: {
      label: "Explore laptops",
      href: "/devices/laptops",
    },
  },
  {
    id: "accessories",
    eyebrow: "DEVICES",
    title: "Accessories",
    description: "Chargers, cases and compatibility.",
    image: "/Images/tablets/11.png",
    alt: "Over-ear headphones, smartwatch, smartphone, and laptop arranged on a clean light desk",
    cta: {
      label: "Explore accessories",
      href: "/devices/accessories",
    },
  },
  {
    id: "esim",
    eyebrow: "MOBILE",
    title: "eSIM",
    description: "How eSIM works and what you need.",
    image: "/Images/tablets/12.png",
    alt: "Angled close-up of a smartphone screen showing home screen icons on a light grey surface",
    cta: {
      label: "About eSIM",
      href: "/esim",
    },
  },
] as const;

export default function TabletsClosingSections() {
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
      {/* Top section: Delivery, support & updates on warm cream (#faf6f4) */}
      <section
        id={deliverySupportContent.id}
        className="w-full bg-white px-4 py-14 sm:px-8 lg:px-12"
      >
        <div className="mx-auto max-w-[1120px]">
          <div className="grid grid-cols-1 items-center gap-9 lg:grid-cols-12 lg:gap-10">
            {/* Left column: badge, heading & checklist */}
            <div className="lg:col-span-5">
              <span className="inline-flex items-center rounded-full border border-[#f8d7e8] bg-[#fdf2f8] px-3 py-1 text-[8px] font-extrabold uppercase tracking-[0.15em] text-[#b81d78]">
                {deliverySupportContent.badge}
              </span>

              <h2 className="mt-3 text-2xl font-extrabold tracking-[-0.025em] text-[#0c1438] sm:text-[28px] sm:leading-[1.18]">
                {deliverySupportContent.heading}
              </h2>

              <ul className="mt-4 space-y-2.5">
                {deliverySupportContent.checklist.map((item) => (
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

            {/* Right column: rounded tablet photograph */}
            <div className="lg:col-span-7">
              <div className="relative h-[240px] w-full overflow-hidden rounded-[22px] bg-[#1e293b] shadow-[0_12px_28px_rgba(15,23,42,0.08)] sm:h-[290px] lg:h-[305px]">
                <Image
                  src={deliverySupportContent.image}
                  alt={deliverySupportContent.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover object-center"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Enquire section: Ask about a tablet on white */}
      <section
        id={enquireContent.id}
        className="w-full bg-[#faf6f4] px-4 py-14 sm:px-8 lg:px-12"
      >
        <div className="mx-auto max-w-[1120px]">
          <div className="grid grid-cols-1 overflow-hidden rounded-[28px] border border-[#eceef6] bg-white shadow-[0_12px_32px_rgba(15,23,42,0.05)] lg:grid-cols-12">
            {/* Left full-height photograph */}
            <div className="relative min-h-[260px] w-full bg-[#e2e8f0] sm:min-h-[340px] lg:col-span-6 lg:min-h-[400px]">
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
                  aria-label="Tablet enquiry type"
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

      {/* 06 Questions - Tablets FAQs on warm cream (#faf6f4) */}
      <section
        id={faqsContent.id}
        className="w-full bg-white px-4 py-14 sm:px-8 lg:px-12"
      >
        <div className="mx-auto max-w-[1120px]">
          {/* Left-aligned section header */}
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

          {/* Two-column expandable FAQ grid */}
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

      {/* 07 Related - Keep exploring on white */}
      <section
        id={relatedContent.id}
        className="w-full bg-[#faf6f4] px-4 py-14 sm:px-8 lg:px-12"
      >
        <div className="mx-auto max-w-[1120px]">
          {/* Left-aligned section header */}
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

          {/* Three-column related cards */}
          <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-3">
            {relatedCards.map((card) => (
              <article
                key={card.id}
                className="flex flex-col overflow-hidden rounded-3xl border border-[#eceef6] bg-white shadow-[0_8px_24px_rgba(15,23,42,0.045)]"
              >
                {/* Top photograph */}
                <div className="relative h-[165px] w-full overflow-hidden bg-[#1e293b]">
                  <Image
                    src={card.image}
                    alt={card.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover object-center"
                  />
                </div>

                {/* Card body */}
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
    </div>
  );
}
