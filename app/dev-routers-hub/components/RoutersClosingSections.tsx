"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, ChevronRight, Lock, Plus } from "lucide-react";

/* -------------------------------------------------------------------------- */
/* Section 1: Delivery, returns & old equipment                               */
/* -------------------------------------------------------------------------- */

const deliveryReturnsContent = {
  id: "delivery-returns-old-equipment",
  badge: "DELIVERY & LIFECYCLE",
  heading: "Delivery, returns & old equipment",
  image: "/Images/dev/6.png",
  alt: "Overhead view of hands sketching technical diagrams over a desk with tools and hardware",
  checklist: [
    "Dispatch or engineer visits confirmed only through a verified order",
    "Loaned equipment may need to be returned at the end of your contract",
    "Owned equipment follows your purchase terms and statutory rights",
    "Recycle old routers at an electrical recycling point",
  ],
} as const;

/* -------------------------------------------------------------------------- */
/* Section 2: Ask about equipment                                             */
/* -------------------------------------------------------------------------- */

const enquireContent = {
  id: "ask-about-equipment",
  badge: "ENQUIRE",
  heading: "Ask about equipment",
  image: "/Images/dev/7.png",
  alt: "Flat-lay of a dark laptop, stylus, drawing tablet, mouse, and camera lenses on a matte black surface",
  securityNotice: "Never share your Wi-Fi or router passwords in an enquiry.",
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
      "Your broadband line type, if you know it",
      "Home size and where you need Wi-Fi",
      "Any phone, alarm or telecare on the line",
    ],
    ctaLabel: "Personal enquiry",
    ctaHref: "/contact?topic=routers&segment=personal",
  },
  business: {
    id: "business",
    label: "Business",
    checklist: [
      "Your broadband or leased/full-fibre line setup and site locations",
      "Workspace layout, coverage areas, and wired/mesh requirements",
      "Any voice, alarm, or hardware supply and management questions",
    ],
    ctaLabel: "Business enquiry",
    ctaHref: "/contact?topic=routers&segment=business",
  },
} as const;

const segments: readonly EnquirySegment[] = ["personal", "business"] as const;

/* -------------------------------------------------------------------------- */
/* Section 07: Routers & Hubs FAQs                                            */
/* -------------------------------------------------------------------------- */

const faqsContent = {
  id: "routers-and-hubs-faqs",
  step: "07",
  eyebrow: "QUESTIONS",
  headingPrefix: "Routers & Hubs ",
  headingAccent: "FAQs",
} as const;

interface FaqItem {
  id:
    | "router-modem-hub-ont-difference"
    | "buy-router-online"
    | "own-router-full-fibre-sogea"
    | "mesh-guarantee-every-room"
    | "router-wifi7-wpa3-updates"
    | "router-fails-or-broadband-stops";
  question: string;
  answer: string;
}

const faqItems: readonly FaqItem[] = [
  {
    id: "router-modem-hub-ont-difference",
    question: "What’s the difference between a router, modem, hub and ONT?",
    answer:
      "An ONT terminates a full-fibre line inside your property (it isn’t Wi-Fi), a modem/line interface handles the line signal where required, a router manages your local network and connects devices to the internet, and a hub is a combined box—often a router with Wi-Fi and sometimes a built-in modem.",
  },
  {
    id: "buy-router-online",
    question: "Can I buy a router from Zoiko Telecom online?",
    answer:
      "Equipment supply and online ordering details are not live as a direct store checkout here—how equipment is supplied (sold, loaned, or included with a plan) and any applicable terms are confirmed when offered or enquired about.",
  },
  {
    id: "own-router-full-fibre-sogea",
    question: "Can I use my own router with full fibre or SOGEA?",
    answer:
      "Often yes, provided it is compatible with your connection type, required line/modem/ONT setup, and settings. Always confirm compatibility for your specific service and address before relying on third-party hardware.",
  },
  {
    id: "mesh-guarantee-every-room",
    question: "Will a mesh system guarantee Wi-Fi in every room?",
    answer:
      "No. Mesh nodes help spread Wi-Fi to more rooms (though they don’t increase your underlying line speed), and real-world coverage still depends on node placement, backhaul—ideally wired where possible—building materials, and obstacles.",
  },
  {
    id: "router-wifi7-wpa3-updates",
    question: "Does a router support Wi-Fi 7, WPA3 and future updates?",
    answer:
      "Support for Wi-Fi standards (such as Wi-Fi 5, 6, 6E, or 7), WPA2/WPA3 security, and how long firmware updates continue depends on the exact model and manufacturer—never assume without checking the model’s specifications.",
  },
  {
    id: "router-fails-or-broadband-stops",
    question: "What if my router fails or my broadband stops working?",
    answer:
      "Start with basic checks—confirm power and cable connections, test a wired connection where possible to tell a Wi-Fi issue from a line issue, check your equipment guide, and reach out for connection support if the issue persists.",
  },
] as const;

