"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  Check,
  ChevronRight,
  Info,
  Lock,
  Plus,
  Search,
  Users,
  type LucideIcon,
} from "lucide-react";

/* -------------------------------------------------------------------------- */
/* Top Search Hero - What do you need help with?                              */
/* -------------------------------------------------------------------------- */

const searchHeroContent = {
  id: "help-centre-search",
  noticePrefix:
    "Site-wide search and live service status aren’t available yet.",
  noticeBody:
    " Search the guidance on this page, browse by category or contact support.",
  heading: "What do you need help with?",
  placeholder: "Try “eSIM”, “bill” or “router”",
  helperText:
    "Searches the guides on this page only. Don’t type passwords, card numbers or personal details.",
  popularPrefix: "Popular:",
  popularTags: ["eSIM", "router", "bill", "complaint", "sign in"] as const,
} as const;

/* -------------------------------------------------------------------------- */
/* Section 01: Browse By Category - Six places to start                       */
/* -------------------------------------------------------------------------- */

const categoriesContent = {
  id: "six-places-to-start",
  step: "01",
  eyebrow: "BROWSE BY CATEGORY",
  headingPrefix: "Six places ",
  headingAccent: "to start",
  description: "The same categories as our FAQs.",
} as const;

interface CategoryCardItem {
  id:
    | "mobile"
    | "broadband"
    | "business"
    | "billing-and-payments"
    | "account-management"
    | "general";
  eyebrow: string;
  eyebrowClass: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  href: string;
}

const categoryCards: readonly CategoryCardItem[] = [
  {
    id: "mobile",
    eyebrow: "MOBILE",
    eyebrowClass: "text-[#e1187d]",
    title: "Mobile",
    description: "SIMs, eSIM, calls and data.",
    image: "/Images/centre/2.png",
    alt: "Smartphone resting on a laptop keyboard in a bright workspace",
    href: "#fix-it-step-by-step",
  },
  {
    id: "broadband",
    eyebrow: "BROADBAND",
    eyebrowClass: "text-[#2563eb]",
    title: "Broadband",
    description: "Connections, routers and Wi-Fi.",
    image: "/Images/centre/3.png",
    alt: "Network switch ports with blue and white Ethernet patch cables",
    href: "#fix-it-step-by-step",
  },
  {
    id: "business",
    eyebrow: "BUSINESS",
    eyebrowClass: "text-[#7c3aed]",
    title: "Business",
    description: "Help for business customers.",
    image: "/Images/centre/4.png",
    alt: "Modern meeting room with table, chairs, glass partitions, and daylight",
    href: "/contact",
  },
  {
    id: "billing-and-payments",
    eyebrow: "BILLING & PAYMENTS",
    eyebrowClass: "text-[#e1187d]",
    title: "Billing & payments",
    description: "Bills, charges and paying safely.",
    image: "/Images/centre/5.png",
    alt: "Hands reviewing printed statements with a calculator on a desk",
    href: "#billing-and-payment-help",
  },
  {
    id: "account-management",
    eyebrow: "ACCOUNT MANAGEMENT",
    eyebrowClass: "text-[#2563eb]",
    title: "Account management",
    description: "Signing in and keeping it secure.",
    image: "/Images/centre/6.png",
    alt: "Person holding a card while using a silver laptop keyboard",
    href: "#signing-in-safely",
  },
  {
    id: "general",
    eyebrow: "GENERAL",
    eyebrowClass: "text-[#b81d78]",
    title: "General",
    description: "Everything else — and how to reach us.",
    image: "/Images/centre/7.png",
    alt: "Colleagues discussing support topics across a table with a laptop",
    href: "#help-centre-faqs",
  },
] as const;

/* -------------------------------------------------------------------------- */
/* Section 02: Guided Troubleshooting - Fix it step by step                   */
/* -------------------------------------------------------------------------- */

type TroubleshootingTrack = "Broadband" | "Mobile & eSIM";

const troubleshootingContent = {
  id: "fix-it-step-by-step",
  step: "02",
  eyebrow: "GUIDED TROUBLESHOOTING",
  headingPrefix: "Fix it ",
  headingAccent: "step by step",
  description:
    "Safe checks first. Follow only steps that match your service and device.",
  sideCard: {
    image: "/Images/centre/8.png",
    alt: "Network patch panel ports with connected Ethernet cables",
    title: "Need a person?",
    description:
      "Tell us your equipment and which lights you see. We won’t ask for your Wi-Fi password.",
    ctaLabel: "Contact support",
    ctaHref: "/contact",
  },
} as const;

interface TroubleshootStepItem {
  id: string;
  title: string;
  description: string;
  warningNote?: string;
}

const broadbandSteps: readonly TroubleshootStepItem[] = [
  {
    id: "bb-lights",
    title: "Check the lights on your equipment",
    description:
      "Look at your router (and the fibre box, if you have one) for any warning lights.",
  },
  {
    id: "bb-cables",
    title: "Check cables and power",
    description: "Make sure cables are firmly plugged in and the power is on.",
  },
  {
    id: "bb-restart",
    title: "Restart your router",
    description:
      "Switch it off, wait a short time, then switch it back on. Give it a few minutes to reconnect.",
    warningNote:
      "Don’t use a reset button or pinhole unless support asks — a full reset can wipe your settings.",
  },
  {
    id: "bb-wired",
    title: "Try a wired connection",
    description:
      "If it works on a cable but not Wi-Fi, the issue is likely your Wi-Fi, not the line.",
  },
  {
    id: "bb-still-not-working",
    title: "Still not working?",
    description:
      "Contact support with what you’ve tried and which lights you can see.",
  },
] as const;

