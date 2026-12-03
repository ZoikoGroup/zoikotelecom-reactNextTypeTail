"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  ChevronRight,
  Flag,
  Lock,
  Plus,
  Users,
} from "lucide-react";

/* -------------------------------------------------------------------------- */
/* Section 06: Right Route - Partner support or customer complaint?           */
/* -------------------------------------------------------------------------- */

const rightRouteContent = {
  id: "partner-support-or-customer-complaint",
  step: "06",
  eyebrow: "RIGHT ROUTE",
  headingLine1Prefix: "Partner support ",
  headingLine1Accent: "or customer",
  headingLine2Accent: "complaint?",
  partnerCard: {
    title: "Partner support",
    description:
      "For approved partners with questions about orders, provisioning, billing, accounts or services they provide.",
    checklist: [
      "Signed-in partner cases",
      "Your organisation’s cases only",
      "Partner commercial questions",
    ],
  },
  customerCard: {
    title: "End-customer complaints",
    description:
      "If you’re a customer with a complaint about your service, use our customer complaints route — it’s handled separately from partner support.",
    checklist: [
      "Customer complaints process",
      "Your own account details stay private",
      "Different from a partner case",
    ],
    cta: {
      label: "Customer contact & support",
      href: "/support/complaints",
    },
  },
} as const;

/* -------------------------------------------------------------------------- */
/* Section: Stay Secure - What never to send us                               */
/* -------------------------------------------------------------------------- */

const staySecureContent = {
  id: "what-never-to-send-us",
  badge: "STAY SECURE",
  heading: "What never to send us",
  image: "/Images/channel/3.png",
  alt: "Close-up of syntax-highlighted source code displayed on a dark monitor screen",
  checklist: [
    "Passwords or one-time codes",
    "SIM credentials such as PUK codes",
    "Payment card numbers",
    "Full customer records — use a service reference instead",
  ],
  warningNotice: "We’ll never ask for your password by email, chat or phone.",
} as const;

/* -------------------------------------------------------------------------- */
/* Section 07: Channel Support FAQs                                           */
/* -------------------------------------------------------------------------- */

const faqsContent = {
  id: "channel-support-faqs",
  step: "07",
  eyebrow: "QUESTIONS",
  headingPrefix: "Channel Support ",
  headingAccent: "FAQs",
} as const;

interface FaqItem {
  id:
    | "who-can-use-channel-support"
    | "is-partner-support-available-24-7"
    | "how-do-i-open-a-case"
    | "what-if-an-issue-is-urgent"
    | "my-customer-wants-to-complain"
    | "what-should-i-never-include";
  question: string;
  answer: string;
}

const faqItems: readonly FaqItem[] = [
  {
    id: "who-can-use-channel-support",
    question: "Who can use Channel Support?",
    answer:
      "Channel Support is for approved Zoiko partners with questions about orders, provisioning, billing, accounts, or services they provide.",
  },
  {
    id: "is-partner-support-available-24-7",
    question: "Is partner support available 24/7?",
    answer:
      "Live channel hours aren’t confirmed here yet. Channel availability comes directly from our operations team, and we don’t display hours we can’t confirm.",
  },
  {
    id: "how-do-i-open-a-case",
    question: "How do I open a case?",
    answer:
      "Choose your topic, sign in to the partner portal when online cases are available, confirm the affected service and impact, review your details without secrets, and submit to receive a case reference on receipt.",
  },
  {
    id: "what-if-an-issue-is-urgent",
    question: "What if an issue is urgent?",
    answer:
      "State the service impact and how many users are affected straight away so a person can assess severity, and highlight any telecare or 999 reliance immediately. In an emergency where someone is in danger, always call 999.",
  },
  {
    id: "my-customer-wants-to-complain",
    question: "My customer wants to complain — where do they go?",
    answer:
      "End customers with a complaint about their service should use our separate customer complaints route so their own account details remain private and handled through the customer complaints process.",
  },
  {
    id: "what-should-i-never-include",
    question: "What should I never include?",
    answer:
      "Never include passwords, one-time codes, SIM credentials such as PUK codes, payment card numbers, or full customer records—use a service reference instead.",
  },
] as const;

