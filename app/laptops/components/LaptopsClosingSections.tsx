"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, ChevronRight, Lock, Plus } from "lucide-react";

/* -------------------------------------------------------------------------- */
/* Section 1: Delivery, returns, warranty & recycling                         */
/* -------------------------------------------------------------------------- */

const deliveryReturnsContent = {
  id: "delivery-returns-warranty-recycling",
  badge: "AFTER YOU BUY",
  heading: "Delivery, returns, warranty & recycling",
  image: "/Images/laptops/8.png",
  alt: "Modern industrial meeting room with wooden table, pink chairs, and large black-framed windows",
  checklist: [
    "Delivery times shown only when confirmed",
    "Cancellation, return and faulty-goods rights set out before you order",
    "A manufacturer warranty is separate from your statutory rights",
    "Recycle old laptops at an electrical recycling point — wipe your data first",
  ],
} as const;

/* -------------------------------------------------------------------------- */
/* Section 2: Ask about a laptop                                              */
/* -------------------------------------------------------------------------- */

const enquireContent = {
  id: "ask-about-a-laptop",
  badge: "ENQUIRE",
  heading: "Ask about a laptop",
  image: "/Images/laptops/9.png",
  alt: "Presenter speaking in front of a screen while team members sit in a brick-walled room",
  securityNotice:
    "Never include card details, passwords or ID documents in a general enquiry.",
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
      "What you’ll use it for",
      "A rough budget band",
      "Any accessibility needs",
    ],
    ctaLabel: "Personal enquiry",
    ctaHref: "/contact?topic=laptops&segment=personal",
  },
  business: {
    id: "business",
    label: "Business",
    checklist: [
      "How many laptops you need, locations, and what each team does",
      "Operating system, standard software, and set-up expectations",
      "Any device management, encryption, or accessibility requirements",
    ],
    ctaLabel: "Business enquiry",
    ctaHref: "/contact?topic=laptops&segment=business",
  },
} as const;

const segments: readonly EnquirySegment[] = ["personal", "business"] as const;

/* -------------------------------------------------------------------------- */
/* Section 07: Laptops FAQs                                                   */
/* -------------------------------------------------------------------------- */

const faqsContent = {
  id: "laptops-faqs",
  step: "07",
  eyebrow: "QUESTIONS",
  headingPrefix: "Laptops ",
  headingAccent: "FAQs",
} as const;

interface FaqItem {
  id:
    | "buy-laptops-online-today"
    | "what-laptop-specs-to-compare"
    | "include-windows-macos-or-software"
    | "support-mobile-sim-or-esim"
    | "business-managed-or-bulk-orders"
    | "delivery-faulty-goods-or-returns";
  question: string;
  answer: string;
}

const faqItems: readonly FaqItem[] = [
  {
    id: "buy-laptops-online-today",
    question: "Can I buy laptops from Zoiko Telecom online today?",
    answer:
      "Our online laptop shop isn’t live yet, so we don’t list brands, specific models, live stock or prices on this page. You can work out your required specs above and send an enquiry to check what’s currently available.",
  },
  {
    id: "what-laptop-specs-to-compare",
    question: "What laptop specs should I compare?",
    answer:
      "Compare processor generation (not just brand), RAM capacity and upgradeability, SSD storage capacity and type, display size/resolution/brightness, built-in ports, weight, battery test source, and manufacturer warranty terms.",
  },
  {
    id: "include-windows-macos-or-software",
    question: "Do laptops include Windows, macOS or other software?",
    answer:
      "What’s included depends on the exact model and configuration—nothing is assumed. Always confirm the operating system edition, licence terms, software update lifecycle, and whether your required apps or accessibility tools are supported.",
  },
  {
    id: "support-mobile-sim-or-esim",
    question: "Does every laptop support a mobile SIM or eSIM?",
    answer:
      "No. Built-in cellular connectivity (SIM or eSIM) is only available on selected models and requires a separate mobile data plan—otherwise you can connect over Wi-Fi or your phone’s hotspot where your plan allows it.",
  },
  {
    id: "business-managed-or-bulk-orders",
    question: "Can a business ask about managed laptops or bulk orders?",
    answer:
      "Yes—switch to the Business tab in the enquiry section above and share device counts, locations, OS/software set-up needs, and any management or security requirements so we can confirm options separately.",
  },
  {
    id: "delivery-faulty-goods-or-returns",
    question: "What about delivery, faulty goods or returns?",
    answer:
      "Confirmed delivery windows, cancellation terms, return policies, and faulty-goods rights are always set out clearly before you order, and a manufacturer warranty remains separate from your statutory rights.",
  },
] as const;