const mobileSteps: readonly TroubleshootStepItem[] = [
  {
    id: "mob-signal-flight",
    title: "Check signal and Flight mode",
    description:
      "Make sure Flight mode is off and check whether signal bars or mobile data appear outdoors.",
  },
  {
    id: "mob-restart",
    title: "Restart your phone or device",
    description:
      "Turn the device off completely, wait a short time, and turn it back on to refresh the network connection.",
  },
  {
    id: "mob-sim-esim",
    title: "Check SIM or eSIM status",
    description:
      "Confirm your SIM is seated properly or your eSIM line is enabled and selected for mobile data.",
    warningNote:
      "Avoid deleting an active eSIM profile unless instructed — re-provisioning may require a replacement.",
  },
  {
    id: "mob-apn-data",
    title: "Check mobile data and roaming",
    description:
      "Verify mobile data is switched on and check roaming settings if you are travelling.",
  },
  {
    id: "mob-still-not-working",
    title: "Still not working?",
    description:
      "Contact support with your device model, whether you use a SIM or eSIM, and what happens on calls or data.",
  },
] as const;

/* -------------------------------------------------------------------------- */
/* Billing & Payment Help Split Card                                          */
/* -------------------------------------------------------------------------- */

const billingHelpContent = {
  id: "billing-and-payment-help",
  badge: "BILLING",
  heading: "Billing & payment help",
  description:
    "Understand your bill, ways to pay and what to do if a charge looks wrong. This page never shows your bills or asks for card details.",
  image: "/Images/centre/9.png",
  alt: "Person holding documents with printed billing forms and a calculator on a desk",
  checklist: [
    "Common bill questions",
    "Paying safely — and spotting scams",
    "Disputing a charge",
  ],
  links: [
    { label: "Billing & Payments help", href: "/support/billing" },
    { label: "Billing words explained", href: "/support/billing#glossary" },
  ],
} as const;

/* -------------------------------------------------------------------------- */
/* Section 03: Account Access & Security - Signing in, safely                 */
/* -------------------------------------------------------------------------- */

const signingInContent = {
  id: "signing-in-safely",
  step: "03",
  eyebrow: "ACCOUNT ACCESS & SECURITY",
  headingPrefix: "Signing in, ",
  headingAccent: "safely",
  ctaLabel: "Go to MyZoiko sign-in",
  ctaHref: "/sign-in",
  cards: [
    {
      id: "signing-in",
      title: "Signing in",
      description:
        "Use the official MyZoiko sign-in page — never a link from a message.",
      icon: Users,
      iconBoxClass: "bg-[#e8effd] text-[#2563eb]",
    },
    {
      id: "recovering-access",
      title: "Recovering access",
      description:
        "Use the official recovery steps. We’ll never ask for your password, codes or recovery codes.",
      icon: Lock,
      iconBoxClass: "bg-[#f1ebf9] text-[#7c3aed]",
    },
    {
      id: "fraud-or-takeover",
      title: "Fraud or takeover",
      description:
        "Think someone’s accessed your account or moved your number? Contact us straight away.",
      icon: AlertTriangle,
      iconBoxClass: "bg-[#fce7f3] text-[#e1187d]",
    },
  ] as readonly {
    id: string;
    title: string;
    description: string;
    icon: LucideIcon;
    iconBoxClass: string;
  }[],
} as const;

/* -------------------------------------------------------------------------- */
/* Section 04: Service Status - Is there a known problem?                     */
/* -------------------------------------------------------------------------- */

const serviceStatusPreviewContent = {
  id: "is-there-a-known-problem",
  badge: "COMING SOON",
  step: "04",
  eyebrow: "SERVICE STATUS",
  headingPrefix: "Is there a ",
  headingAccent: "known problem?",
  description:
    "We’ll only show service status from a real, monitored source — with the time it was last updated.",
  checklist: [
    "“No information” never means “all working”",
    "Updates show the time and the area affected",
    "Until then, report a fault through Contact Support",
  ],
  ctaLabel: "Report a fault",
  ctaHref: "/contact",
  statusCard: {
    title: "Service status",
    badge: "NOT LIVE YET",
    rows: [
      { label: "Mobile", status: "No data" },
      { label: "Broadband", status: "No data" },
      { label: "Landline & voice", status: "No data" },
      { label: "Business services", status: "No data" },
    ],
    footer: "Last updated: —",
  },
} as const;

/* -------------------------------------------------------------------------- */
/* Section 05: Complaints & Accessibility & Extra Support                       */
/* -------------------------------------------------------------------------- */