/* -------------------------------------------------------------------------- */
/* Section 08: Related - Partner pages                                        */
/* -------------------------------------------------------------------------- */

const relatedContent = {
  id: "related-partner-pages",
  step: "08",
  eyebrow: "RELATED",
  headingPrefix: "Partner ",
  headingAccent: "pages",
} as const;

interface RelatedCardItem {
  id: "partner-login" | "become-a-partner" | "customer-support";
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
    id: "partner-login",
    eyebrow: "PARTNERS",
    title: "Partner Login",
    description: "Secure sign-in for approved partners.",
    image: "/Images/channel/4.png",
    alt: "Hands holding a payment card while typing on a silver laptop keyboard",
    cta: {
      label: "Partner sign-in",
      href: "/partners/sign-in",
    },
  },
  {
    id: "become-a-partner",
    eyebrow: "PARTNERS",
    title: "Become a Partner",
    description: "Apply to partner with Zoiko.",
    image: "/Images/channel/5.png",
    alt: "Close-up of two business colleagues shaking hands in a bright meeting room",
    cta: {
      label: "Apply",
      href: "/partners/apply",
    },
  },
  {
    id: "customer-support",
    eyebrow: "SUPPORT",
    title: "Customer support",
    description: "Help for Zoiko customers.",
    image: "/Images/channel/6.png",
    alt: "Modern glass-walled office workspace with a laptop on a long white desk beside an indoor plant",
    cta: {
      label: "Get help",
      href: "/support",
    },
  },
] as const;

/* -------------------------------------------------------------------------- */
/* Bottom CTA Banner: Need partner help?                                      */
/* -------------------------------------------------------------------------- */

const bottomCtaContent = {
  id: "need-partner-help",
  headingPrefix: "Need partner ",
  headingAccent: "help?",
  description:
    "Find your topic, then sign in to open a case when it’s available.",
  primary: {
    label: "Find your topic",
    href: "#partner-help-topics",
  },
  secondary: {
    label: "Partner sign-in",
    href: "/partners/sign-in",
  },
} as const;

