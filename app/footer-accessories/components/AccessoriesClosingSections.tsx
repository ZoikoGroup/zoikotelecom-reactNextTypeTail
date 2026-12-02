"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, ChevronRight, Lock, Plus } from "lucide-react";

const enquireContent = {
  id: "ask-about-accessories",
  badge: "ENQUIRE",
  heading: "Ask about accessories",
  image: "/Images/acc/10.png",
  alt: "Presenter speaking in front of a screen while team members sit in a brick-walled room",
  securityNotice:
    "Never include card details or passwords in a general enquiry.",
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
      "The accessory type you’re looking for",
      "Your device’s exact make and model",
      "Any accessibility needs",
    ],
    ctaLabel: "Personal enquiry",
    ctaHref: "/contact?topic=accessories&segment=personal",
  },
  business: {
    id: "business",
    label: "Business",
    checklist: [
      "The accessory types and quantities your team needs",
      "Exact makes, models, and generations of your business devices",
      "Any accessibility, bulk-sourcing, or delivery requirements",
    ],
    ctaLabel: "Business enquiry",
    ctaHref: "/contact?topic=accessories&segment=business",
  },
} as const;

const segments: readonly EnquirySegment[] = ["personal", "business"] as const;

const faqsContent = {
  id: "accessories-faqs",
  step: "07",
  eyebrow: "QUESTIONS",
  headingPrefix: "Accessories ",
  headingAccent: "FAQs",
} as const;

interface FaqItem {
  id:
    | "buy-accessories-online"
    | "any-usb-c-fast-charge"
    | "find-case-or-screen-protector"
    | "power-banks-on-a-plane"
    | "accessory-recalled-or-faulty"
    | "supply-accessories-for-business";
  question: string;
  answer: string;
}

const faqItems: readonly FaqItem[] = [
  {
    id: "buy-accessories-online",
    question: "Can I buy accessories online from Zoiko Telecom?",
    answer:
      "Our online accessories shop isn’t live yet, so live products, stock levels and prices aren’t listed on this page. You can check what details to confirm and send an enquiry to ask about specific accessories.",
  },
  {
    id: "any-usb-c-fast-charge",
    question: "Will any USB-C charger or cable fast-charge my device?",
    answer:
      "No. A USB-C connector only indicates the plug shape—not charging speed or capability. Always match the USB Power Delivery profile your device accepts, the charger’s rated watts per port, and a cable rated for higher-power charging.",
  },
  {
    id: "find-case-or-screen-protector",
    question: "How do I find a case or screen protector that fits?",
    answer:
      "Check your device’s exact brand, model name, and generation—phones that look alike can still have different camera, button, and port cut-outs—and verify wireless charging or magnetic alignment before buying.",
  },
  {
    id: "power-banks-on-a-plane",
    question: "Are power banks always allowed on a plane?",
    answer:
      "Airlines set their own rules for portable batteries and typically assess limits in Watt-hours (Wh) rather than mAh alone. Convert mAh × V ÷ 1000 from the battery label and check your airline’s rules before flying.",
  },
  {
    id: "accessory-recalled-or-faulty",
    question: "What if an accessory is recalled or arrives faulty?",
    answer:
      "If an item is subject to a safety recall, follow the official recall guidance rather than a standard return. Your statutory rights still apply if an accessory arrives faulty or isn’t as described.",
  },
  {
    id: "supply-accessories-for-business",
    question: "Can Zoiko supply accessories for a business?",
    answer:
      "Yes—switch to the Business tab in the enquiry section above and share the accessory types, quantities, exact device models, and any accessibility or delivery requirements so we can confirm availability.",
  },
] as const;

const relatedContent = {
  id: "keep-exploring-accessories",
  step: "08",
  eyebrow: "RELATED",
  headingPrefix: "Keep ",
  headingAccent: "exploring",
} as const;

interface RelatedCardItem {
  id: "mobile-phones" | "sim-only-plans" | "esim";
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
    description: "Phone options, costs and compatibility.",
    image: "/Images/acc/11.png",
    alt: "Smartphone displaying app icons beside a silver laptop on a textured white surface",
    cta: {
      label: "Explore phones",
      href: "/devices/mobile-phones",
    },
  },
  {
    id: "sim-only-plans",
    eyebrow: "MOBILE",
    title: "SIM-only plans",
    description: "Mobile service without a new handset.",
    image: "/Images/acc/12.png",
    alt: "Smartphone held outdoors with home screen icons visible over a blurred waterfront background",
    cta: {
      label: "See plans",
      href: "/plans",
    },
  },
  {
    id: "esim",
    eyebrow: "MOBILE",
    title: "eSIM",
    description: "How eSIM works and what you need.",
    image: "/Images/acc/13.png",
    alt: "Angled close-up of a smartphone screen displaying app icons on a light grey surface",
    cta: {
      label: "About eSIM",
      href: "/esim",
    },
  },
] as const;

export default function AccessoriesClosingSections() {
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
      {/* Section Tab 1: Enquire - Ask about accessories (White background) */}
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
                  aria-label="Enquiry type"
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

      {/* Section Tab 2: 07 Questions - Accessories FAQs (Warm cream #faf6f4 background) */}
      <section
        id={faqsContent.id}
        className="w-full bg-[#faf6f4] px-4 py-14 sm:px-8 lg:px-12"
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
                      className={`h-4 w-4 shrink-0 stroke-[2.2] text-[#e11d74] transition-transform duration-200 ${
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

      {/* Section Tab 3: 08 Related - Keep exploring (White background) */}
      <section
        id={relatedContent.id}
        className="w-full bg-white px-4 py-14 sm:px-8 lg:px-12"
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