const complaintsBannerContent = {
  id: "not-happy-how-to-complain",
  step: "05",
  eyebrow: "COMPLAINTS",
  headingPrefix: "Not happy? ",
  headingAccent: "Here’s how to complain",
  description: "A clear route, separate from general enquiries.",
  bgImage: "/Images/centre/10.jpg",
  bgAlt:
    "City skyline and buildings under a deep violet and magenta dusk atmosphere",
  cards: [
    {
      id: "make-a-formal-complaint",
      title: "Make a formal complaint",
      description: "Tell us what went wrong and what you’d like us to do.",
      badgeClass: "bg-[#e1187d]",
    },
    {
      id: "get-a-reference",
      title: "Get a reference",
      description: "We’ll acknowledge it once it’s recorded.",
      badgeClass: "bg-[#7c3aed]",
    },
    {
      id: "we-look-into-it",
      title: "We look into it",
      description: "We’ll investigate and keep you updated.",
      badgeClass: "bg-[#2563eb]",
    },
    {
      id: "independent-review",
      title: "Independent review",
      description:
        "For eligible complaints made from 8 April 2026, you can usually go to ADR after six weeks — or sooner if we issue a deadlock letter.",
      badgeClass: "bg-[#9d1777]",
    },
  ],
  footerNote:
    "Our complaints code and the name of our ADR scheme will be shown here once confirmed. Your eligibility depends on your circumstances.",
} as const;

const extraSupportSplitContent = {
  id: "help-that-works-for-you",
  badge: "ACCESSIBILITY & EXTRA SUPPORT",
  heading: "Help that works for you",
  image: "/Images/centre/11.png",
  alt: "People discussing support details across a table with a laptop and notebook",
  checklist: [
    "Text-based help — no phone call needed",
    "Ask for information in another format",
    "Tell us if you need extra support — it won’t be used against you",
    "We’ll never ask for medical details you don’t want to share",
  ],
  ctaLabel: "Ask for extra support",
  ctaHref: "/contact",
} as const;

/* -------------------------------------------------------------------------- */
/* Section 06: Help Centre FAQs                                               */
/* -------------------------------------------------------------------------- */

const faqsContent = {
  id: "help-centre-faqs",
  step: "06",
  eyebrow: "QUESTIONS",
  headingPrefix: "Help Centre ",
  headingAccent: "FAQs",
} as const;

interface FaqItem {
  id:
    | "what-can-i-find-in-help-centre"
    | "can-i-search-all-support-articles"
    | "what-if-broadband-or-esim-not-working"
    | "can-i-see-bill-or-change-payment"
    | "how-do-i-complain-or-get-review"
    | "how-can-i-contact-zoiko-for-more-help";
  question: string;
  answer: string;
}

const faqItems: readonly FaqItem[] = [
  {
    id: "what-can-i-find-in-help-centre",
    question: "What can I find in the Help Centre?",
    answer:
      "You’ll find category overviews, guided troubleshooting steps for broadband and mobile/eSIM, account safety guidance, complaints information, and routes to contact support.",
  },
  {
    id: "can-i-search-all-support-articles",
    question: "Can I search all support articles?",
    answer:
      "Site-wide search isn’t available yet. The search bar on this page filters the guidance shown here, and you can also jump straight to a category or contact support.",
  },
  {
    id: "what-if-broadband-or-esim-not-working",
    question: "What if my broadband or eSIM isn’t working?",
    answer:
      "Start with the step-by-step checks in Guided Troubleshooting—checking lights, power, cables, router restart, or signal, device restart, and SIM/eSIM settings—then contact support if it still isn’t working.",
  },
  {
    id: "can-i-see-bill-or-change-payment",
    question: "Can I see my bill or change payment details here?",
    answer:
      "No. This Help Centre page never displays your bills or asks for card details—use Billing & payments help or sign in through your official account route.",
  },
  {
    id: "how-do-i-complain-or-get-review",
    question: "How do I complain or get an independent review?",
    answer:
      "Follow our formal complaints process to tell us what happened, receive a reference once recorded, and go through our investigation—then use an independent ADR scheme where eligible.",
  },
  {
    id: "how-can-i-contact-zoiko-for-more-help",
    question: "How can I contact Zoiko for more help?",
    answer:
      "Visit Contact Support to pick a topic, send a web enquiry, or see which contact channels and UK-time hours are currently confirmed.",
  },
] as const;

/* -------------------------------------------------------------------------- */
/* Section 07: Support - More help                                            */
/* -------------------------------------------------------------------------- */

const moreHelpContent = {
  id: "more-help-centre",
  step: "07",
  eyebrow: "SUPPORT",
  headingPrefix: "More ",
  headingAccent: "help",
  cards: [
    {
      id: "billing-and-payments",
      eyebrow: "SUPPORT",
      title: "Billing & Payments",
      description: "Bills, payments and staying safe.",
      image: "/Images/centre/12.png",
      alt: "Hands reviewing printed billing documents and a calculator on a desk",
      cta: {
        label: "Billing help",
        href: "/support/billing",
      },
    },
    {
      id: "contact-support",
      eyebrow: "SUPPORT",
      title: "Contact Support",
      description: "Ways to reach us.",
      image: "/Images/centre/13.png",
      alt: "Black-and-white view of colleagues reviewing laptops together at a table",
      cta: {
        label: "Contact us",
        href: "/contact",
      },
    },
    {
      id: "routers-and-hubs",
      eyebrow: "DEVICES",
      title: "Routers & Hubs",
      description: "Home network equipment explained.",
      image: "/Images/centre/14.png",
      alt: "Network switch ports with blue and white Ethernet cables",
      cta: {
        label: "Explore",
        href: "/support/routers",
      },
    },
  ],
} as const;