export default function ChannelSupportClosingSections() {
  const [openFaqIds, setOpenFaqIds] = useState<Record<string, boolean>>({});

  const toggleFaq = (id: FaqItem["id"]) => {
    setOpenFaqIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <div className="w-full">
      {/* 1. Section 06: Partner support or customer complaint? (White background) */}
      <section
        id={rightRouteContent.id}
        className="w-full bg-white px-4 py-14 sm:px-8 lg:px-12"
      >
        <div className="mx-auto max-w-[1120px]">
          {/* Centered section header */}
          <div className="mx-auto max-w-[660px] text-center">
            <p className="flex items-center justify-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em]">
              <span className="italic text-[#e093b9]">
                {rightRouteContent.step}
              </span>
              <span className="text-[#9d175d]">
                {rightRouteContent.eyebrow}
              </span>
            </p>

            <h2 className="mt-2.5 text-3xl font-extrabold tracking-[-0.025em] text-[#0c1438] sm:text-[36px] sm:leading-[1.14]">
              {rightRouteContent.headingLine1Prefix}
              <span className="text-[#b81d78]">
                {rightRouteContent.headingLine1Accent}
              </span>
              <br />
              <span className="text-[#b81d78]">
                {rightRouteContent.headingLine2Accent}
              </span>
            </h2>
          </div>

          {/* Two-column route comparison cards */}
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {/* Left card: Partner support */}
            <article className="flex flex-col rounded-[24px] border border-[#eceef6] bg-white p-6 shadow-[0_8px_24px_rgba(15,23,42,0.04)] sm:p-8">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#2f6df6] text-white shadow-xs">
                <Users className="h-4 w-4 stroke-[2.2]" aria-hidden="true" />
              </span>

              <h3 className="mt-4 text-[17px] font-extrabold leading-snug tracking-[-0.015em] text-[#0c1438]">
                {rightRouteContent.partnerCard.title}
              </h3>

              <p className="mt-2 text-[11.5px] leading-[1.55] text-[#4b5563]">
                {rightRouteContent.partnerCard.description}
              </p>

              <ul className="mt-4 space-y-2.5">
                {rightRouteContent.partnerCard.checklist.map((item) => (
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
            </article>

            {/* Right card: End-customer complaints */}
            <article className="flex flex-col justify-between rounded-[24px] border border-[#eceef6] bg-white p-6 shadow-[0_8px_24px_rgba(15,23,42,0.04)] sm:p-8">
              <div>
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#e1187d] text-white shadow-xs">
                  <Flag className="h-4 w-4 stroke-[2.2]" aria-hidden="true" />
                </span>

                <h3 className="mt-4 text-[17px] font-extrabold leading-snug tracking-[-0.015em] text-[#0c1438]">
                  {rightRouteContent.customerCard.title}
                </h3>

                <p className="mt-2 text-[11.5px] leading-[1.55] text-[#4b5563]">
                  {rightRouteContent.customerCard.description}
                </p>

                <ul className="mt-4 space-y-2.5">
                  {rightRouteContent.customerCard.checklist.map((item) => (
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

              <div className="mt-5">
                <Link
                  href={rightRouteContent.customerCard.cta.href}
                  className="inline-flex items-center gap-1 text-[11px] font-bold text-[#c81878] transition hover:underline"
                >
                  <span>{rightRouteContent.customerCard.cta.label}</span>
                  <ChevronRight
                    className="h-3.5 w-3.5 shrink-0 stroke-[2.2]"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 2. Section: Stay Secure - What never to send us (Soft lilac #f8f3fc background) */}
      <section
        id={staySecureContent.id}
        className="w-full bg-[#f8f3fc] px-4 py-14 sm:px-8 lg:px-12"
      >
        <div className="mx-auto max-w-[1120px]">
          <article className="grid grid-cols-1 overflow-hidden rounded-[26px] border border-[#ece4f5] bg-white shadow-[0_10px_28px_rgba(15,23,42,0.04)] lg:grid-cols-12">
            {/* Left photograph column */}
            <div className="relative min-h-[240px] w-full bg-[#111318] sm:min-h-[290px] lg:col-span-6">
              <Image
                src={staySecureContent.image}
                alt={staySecureContent.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center"
              />
            </div>

            {/* Right content column */}
            <div className="flex flex-col justify-center p-6 sm:p-8 lg:col-span-6 lg:px-10 lg:py-9">
              <div>
                <span className="inline-flex items-center rounded-full border border-[#f8d7e8] bg-[#fdf2f8] px-3 py-1 text-[8px] font-extrabold uppercase tracking-[0.15em] text-[#b81d78]">
                  {staySecureContent.badge}
                </span>

                <h2 className="mt-3 text-2xl font-extrabold tracking-[-0.025em] text-[#0c1438] sm:text-[26px] sm:leading-[1.2]">
                  {staySecureContent.heading}
                </h2>

                <ul className="mt-4 space-y-2.5">
                  {staySecureContent.checklist.map((item) => (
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

                {/* Soft pink security warning bar */}
                <div className="mt-5 flex items-center gap-2 rounded-xl border border-[#f8d7e8] bg-[#fdf2f8] px-3.5 py-2.5">
                  <Lock
                    className="h-3.5 w-3.5 shrink-0 stroke-[2.2] text-[#b81d78]"
                    aria-hidden="true"
                  />
                  <p className="text-[10.5px] font-medium leading-snug text-[#831843]">
                    {staySecureContent.warningNotice}
                  </p>
                </div>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* 3. Section 07: Channel Support FAQs (White background) */}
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

      {/* 4. Section 08: Related - Partner pages (Soft lilac #f8f3fc background) */}
      <section
        id={relatedContent.id}
        className="w-full bg-[#f8f3fc] px-4 py-14 sm:px-8 lg:px-12"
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

      {/* 5. Bottom CTA Banner: Need partner help? */}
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