/* -------------------------------------------------------------------------- */
/* Section 08: Keep exploring                                                 */
/* -------------------------------------------------------------------------- */

const relatedContent = {
  id: "keep-exploring-routers",
  step: "08",
  eyebrow: "RELATED",
  headingPrefix: "Keep ",
  headingAccent: "exploring",
} as const;

interface RelatedCardItem {
  id: "broadband-plans" | "full-fibre" | "laptops";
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
    id: "broadband-plans",
    eyebrow: "BROADBAND",
    title: "Broadband Plans",
    description: "Check your address and compare verified offers.",
    image: "/Images/dev/8.png",
    alt: "Warm living room with cognac leather sofa, armchairs, woven wall hanging, and indoor plants",
    cta: {
      label: "Explore plans",
      href: "/broadband/plans",
    },
  },
  {
    id: "full-fibre",
    eyebrow: "BROADBAND",
    title: "Full Fibre",
    description: "How fibre to the premises works.",
    image: "/Images/dev/9.png",
    alt: "Front exterior of a house with a covered porch surrounded by green lawn and trees",
    cta: {
      label: "About full fibre",
      href: "/broadband/full-fibre",
    },
  },
  {
    id: "laptops",
    eyebrow: "DEVICES",
    title: "Laptops",
    description: "Specs and connectivity, decoded.",
    image: "/Images/dev/10.png",
    alt: "Open silver laptop on a light wooden desk beside geometric brass accents and a small potted plant",
    cta: {
      label: "Explore laptops",
      href: "/devices/laptops",
    },
  },
] as const;

export default function RoutersClosingSections() {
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
      {/* Section 1: Delivery, returns & old equipment (White background) */}
      <section
        id={deliveryReturnsContent.id}
        className="w-full bg-[#faf6f4] px-4 py-14 sm:px-8 lg:px-12"
      >
        <div className="mx-auto max-w-[1120px]">
          <article className="grid grid-cols-1 overflow-hidden rounded-[26px] border border-[#eceef6] bg-white shadow-[0_10px_28px_rgba(15,23,42,0.04)] lg:grid-cols-12">
            {/* Left photograph column */}
            <div className="relative min-h-[240px] w-full bg-[#e2e8f0] sm:min-h-[350px] lg:col-span-6">
              <Image
                src={deliveryReturnsContent.image}
                alt={deliveryReturnsContent.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center"
              />
            </div>

            {/* Right content column */}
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
          </article>
        </div>
      </section>

      {/* Section 2: Enquire - Ask about equipment (Warm cream #faf6f4 background) */}
      <section
        id={enquireContent.id}
        className="w-full bg-white px-4 py-14 sm:px-8 lg:px-12"
      >
        <div className="mx-auto max-w-[1120px]">
          <div className="grid grid-cols-1 overflow-hidden rounded-[28px] border border-[#eceef6] bg-white shadow-[0_12px_32px_rgba(15,23,42,0.05)] lg:grid-cols-12">
            {/* Left full-height dark workspace photograph */}
            <div className="relative min-h-[260px] w-full bg-[#111318] sm:min-h-[340px] lg:col-span-6 lg:min-h-[400px]">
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
                  aria-label="Equipment enquiry type"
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

      {/* Section 07: Routers & Hubs FAQs (White background) */}
      <section
        id={faqsContent.id}
        className="w-full bg-[#faf6f4] px-4 py-14 sm:px-8 lg:px-12"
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

      {/* Section 08: Keep exploring (Warm cream #faf6f4 background) */}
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
    </div>
  );
}