/* -------------------------------------------------------------------------- */
/* Bottom CTA Banner: Still need a hand?                                      */
/* -------------------------------------------------------------------------- */

const bottomCtaContent = {
  id: "still-need-a-hand",
  headingPrefix: "Still need ",
  headingAccent: "a hand?",
  description: "Our team can help when the guides don’t.",
  primary: {
    label: "Contact Support",
    href: "/contact",
  },
  secondary: {
    label: "Search again",
    href: "#help-centre-search",
  },
} as const;

export default function HelpCentreSections() {
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedTrack, setSelectedTrack] =
    useState<TroubleshootingTrack>("Broadband");
  const [completedStepIds, setCompletedStepIds] = useState<
    Record<string, boolean>
  >({});
  const [openFaqIds, setOpenFaqIds] = useState<Record<string, boolean>>({});
  const [helpfulVote, setHelpfulVote] = useState<"yes" | "no" | null>(null);

  const activeSteps =
    selectedTrack === "Broadband" ? broadbandSteps : mobileSteps;

  const trimmedQuery = searchQuery.trim().toLowerCase();

  const matchingFaqs = trimmedQuery
    ? faqItems.filter(
        (item) =>
          item.question.toLowerCase().includes(trimmedQuery) ||
          item.answer.toLowerCase().includes(trimmedQuery),
      )
    : [];

  const matchingSteps = trimmedQuery
    ? [...broadbandSteps, ...mobileSteps].filter(
        (step) =>
          step.title.toLowerCase().includes(trimmedQuery) ||
          step.description.toLowerCase().includes(trimmedQuery) ||
          (step.warningNote &&
            step.warningNote.toLowerCase().includes(trimmedQuery)),
      )
    : [];

  const toggleStepComplete = (id: string) => {
    setCompletedStepIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const toggleFaq = (id: FaqItem["id"]) => {
    setOpenFaqIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <>
      {/* Top Notice + Dark Search Hero Box (Pure white background) */}
      <section
        id={searchHeroContent.id}
        className="w-full bg-white px-4 pb-10 sm:px-8 lg:px-12"
      >
        <div className="mx-auto max-w-[1120px]">
          {/* Top info bar */}
          <div className="flex items-start gap-3 rounded-2xl border border-[#dce6fb] bg-[#f1f5fe] px-4 py-3.5 sm:items-center sm:px-5">
            <Info
              className="mt-0.5 h-4 w-4 shrink-0 stroke-[2.2] text-[#2563eb] sm:mt-0"
              aria-hidden="true"
            />
            <p className="text-[11px] leading-[1.55] text-[#1e3a8a]">
              <strong className="font-bold">
                {searchHeroContent.noticePrefix}
              </strong>
              {searchHeroContent.noticeBody}
            </p>
          </div>

          {/* Dark purple-navy search box */}
          <div className="mt-6 rounded-[26px] bg-[#070624] bg-[radial-gradient(ellipse_65%_120%_at_78%_35%,rgba(109,26,184,0.68)_0%,rgba(65,14,132,0.35)_52%,transparent_80%),radial-gradient(ellipse_55%_90%_at_15%_85%,rgba(28,16,88,0.65)_0%,transparent_75%),linear-gradient(105deg,#060522_0%,#0e0933_45%,#3c0f7a_100%)] p-6 text-white shadow-[0_16px_38px_rgba(7,6,36,0.22)] sm:p-9 lg:p-10">
            <h2 className="text-[20px] font-extrabold tracking-[-0.02em] text-white sm:text-[22px]">
              {searchHeroContent.heading}
            </h2>

            <div className="mt-4 flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-sm">
              <Search
                className="h-4 w-4 shrink-0 stroke-[2.2] text-[#7c3aed]"
                aria-hidden="true"
              />
              <input
                type="text"
                aria-label="Search Help Centre guides on this page"
                placeholder={searchHeroContent.placeholder}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-transparent text-[12px] font-medium text-[#0c1438] placeholder-[#64748b] outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="text-[10.5px] font-bold text-[#64748b] hover:text-[#0c1438]"
                >
                  Clear
                </button>
              )}
            </div>

            <p className="mt-3 text-[10.5px] leading-[1.5] text-white/70">
              {searchHeroContent.helperText}
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className="text-[10.5px] font-bold text-white/80">
                {searchHeroContent.popularPrefix}
              </span>
              {searchHeroContent.popularTags.map((tag) => {
                const isActive =
                  searchQuery.trim().toLowerCase() === tag.toLowerCase();
                return (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => setSearchQuery(tag)}
                    className={`rounded-full border px-3.5 py-1 text-[10.5px] font-semibold transition ${
                      isActive
                        ? "border-[#e1187d] bg-[#e1187d] text-white"
                        : "border-white/25 bg-white/[0.08] text-white hover:border-white/45 hover:bg-white/[0.15]"
                    }`}
                  >
                    {tag}
                  </button>
                );
              })}
            </div>

            {trimmedQuery && (
              <div className="mt-5 rounded-2xl border border-white/15 bg-[#070624]/80 p-4 backdrop-blur-md">
                <p className="text-[11px] font-bold text-white">
                  Matching guidance for “{searchQuery.trim()}” (
                  {matchingFaqs.length + matchingSteps.length})
                </p>

                {matchingFaqs.length === 0 && matchingSteps.length === 0 ? (
                  <p className="mt-1.5 text-[10.5px] text-white/75">
                    No matching items on this page. Try another keyword or
                    contact support.
                  </p>
                ) : (
                  <ul className="mt-2.5 space-y-2 text-[10.5px] text-white/85">
                    {matchingSteps.map((step) => (
                      <li key={step.id}>
                        <a
                          href="#fix-it-step-by-step"
                          className="font-bold text-[#f3a8cc] hover:underline"
                        >
                          Step: {step.title}
                        </a>{" "}
                        — {step.description}
                      </li>
                    ))}
                    {matchingFaqs.map((faq) => (
                      <li key={faq.id}>
                        <a
                          href="#help-centre-faqs"
                          onClick={() =>
                            setOpenFaqIds((prev) => ({
                              ...prev,
                              [faq.id]: true,
                            }))
                          }
                          className="font-bold text-[#f3a8cc] hover:underline"
                        >
                          FAQ: {faq.question}
                        </a>{" "}
                        — {faq.answer}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 1. Section 01: Six places to start (Soft ice-lavender #f8f9fe background) */}
      <section
        id={categoriesContent.id}
        className="w-full bg-[#f8f9fe] px-4 py-14 sm:px-8 lg:px-12"
      >
        <div className="mx-auto max-w-[1120px]">
          <div className="mx-auto max-w-[640px] text-center">
            <p className="flex items-center justify-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em]">
              <span className="italic text-[#e093b9]">
                {categoriesContent.step}
              </span>
              <span className="text-[#9d175d]">
                {categoriesContent.eyebrow}
              </span>
            </p>

            <h2 className="mt-2.5 text-3xl font-extrabold tracking-[-0.025em] text-[#0c1438] sm:text-[36px]">
              {categoriesContent.headingPrefix}
              <span className="text-[#b81d78]">
                {categoriesContent.headingAccent}
              </span>
            </h2>

            <p className="mt-1.5 text-[12px] leading-[1.55] text-[#4b5563]">
              {categoriesContent.description}
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {categoryCards.map((card) => (
              <Link
                key={card.id}
                href={card.href}
                className="group flex items-stretch overflow-hidden rounded-[22px] border border-[#eceef6] bg-white shadow-[0_8px_24px_rgba(15,23,42,0.035)] transition hover:border-[#d5dbea]"
              >
                <div className="relative w-[108px] shrink-0 overflow-hidden bg-[#1e293b] sm:w-[116px]">
                  <Image
                    src={card.image}
                    alt={card.alt}
                    fill
                    sizes="120px"
                    className="object-cover object-center transition duration-300 group-hover:scale-105"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-center p-4 sm:p-5">
                  <p
                    className={`text-[7.5px] font-extrabold uppercase tracking-[0.16em] ${card.eyebrowClass}`}
                  >
                    {card.eyebrow}
                  </p>

                  <h3 className="mt-1 text-[14px] font-extrabold leading-snug tracking-[-0.015em] text-[#0c1438]">
                    {card.title}
                  </h3>

                  <p className="mt-1 text-[10px] leading-[1.45] text-[#64748b]">
                    {card.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Section 02: Fix it step by step (Pure white background) */}
      <section
        id={troubleshootingContent.id}
        className="w-full bg-white px-4 py-14 sm:px-8 lg:px-12"
      >
        <div className="mx-auto max-w-[1120px]">
          <div>
            <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em]">
              <span className="italic text-[#e093b9]">
                {troubleshootingContent.step}
              </span>
              <span className="text-[#9d175d]">
                {troubleshootingContent.eyebrow}
              </span>
            </p>

            <h2 className="mt-2.5 text-3xl font-extrabold tracking-[-0.025em] text-[#0c1438] sm:text-[36px]">
              {troubleshootingContent.headingPrefix}
              <span className="text-[#b81d78]">
                {troubleshootingContent.headingAccent}
              </span>
            </h2>

            <p className="mt-1.5 text-[12px] leading-[1.55] text-[#4b5563]">
              {troubleshootingContent.description}
            </p>
          </div>

          {/* Track toggle pills */}
          <div className="mt-6 inline-flex rounded-full bg-[#f1f3f9] p-1">
            {(["Broadband", "Mobile & eSIM"] as const).map((track) => {
              const active = selectedTrack === track;
              return (
                <button
                  key={track}
                  type="button"
                  onClick={() => setSelectedTrack(track)}
                  className={`rounded-full px-4 py-1.5 text-[11px] font-bold transition ${
                    active
                      ? "bg-[#070624] text-white shadow-xs"
                      : "text-[#475569] hover:text-[#0c1438]"
                  }`}
                >
                  {track}
                </button>
              );
            })}
          </div>

          <div className="mt-6 grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
            {/* Left step list */}
            <div className="space-y-3.5 lg:col-span-8">
              {activeSteps.map((step) => {
                const isDone = Boolean(completedStepIds[step.id]);
                return (
                  <div
                    key={step.id}
                    className="rounded-2xl border border-[#eceef6] bg-white p-4 shadow-[0_4px_14px_rgba(15,23,42,0.025)] sm:p-5"
                  >
                    <div className="flex items-start gap-3.5">
                      <button
                        type="button"
                        aria-pressed={isDone}
                        aria-label={`Mark "${step.title}" as completed`}
                        onClick={() => toggleStepComplete(step.id)}
                        className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border transition ${
                          isDone
                            ? "border-[#2563eb] bg-[#2563eb] text-white"
                            : "border-[#2f6df6] bg-[#2f6df6] text-transparent hover:bg-[#2563eb]"
                        }`}
                      >
                        <Check className="h-3.5 w-3.5 stroke-[3]" />
                      </button>

                      <div className="min-w-0 flex-1">
                        <h3 className="text-[13px] font-extrabold leading-snug text-[#0c1438]">
                          {step.title}
                        </h3>
                        <p className="mt-1 text-[11px] leading-[1.5] text-[#4b5563]">
                          {step.description}
                        </p>

                        {step.warningNote && (
                          <div className="mt-3 flex items-start gap-2 rounded-xl border border-[#f5e1b8] bg-[#fdf7ea] px-3.5 py-2.5 text-[10px] leading-[1.45] text-[#7c4d0c]">
                            <AlertTriangle
                              className="mt-0.5 h-3.5 w-3.5 shrink-0 stroke-[2.2] text-[#b45309]"
                              aria-hidden="true"
                            />
                            <span>{step.warningNote}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Right "Need a person?" card */}
            <aside className="overflow-hidden rounded-[24px] border border-[#eceef6] bg-white shadow-[0_8px_24px_rgba(15,23,42,0.04)] lg:col-span-4">
              <div className="relative h-[160px] w-full overflow-hidden bg-[#1e293b]">
                <Image
                  src={troubleshootingContent.sideCard.image}
                  alt={troubleshootingContent.sideCard.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover object-center"
                />
              </div>

              <div className="p-6">
                <h3 className="text-[14.5px] font-extrabold tracking-[-0.015em] text-[#0c1438]">
                  {troubleshootingContent.sideCard.title}
                </h3>

                <p className="mt-1.5 text-[11px] leading-[1.55] text-[#4b5563]">
                  {troubleshootingContent.sideCard.description}
                </p>

                <div className="mt-4">
                  <Link
                    href={troubleshootingContent.sideCard.ctaHref}
                    className="inline-flex items-center gap-1 text-[11px] font-bold text-[#c81878] transition hover:underline"
                  >
                    <span>{troubleshootingContent.sideCard.ctaLabel}</span>
                    <ChevronRight
                      className="h-3.5 w-3.5 shrink-0 stroke-[2.2]"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* 3. Billing & payment help Split Card (Soft ice-lavender #f8f9fe background) */}
      <section
        id={billingHelpContent.id}
        className="w-full bg-[#f8f9fe] px-4 py-14 sm:px-8 lg:px-12"
      >
        <div className="mx-auto max-w-[1120px]">
          <article className="grid grid-cols-1 overflow-hidden rounded-[26px] border border-[#eceef6] bg-white shadow-[0_10px_28px_rgba(15,23,42,0.04)] lg:grid-cols-12">
            <div className="relative min-h-[240px] w-full bg-[#1e293b] sm:min-h-[290px] lg:col-span-6">
              <Image
                src={billingHelpContent.image}
                alt={billingHelpContent.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center"
              />
            </div>

            <div className="flex flex-col justify-center p-6 sm:p-8 lg:col-span-6 lg:px-10 lg:py-9">
              <div>
                <span className="inline-flex items-center rounded-full bg-[#eef2fd] px-3 py-1 text-[8px] font-extrabold uppercase tracking-[0.15em] text-[#2563eb]">
                  {billingHelpContent.badge}
                </span>

                <h2 className="mt-3 text-2xl font-extrabold tracking-[-0.025em] text-[#0c1438] sm:text-[26px] sm:leading-[1.2]">
                  {billingHelpContent.heading}
                </h2>

                <p className="mt-2 max-w-[440px] text-[11px] leading-[1.55] text-[#4b5563]">
                  {billingHelpContent.description}
                </p>

                <ul className="mt-4 space-y-2.5">
                  {billingHelpContent.checklist.map((item) => (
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

                <div className="mt-5 flex flex-wrap items-center gap-5">
                  {billingHelpContent.links.map((link) => (
                    <Link
                      key={link.label}
                      href={link.href}
                      className="inline-flex items-center gap-1 text-[11px] font-bold text-[#c81878] transition hover:underline"
                    >
                      <span>{link.label}</span>
                      <ChevronRight
                        className="h-3.5 w-3.5 shrink-0 stroke-[2.2]"
                        aria-hidden="true"
                      />
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* 4. Section 03: Signing in, safely (Pure white background) */}
      <section
        id={signingInContent.id}
        className="w-full bg-white px-4 py-14 sm:px-8 lg:px-12"
      >
        <div className="mx-auto max-w-[1120px]">
          <div className="text-center">
            <p className="flex items-center justify-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em]">
              <span className="italic text-[#e093b9]">
                {signingInContent.step}
              </span>
              <span className="text-[#9d175d]">{signingInContent.eyebrow}</span>
            </p>

            <h2 className="mt-2.5 text-3xl font-extrabold tracking-[-0.025em] text-[#0c1438] sm:text-[36px]">
              {signingInContent.headingPrefix}
              <span className="text-[#b81d78]">
                {signingInContent.headingAccent}
              </span>
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {signingInContent.cards.map((card) => {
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

                  <h3 className="mt-4 text-[14px] font-extrabold leading-snug tracking-[-0.015em] text-[#0c1438]">
                    {card.title}
                  </h3>

                  <p className="mt-1.5 max-w-[260px] text-[10.5px] leading-[1.55] text-[#64748b]">
                    {card.description}
                  </p>
                </article>
              );
            })}
          </div>

          <div className="mt-6 text-center">
            <Link
              href={signingInContent.ctaHref}
              className="inline-flex items-center gap-1 text-[11px] font-bold text-[#c81878] transition hover:underline"
            >
              <span>{signingInContent.ctaLabel}</span>
              <ChevronRight
                className="h-3.5 w-3.5 shrink-0 stroke-[2.2]"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. Section 04: Is there a known problem? (Soft ice-lavender #f8f9fe background) */}
      <section
        id={serviceStatusPreviewContent.id}
        className="w-full bg-[#f8f9fe] px-4 py-14 sm:px-8 lg:px-12"
      >
        <div className="mx-auto max-w-[1120px]">
          <div className="grid grid-cols-1 items-center gap-9 lg:grid-cols-12 lg:gap-10">
            {/* Left column */}
            <div className="lg:col-span-5">
              <span className="inline-flex items-center rounded-full border border-[#f2dec0] bg-[#fcf2e2] px-3 py-1 text-[8.5px] font-extrabold uppercase tracking-[0.14em] text-[#8a5314]">
                {serviceStatusPreviewContent.badge}
              </span>

              <p className="mt-3 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em]">
                <span className="italic text-[#e093b9]">
                  {serviceStatusPreviewContent.step}
                </span>
                <span className="text-[#9d175d]">
                  {serviceStatusPreviewContent.eyebrow}
                </span>
              </p>

              <h2 className="mt-2.5 text-3xl font-extrabold tracking-[-0.025em] text-[#0c1438] sm:text-[36px] sm:leading-[1.12]">
                {serviceStatusPreviewContent.headingPrefix}
                <span className="text-[#b81d78]">
                  {serviceStatusPreviewContent.headingAccent}
                </span>
              </h2>

              <p className="mt-2.5 max-w-[400px] text-[12px] leading-[1.55] text-[#4b5563]">
                {serviceStatusPreviewContent.description}
              </p>

              <ul className="mt-4 space-y-2.5">
                {serviceStatusPreviewContent.checklist.map((item) => (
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
                  href={serviceStatusPreviewContent.ctaHref}
                  className="inline-flex items-center gap-1 text-[11px] font-bold text-[#c81878] transition hover:underline"
                >
                  <span>{serviceStatusPreviewContent.ctaLabel}</span>
                  <ChevronRight
                    className="h-3.5 w-3.5 shrink-0 stroke-[2.2]"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>

            {/* Right column: Service status placeholder card */}
            <div className="lg:col-span-7">
              <div className="rounded-[24px] border border-[#dce3f3] bg-white p-6 shadow-[0_10px_28px_rgba(15,23,42,0.04)] sm:p-7">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-[14.5px] font-extrabold tracking-[-0.015em] text-[#0c1438]">
                    {serviceStatusPreviewContent.statusCard.title}
                  </h3>

                  <span className="inline-flex items-center rounded-full border border-[#f2dec0] bg-[#fcf2e2] px-2.5 py-0.5 text-[7.5px] font-extrabold uppercase tracking-[0.14em] text-[#8a5314]">
                    {serviceStatusPreviewContent.statusCard.badge}
                  </span>
                </div>

                <div className="mt-4 divide-y divide-[#eef0f7]">
                  {serviceStatusPreviewContent.statusCard.rows.map((row) => (
                    <div
                      key={row.label}
                      className="flex items-center justify-between gap-4 py-3"
                    >
                      <span className="text-[11px] font-bold text-[#0c1438]">
                        {row.label}
                      </span>

                      <span className="hidden h-1.5 flex-1 max-w-[160px] rounded-full bg-[#eef0f7] sm:block" />

                      <span className="inline-flex items-center rounded-md bg-[#f1f3f9] px-2.5 py-1 text-[9px] font-bold text-[#64748b]">
                        {row.status}
                      </span>
                    </div>
                  ))}
                </div>

                <p className="mt-3 text-[9.5px] text-[#94a3b8]">
                  {serviceStatusPreviewContent.statusCard.footer}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Section 05: Not happy? Here's how to complain (Dark skyline banner) */}
      <section
        id={complaintsBannerContent.id}
        className="relative w-full overflow-hidden bg-[#19112e] px-4 py-16 text-white sm:px-8 lg:px-12"
      >
        <div className="absolute inset-0">
          <Image
            src={complaintsBannerContent.bgImage}
            alt={complaintsBannerContent.bgAlt}
            fill
            sizes="100vw"
            className="object-cover object-center opacity-55"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1a1033]/85 via-[#2a1548]/72 to-[#591548]/80" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#130c26]/70 via-transparent to-[#120b24]/80" />
        </div>

        <div className="relative mx-auto max-w-[1120px]">
          <div className="mx-auto max-w-[660px] text-center">
            <p className="flex items-center justify-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em]">
              <span className="italic text-[#e093b9]">
                {complaintsBannerContent.step}
              </span>
              <span className="text-[#e8b4d0]">
                {complaintsBannerContent.eyebrow}
              </span>
            </p>

            <h2 className="mt-2.5 text-3xl font-extrabold tracking-[-0.025em] text-white sm:text-4xl lg:text-[40px] lg:leading-[1.14]">
              {complaintsBannerContent.headingPrefix}
              <span className="text-[#f472b6]">
                {complaintsBannerContent.headingAccent}
              </span>
            </h2>

            <p className="mt-2 text-[12px] leading-[1.55] text-white/80">
              {complaintsBannerContent.description}
            </p>
          </div>

          <div className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {complaintsBannerContent.cards.map((card) => (
              <div
                key={card.id}
                className="rounded-2xl border border-white/15 bg-white/[0.08] p-5 shadow-[0_10px_26px_rgba(10,8,24,0.28)] backdrop-blur-md"
              >
                <span
                  className={`inline-block h-6 w-7 rounded-md shadow-xs ${card.badgeClass}`}
                  aria-hidden="true"
                />

                <h3 className="mt-3.5 text-[13px] font-extrabold text-white">
                  {card.title}
                </h3>

                <p className="mt-1 text-[10px] leading-[1.5] text-white/75">
                  {card.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-5 flex items-center gap-2.5 rounded-xl border border-white/15 bg-white/[0.08] px-4 py-3 text-[10px] text-white/85 backdrop-blur-md">
            <Info
              className="h-3.5 w-3.5 shrink-0 stroke-[2.2] text-[#93c5fd]"
              aria-hidden="true"
            />
            <p>{complaintsBannerContent.footerNote}</p>
          </div>
        </div>
      </section>

      {/* 7. Split Section: Help that works for you (Pure white background) */}
      <section id={extraSupportSplitContent.id} className="w-full bg-white">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="flex flex-col justify-center px-6 py-12 sm:px-10 lg:col-span-6 lg:px-14 lg:py-16">
            <div className="max-w-[460px]">
              <span className="inline-flex items-center rounded-full bg-[#eef2fd] px-3 py-1 text-[8px] font-extrabold uppercase tracking-[0.15em] text-[#2563eb]">
                {extraSupportSplitContent.badge}
              </span>

              <h2 className="mt-3 text-2xl font-extrabold tracking-[-0.025em] text-[#0c1438] sm:text-[28px] sm:leading-[1.2]">
                {extraSupportSplitContent.heading}
              </h2>

              <ul className="mt-4 space-y-2.5">
                {extraSupportSplitContent.checklist.map((item) => (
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
                  href={extraSupportSplitContent.ctaHref}
                  className="inline-flex items-center gap-1 text-[11px] font-bold text-[#c81878] transition hover:underline"
                >
                  <span>{extraSupportSplitContent.ctaLabel}</span>
                  <ChevronRight
                    className="h-3.5 w-3.5 shrink-0 stroke-[2.2]"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>
          </div>

          <div className="relative min-h-[260px] w-full bg-[#1e293b] sm:min-h-[340px] lg:col-span-6 lg:min-h-[380px]">
            <Image
              src={extraSupportSplitContent.image}
              alt={extraSupportSplitContent.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-center"
            />
          </div>
        </div>
      </section>

      {/* 8. Section 06: Help Centre FAQs + Helpful bar (Soft ice-lavender #f8f9fe background) */}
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

          {/* Was this page helpful? bar */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3 rounded-2xl border border-[#e7e2f5] bg-[#f3eefc] px-4 py-4">
            <span className="text-[12px] font-extrabold text-[#0c1438]">
              Was this page helpful?
            </span>

            <button
              type="button"
              aria-pressed={helpfulVote === "yes"}
              onClick={() => setHelpfulVote("yes")}
              className={`rounded-full border px-4 py-1 text-[11px] font-bold transition ${
                helpfulVote === "yes"
                  ? "border-[#7c3aed] bg-[#7c3aed] text-white"
                  : "border-[#d8cdf2] bg-white text-[#7c3aed] hover:bg-[#faf7ff]"
              }`}
            >
              Yes
            </button>

            <button
              type="button"
              aria-pressed={helpfulVote === "no"}
              onClick={() => setHelpfulVote("no")}
              className={`rounded-full border px-4 py-1 text-[11px] font-bold transition ${
                helpfulVote === "no"
                  ? "border-[#7c3aed] bg-[#7c3aed] text-white"
                  : "border-[#d8cdf2] bg-white text-[#7c3aed] hover:bg-[#faf7ff]"
              }`}
            >
              No
            </button>
          </div>
        </div>
      </section>

      {/* 9. Section 07: More help (Pure white background) */}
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

      {/* 10. Bottom CTA Banner: Still need a hand? (Dark gradient banner) */}
      <section
        id={bottomCtaContent.id}
        className="relative w-full overflow-hidden bg-[#0c071c] bg-[radial-gradient(ellipse_55%_95%_at_92%_12%,rgba(131,20,88,0.62)_0%,rgba(66,13,56,0.28)_48%,transparent_78%),radial-gradient(ellipse_50%_80%_at_12%_92%,rgba(34,20,78,0.65)_0%,transparent_70%),linear-gradient(115deg,#0f0a24_0%,#140921_55%,#2b0b28_100%)] px-4 py-14 sm:px-8 lg:px-12"
      >
        <div className="mx-auto flex max-w-[1120px] flex-col items-stretch justify-between gap-8 md:flex-row md:items-center">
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