/* -------------------------------------------------------------------------- */
/* Section 08: Keep exploring                                                 */
/* -------------------------------------------------------------------------- */

const relatedContent = {
  id: "keep-exploring-laptops",
  step: "08",
  eyebrow: "RELATED",
  headingPrefix: "Keep ",
  headingAccent: "exploring",
} as const;

interface RelatedCardItem {
  id: "routers-and-hubs" | "accessories" | "mobile-phones";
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
    id: "routers-and-hubs",
    eyebrow: "DEVICES",
    title: "Routers & Hubs",
    description: "Home network equipment explained.",
    image: "/Images/laptops/10.png",
    alt: "Close-up of network patch panel ports with blue Ethernet cable connected",
    cta: {
      label: "Explore routers",
      href: "/devices/routers",
    },
  },
  {
    id: "accessories",
    eyebrow: "DEVICES",
    title: "Accessories",
    description: "Chargers, cables and compatibility.",
    image: "/Images/laptops/11.png",
    alt: "Over-ear headphones, smartwatch, smartphone, and laptop arranged on a clean light desk",
    cta: {
      label: "Explore accessories",
      href: "/devices/accessories",
    },
  },
  {
    id: "mobile-phones",
    eyebrow: "DEVICES",
    title: "Mobile Phones",
    description: "Phone options and compatibility.",
    image: "/Images/laptops/12.png",
    alt: "Smartphone displaying app icons beside a silver laptop on a textured white surface",
    cta: {
      label: "Explore phones",
      href: "/devices/mobile-phones",
    },
  },
] as const;

export default function LaptopsClosingSections() {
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
      {/* Section 1: Delivery, returns, warranty & recycling (White background) */}
      <section
        id={deliveryReturnsContent.id}
        className="w-full bg-white px-4 py-14 sm:px-8 lg:px-12"
      >
        <div className="mx-auto max-w-[1120px]">
          <article className="grid grid-cols-1 overflow-hidden rounded-[26px] border border-[#eceef6] bg-white shadow-[0_10px_28px_rgba(15,23,42,0.04)] lg:grid-cols-12">
            {/* Left content column */}
            <div className="flex flex-col justify-center p-6 sm:p-8 lg:col-span-6 lg:px-10 lg:py-9">
              <div>
                <span className="inline-flex items-center rounded-full border border-[#f8d7e8] bg-[#fdf2f8] px-3 py-1 text-[8px] font-extrabold uppercase tracking-[0.15em] text-[#b81d78]">
                  {deliveryReturnsContent.badge}
                </span>

                <h2 className="mt-3 text-2xl font-extrabold tracking-[-0.025em] text-[#0c1438] sm:text-[26px] sm:leading-[1.2]">
                  {deliveryReturnsContent.heading}
                </h2>

                <ul className="mt-4 space-y-2.5">
                  {deliveryReturnsContent.checklist.map((item) => (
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
            <div className="relative min-h-[240px] w-full bg-[#1e293b] sm:min-h-[350px] lg:col-span-6">
              <Image
                src={deliveryReturnsContent.image}
                alt={deliveryReturnsContent.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center"
              />
            </div>
          </article>
        </div>
      </section>

      {/* Section 2: Enquire - Ask about a laptop (Warm cream #faf6f4 background) */}
      <section
        id={enquireContent.id}
        className="w-full bg-[#faf6f4] px-4 py-14 sm:px-8 lg:px-12"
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
                  aria-label="Laptop enquiry type"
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

      {/* Section 07: Laptops FAQs (White background) */}
      <section
        id={faqsContent.id}
        className="w-full bg-white px-4 py-14 sm:px-8 lg:px-12"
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

      {/* Section 08: Keep exploring (Warm cream #faf6f4 background) */}
      <section
        id={relatedContent.id}
        className="w-full bg-[#faf6f4] px-4 py-14 sm:px-8 lg:px-12"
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
    </div>
  );
}
