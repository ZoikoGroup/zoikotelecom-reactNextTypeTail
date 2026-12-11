"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  Check,
  ChevronRight,
  Compass,
  Plus,
  Shield,
  Wifi,
  type LucideIcon,
} from "lucide-react";

/* -------------------------------------------------------------------------- */
/* Section 01: Three Topics - What do you need to know?                       */
/* -------------------------------------------------------------------------- */

const threeTopicsContent = {
  id: "what-do-you-need-to-know",
  step: "01",
  eyebrow: "THREE TOPICS",
  headingPrefix: "What do you ",
  headingAccent: "need to know?",
  description:
    "Roaming and international calls are charged differently. Start with the one that fits.",
  cards: [
    {
      id: "using-phone-abroad",
      badge: "ROAMING",
      badgeClass: "bg-white text-[#2563eb]",
      title: "Using my phone abroad",
      description: "Calls, texts and data while you’re in another country.",
      image: "/Images/footer-roaming-internationals/2.png",
      alt: "Gentle waves rolling onto a sandy beach at sunrise",
      ctaLabel: "Check a destination",
      ctaHref: "#going-somewhere-check-first",
      ctaClass: "text-[#2563eb]",
    },
    {
      id: "calling-abroad-from-uk",
      badge: "FROM THE UK",
      badgeClass: "bg-white text-[#b81d78]",
      title: "Calling abroad from the UK",
      description:
        "Calling or texting a number in another country while you’re at home.",
      image: "/Images/footer-roaming-internationals/3.png",
      alt: "Illuminated bridge over water at dusk with city lights",
      ctaLabel: "How it’s charged",
      ctaHref: "#calling-abroad-from-uk-banner",
      ctaClass: "text-[#c81878]",
    },
    {
      id: "avoiding-bill-shock",
      badge: "BILL SAFETY",
      badgeClass: "bg-white text-[#059669]",
      title: "Avoiding bill shock",
      description: "Settings, limits and special networks to watch for.",
      image: "/Images/footer-roaming-internationals/4.png",
      alt: "Customer holding a phone near a counter in a bright shop",
      ctaLabel: "Stay in control",
      ctaHref: "#stay-in-control",
      ctaClass: "text-[#059669]",
    },
  ],
} as const;

/* -------------------------------------------------------------------------- */
/* Section 02: Destination Check - Going somewhere? Check first               */
/* -------------------------------------------------------------------------- */

type ConnectionMode = "On land" | "On a ship or plane";

const destinationOptions = [
  "Choose a destination",
  "Europe & EEA",
  "USA & Canada",
  "Rest of the world",
] as const;

const planOptions = [
  "I’m not sure",
  "UK SIM-only plan",
  "Roaming add-on / bundle",
] as const;

const destinationCheckContent = {
  id: "going-somewhere-check-first",
  step: "02",
  eyebrow: "DESTINATION CHECK",
  headingPrefix: "Going somewhere? ",
  headingAccent: "Check first",
  description:
    "Choose where you’re going and how you’ll travel. We’ll show what to check — we don’t publish rates on this page yet.",
  resultEyebrow: "YOUR RESULT",
  services: ["Calls", "Texts", "Data", "Receiving calls"] as const,
  primaryCta: {
    label: "Check your plan’s terms",
    href: "/mobile/sim-only",
  },
  secondaryCta: {
    label: "Ask us about rates",
    href: "/contact",
  },
} as const;

/* -------------------------------------------------------------------------- */
/* International Calls Banner: Calling abroad from the UK isn't roaming       */
/* -------------------------------------------------------------------------- */

const internationalCallsBannerContent = {
  id: "calling-abroad-from-uk-banner",
  eyebrow: "INTERNATIONAL CALLS",
  heading: "Calling abroad from the UK isn’t roaming",
  description:
    "If you’re in the UK and call or text a number in another country, it’s an international call — charged separately from roaming. Your plan’s terms show which numbers are included.",
  image: "/Images/footer-roaming-internationals/5.png",
  alt: "Ornamental bridge lamps overlooking water at twilight",
  ctaLabel: "See plan terms",
  ctaHref: "/mobile/sim-only",
} as const;

/* -------------------------------------------------------------------------- */
/* Section 03: Bill Safety - Stay in control                                  */
/* -------------------------------------------------------------------------- */

interface BillSafetyItem {
  id: "use-wifi" | "ships-and-planes" | "near-border" | "set-limit";
  title: string;
  description: string;
  icon: LucideIcon;
  iconBoxClass: string;
}

const stayInControlContent = {
  id: "stay-in-control",
  step: "03",
  eyebrow: "BILL SAFETY",
  headingPrefix: "Stay in ",
  headingAccent: "control",
  description: "Simple steps that help avoid unexpected charges.",
  image: "/Images/footer-roaming-internationals/6.png",
  alt: "Aircraft wing above sunlit clouds during flight",
  overlayEyebrow: "SPEND LIMIT",
  overlayTitle: "Ask us about bill limits",
  items: [
    {
      id: "use-wifi",
      title: "Use Wi-Fi where you can",
      description:
        "Turn off data roaming in your phone’s settings if you don’t need it.",
      icon: Wifi,
      iconBoxClass: "bg-[#2f6df6] text-white",
    },
    {
      id: "ships-and-planes",
      title: "Watch for ships and planes",
      description:
        "Special networks on ships and planes can cost much more than normal roaming.",
      icon: AlertTriangle,
      iconBoxClass: "bg-[#e1187d] text-white",
    },
    {
      id: "near-border",
      title: "Near a border?",
      description:
        "Your phone may connect to a network over the border without you travelling. Check which network you’re on.",
      icon: Compass,
      iconBoxClass: "bg-[#f59e0b] text-white",
    },
    {
      id: "set-limit",
      title: "Set a limit",
      description:
        "You may be able to set a bill limit on your account. Ask us how it works for your plan.",
      icon: Shield,
      iconBoxClass: "bg-[#10b981] text-white",
    },
  ] as readonly BillSafetyItem[],
  ofcomLinkLabel: "Ofcom: using your mobile abroad (opens in new tab)",
  ofcomLinkHref:
    "https://www.ofcom.org.uk/phones-telecoms-and-internet/advice-for-consumers/using-your-mobile-abroad",
  billLimitsLabel: "Ofcom: bill limits",
  billLimitsHref: "/support/billing",
} as const;

/* -------------------------------------------------------------------------- */
/* Section 04: Before You Go - Travel checklist                               */
/* -------------------------------------------------------------------------- */

interface TravelCheckItem {
  id: string;
  title: string;
  description: string;
}

const travelChecklistItems: readonly TravelCheckItem[] = [
  {
    id: "check-plan",
    title: "Check your plan",
    description:
      "See whether roaming is included and what it costs where you’re going.",
  },
  {
    id: "check-settings",
    title: "Check your phone settings",
    description: "Know where to turn data roaming on and off.",
  },
  {
    id: "download-maps",
    title: "Download maps and entertainment",
    description: "Use Wi-Fi before you leave to save data.",
  },
  {
    id: "know-how-to-get-help",
    title: "Know how to get help",
    description: "Save our support page before you travel.",
  },
  {
    id: "ships-planes-borders",
    title: "Ships, planes and borders",
    description: "Remember special networks can cost more.",
  },
  {
    id: "lost-or-stolen-phone",
    title: "Lost or stolen phone",
    description: "Know how to contact us to secure your line.",
  },
] as const;

const travelChecklistContent = {
  id: "travel-checklist",
  step: "04",
  eyebrow: "BEFORE YOU GO",
  headingPrefix: "Travel ",
  headingAccent: "checklist",
  description:
    "Tick things off as you go. It’s just for you — nothing is saved.",
  readyLabel: "Ready when you are.",
} as const;

/* -------------------------------------------------------------------------- */
/* Section 05: Questions - Roaming FAQs                                       */
/* -------------------------------------------------------------------------- */

const faqsContent = {
  id: "roaming-faqs",
  step: "05",
  eyebrow: "QUESTIONS",
  headingPrefix: "Roaming ",
  headingAccent: "FAQs",
  image: "/Images/footer-roaming-internationals/7.png",
  alt: "Person in a sun hat holding a phone above their head overlooking coastline",
} as const;

interface FaqItem {
  id:
    | "use-phone-abroad"
    | "roaming-included"
    | "calling-abroad-uk"
    | "ships-and-planes-different"
    | "set-spending-limit"
    | "phone-lost-abroad";
  question: string;
  answer: string;
}

const faqItems: readonly FaqItem[] = [
  {
    id: "use-phone-abroad",
    question: "Can I use my phone abroad?",
    answer:
      "In most destinations you can use your phone abroad, subject to your plan terms, network availability, and any roaming settings or charges that apply.",
  },
  {
    id: "roaming-included",
    question: "Is roaming included?",
    answer:
      "Whether roaming is included—or charged separately—depends on your specific plan and destination. Check your plan’s terms or ask our team before you travel.",
  },
  {
    id: "calling-abroad-uk",
    question: "What about calling abroad from the UK?",
    answer:
      "Calling or texting an international number while you’re in the UK is treated as an international call rather than roaming, and is charged according to your plan’s terms.",
  },
  {
    id: "ships-and-planes-different",
    question: "Why are ships and planes different?",
    answer:
      "Maritime and inflight connections use specialist satellite or onboard networks rather than standard land-based mobile towers, which often carry higher rates.",
  },
  {
    id: "set-spending-limit",
    question: "Can I set a spending limit?",
    answer:
      "Bill limits or spend controls depend on your plan and account setup. Ask us how bill limits work for your plan before travelling.",
  },
  {
    id: "phone-lost-abroad",
    question: "My phone was lost abroad",
    answer:
      "Contact support as soon as you can so we can help secure your line and advise on next steps for your SIM, eSIM, and account.",
  },
] as const;

/* -------------------------------------------------------------------------- */
/* Section 06: More In Mobile - Keep exploring                                */
/* -------------------------------------------------------------------------- */

const keepExploringContent = {
  id: "keep-exploring-roaming",
  step: "06",
  eyebrow: "MORE IN MOBILE",
  headingPrefix: "Keep ",
  headingAccent: "exploring",
  cards: [
    {
      id: "esim",
      eyebrow: "MOBILE",
      title: "eSIM",
      description: "A digital SIM for compatible phones.",
      image: "/Images/footer-roaming-internationals/8.png",
      alt: "Smartphone screen showing apps held near a calm waterfront",
      ctaLabel: "Find out",
      ctaHref: "/mobile/sim-only",
    },
    {
      id: "mobile-plans",
      eyebrow: "MOBILE",
      title: "Mobile Plans",
      description: "SIM-only plans for your phone.",
      image: "/Images/footer-roaming-internationals/9.png",
      alt: "Close-up of a smartphone screen displaying app icons",
      ctaLabel: "Find out",
      ctaHref: "/mobile/sim-only",
    },
    {
      id: "contact-support",
      eyebrow: "SUPPORT",
      title: "Contact support",
      description: "Ask about rates before you go.",
      image: "/Images/footer-roaming-internationals/10.png",
      alt: "Black-and-white view of colleagues reviewing laptops together at a table",
      ctaLabel: "Contact us",
      ctaHref: "/contact",
    },
  ],
} as const;

/* -------------------------------------------------------------------------- */
/* Bottom Banner: Travel with confidence                                      */
/* -------------------------------------------------------------------------- */

const bottomBannerContent = {
  id: "travel-with-confidence",
  heading: "Travel with confidence",
  description:
    "Check your plan before you go, and know how to keep your bill under control.",
  primaryCta: {
    label: "Check a destination",
    href: "#going-somewhere-check-first",
  },
  secondaryCta: {
    label: "Ask us",
    href: "/contact",
  },
} as const;

export default function RoamingInternationalsSections() {
  const [selectedDestination, setSelectedDestination] = useState<string>(
    destinationOptions[0],
  );
  const [connectionMode, setConnectionMode] =
    useState<ConnectionMode>("On land");
  const [selectedPlan, setSelectedPlan] = useState<string>(planOptions[0]);

  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});
  const [openFaqIds, setOpenFaqIds] = useState<Record<string, boolean>>({});

  const hasDestination = selectedDestination !== destinationOptions[0];
  const checkedCount = Object.values(checkedItems).filter(Boolean).length;
  const totalChecklistCount = travelChecklistItems.length;
  const progressPercent = Math.round(
    (checkedCount / totalChecklistCount) * 100,
  );

  const toggleChecklistItem = (id: string) => {
    setCheckedItems((prev) => ({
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
      {/* 1. Section 01: What do you need to know? (Pure white background) */}
      <section
        id={threeTopicsContent.id}
        className="w-full bg-white px-4 py-14 sm:px-8 lg:px-12"
      >
        <div className="mx-auto max-w-[1120px]">
          <div className="mx-auto max-w-[660px] text-center">
            <p className="flex items-center justify-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em]">
              <span className="italic text-[#e093b9]">
                {threeTopicsContent.step}
              </span>
              <span className="text-[#9d175d]">
                {threeTopicsContent.eyebrow}
              </span>
            </p>

            <h2 className="mt-2.5 text-3xl font-extrabold tracking-[-0.025em] text-[#0c1438] sm:text-[36px]">
              {threeTopicsContent.headingPrefix}
              <span className="text-[#b81d78]">
                {threeTopicsContent.headingAccent}
              </span>
            </h2>

            <p className="mt-1.5 text-[12px] leading-[1.55] text-[#4b5563]">
              {threeTopicsContent.description}
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {threeTopicsContent.cards.map((card) => (
              <article
                key={card.id}
                className="flex flex-col overflow-hidden rounded-3xl border border-[#eceef6] bg-white shadow-[0_8px_24px_rgba(15,23,42,0.045)]"
              >
                <div className="relative h-[155px] w-full overflow-hidden bg-[#1e293b]">
                  <Image
                    src={card.image}
                    alt={card.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover object-center"
                  />
                  <span
                    className={`absolute top-3 left-3 inline-flex items-center rounded-full px-2.5 py-0.5 text-[7.5px] font-extrabold uppercase tracking-[0.15em] shadow-xs ${card.badgeClass}`}
                  >
                    {card.badge}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                  <div>
                    <h3 className="text-[15px] font-extrabold leading-snug tracking-[-0.015em] text-[#0c1438]">
                      {card.title}
                    </h3>

                    <p className="mt-1.5 text-[10.5px] leading-[1.55] text-[#64748b]">
                      {card.description}
                    </p>
                  </div>

                  <div className="mt-4">
                    <Link
                      href={card.ctaHref}
                      className={`inline-flex items-center gap-1 text-[10.5px] font-bold transition hover:underline ${card.ctaClass}`}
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
        </div>
      </section>

      {/* 2. Section 02: Going somewhere? Check first (Soft lilac #f8f3fc background) */}
      <section
        id={destinationCheckContent.id}
        className="w-full bg-[#f8f3fc] px-4 py-14 sm:px-8 lg:px-12"
      >
        <div className="mx-auto max-w-[1120px]">
          <div className="mx-auto max-w-[680px] text-center">
            <p className="flex items-center justify-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em]">
              <span className="italic text-[#e093b9]">
                {destinationCheckContent.step}
              </span>
              <span className="text-[#9d175d]">
                {destinationCheckContent.eyebrow}
              </span>
            </p>

            <h2 className="mt-2.5 text-3xl font-extrabold tracking-[-0.025em] text-[#0c1438] sm:text-[36px]">
              {destinationCheckContent.headingPrefix}
              <span className="text-[#b81d78]">
                {destinationCheckContent.headingAccent}
              </span>
            </h2>

            <p className="mt-1.5 text-[12px] leading-[1.55] text-[#4b5563]">
              {destinationCheckContent.description}
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 overflow-hidden rounded-[26px] border border-[#ece4f5] bg-white shadow-[0_12px_30px_rgba(15,23,42,0.05)] lg:grid-cols-12">
            {/* Left dark navy form panel */}
            <div className="bg-[#051138] p-6 text-white sm:p-8 lg:col-span-5">
              <h3 className="text-[17px] font-extrabold tracking-[-0.015em] text-white">
                Your trip
              </h3>
              <p className="mt-1 text-[10px] text-white/65">
                Nothing you choose here is sent or saved.
              </p>

              <div className="mt-5">
                <label
                  htmlFor="trip-destination"
                  className="block text-[9.5px] font-bold text-white/85"
                >
                  Destination
                </label>
                <select
                  id="trip-destination"
                  value={selectedDestination}
                  onChange={(e) => setSelectedDestination(e.target.value)}
                  className="mt-1.5 h-10 w-full rounded-xl border border-white/15 bg-white/[0.08] px-3 text-[11px] font-semibold text-white outline-none focus:border-[#f472b6]"
                >
                  {destinationOptions.map((opt) => (
                    <option key={opt} value={opt} className="text-[#0c1438]">
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div className="mt-4">
                <span className="block text-[9.5px] font-bold text-white/85">
                  How will you be connected?
                </span>
                <div className="mt-2 grid grid-cols-2 gap-2.5">
                  {(["On land", "On a ship or plane"] as const).map((mode) => {
                    const active = connectionMode === mode;
                    return (
                      <button
                        key={mode}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setConnectionMode(mode)}
                        className={`flex items-center gap-2 rounded-xl border px-3 py-2.5 text-left text-[10px] font-bold transition ${
                          active
                            ? "border-[#f59e0b] bg-white/[0.12] text-white"
                            : "border-white/15 bg-white/[0.04] text-white/75 hover:border-white/30"
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className={`flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full ${
                            active
                              ? "border border-[#f59e0b] bg-[#f59e0b]"
                              : "border border-white/50 bg-white"
                          }`}
                        >
                          {active && (
                            <span className="h-1.5 w-1.5 rounded-full bg-[#051138]" />
                          )}
                        </span>
                        <span className="leading-tight">{mode}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="trip-plan"
                  className="block text-[9.5px] font-bold text-white/85"
                >
                  Your plan
                </label>
                <select
                  id="trip-plan"
                  value={selectedPlan}
                  onChange={(e) => setSelectedPlan(e.target.value)}
                  className="mt-1.5 h-10 w-full rounded-xl border border-white/15 bg-white/[0.08] px-3 text-[11px] font-semibold text-white outline-none focus:border-[#f472b6]"
                >
                  {planOptions.map((opt) => (
                    <option key={opt} value={opt} className="text-[#0c1438]">
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Right white result panel */}
            <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
              <div>
                <p className="text-[7.5px] font-extrabold uppercase tracking-[0.18em] text-[#2563eb]">
                  {destinationCheckContent.resultEyebrow}
                </p>

                <h3 className="mt-1 text-[19px] font-extrabold tracking-[-0.02em] text-[#0c1438]">
                  {hasDestination
                    ? `${selectedDestination} (${connectionMode})`
                    : "Choose a destination"}
                </h3>

                <p className="mt-1 text-[10.5px] text-[#64748b]">
                  {hasDestination
                    ? `Selected plan: ${selectedPlan}. Rates are not published on this page yet — check your plan’s terms or ask our team.`
                    : "Pick where you’re going to see what to check."}
                </p>

                <div className="mt-5 overflow-hidden rounded-2xl border border-[#eceef6]">
                  <table className="w-full border-collapse text-left text-[10px]">
                    <thead>
                      <tr className="border-b border-[#eceef6] bg-[#f8f9fc] text-[#64748b]">
                        <th className="px-4 py-2.5 font-bold">Service</th>
                        <th className="px-4 py-2.5 font-bold">Rate</th>
                        <th className="px-4 py-2.5 font-bold">
                          Included in your plan?
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#f1f3f9]">
                      {destinationCheckContent.services.map((service) => (
                        <tr key={service}>
                          <td className="px-4 py-3 font-bold text-[#0c1438]">
                            {service}
                          </td>
                          <td className="px-4 py-3">
                            <span className="inline-flex items-center rounded-full bg-[#fef3c7] px-2.5 py-0.5 text-[8.5px] font-bold text-[#92400e]">
                              {connectionMode === "On a ship or plane"
                                ? "Special network — check"
                                : "Not shown yet"}
                            </span>
                          </td>
                          <td className="px-4 py-3 text-[#4b5563]">
                            Check your plan
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link
                  href={destinationCheckContent.primaryCta.href}
                  className="inline-flex h-10 items-center justify-center gap-1 rounded-xl bg-gradient-to-r from-[#e2187d] to-[#c91485] px-4 text-[11px] font-bold text-white shadow-[0_8px_20px_rgba(226,24,125,0.4)] transition hover:brightness-110"
                >
                  <span>{destinationCheckContent.primaryCta.label}</span>
                  <ChevronRight
                    className="h-3.5 w-3.5 shrink-0 stroke-[2.5]"
                    aria-hidden="true"
                  />
                </Link>

                <Link
                  href={destinationCheckContent.secondaryCta.href}
                  className="inline-flex h-10 items-center justify-center rounded-xl border border-[#d5dbea] bg-white px-4 text-[11px] font-bold text-[#0c1438] transition hover:bg-[#f8f9fc]"
                >
                  {destinationCheckContent.secondaryCta.label}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Full-bleed Blue Banner: Calling abroad from the UK isn't roaming */}
      <section
        id={internationalCallsBannerContent.id}
        className="relative w-full overflow-hidden bg-[#1746b8] px-4 py-14 text-white sm:px-8 lg:px-12 lg:py-16"
      >
        <Image
          src={internationalCallsBannerContent.image}
          alt={internationalCallsBannerContent.alt}
          fill
          sizes="100vw"
          className="object-cover object-right opacity-75"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0b2369]/95 via-[#1d56d6]/85 to-[#1d56d6]/25" />

        <div className="relative z-10 mx-auto max-w-[1120px]">
          <div className="max-w-[520px]">
            <p className="text-[8.5px] font-extrabold uppercase tracking-[0.18em] text-[#bfdbfe]">
              {internationalCallsBannerContent.eyebrow}
            </p>

            <h2 className="mt-2 text-2xl font-extrabold tracking-[-0.025em] text-white sm:text-[32px] sm:leading-[1.15]">
              {internationalCallsBannerContent.heading}
            </h2>

            <p className="mt-2.5 text-[11.5px] leading-[1.6] text-white/85">
              {internationalCallsBannerContent.description}
            </p>

            <div className="mt-6">
              <Link
                href={internationalCallsBannerContent.ctaHref}
                className="inline-flex h-10 items-center justify-center gap-1 rounded-full bg-white px-5 text-[11px] font-bold text-[#0c1438] shadow-sm transition hover:bg-[#f1f5f9]"
              >
                <span>{internationalCallsBannerContent.ctaLabel}</span>
                <ChevronRight
                  className="h-3.5 w-3.5 shrink-0 stroke-[2.5]"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Section 03: Stay in control (Pure white background) */}
      <section
        id={stayInControlContent.id}
        className="w-full bg-white px-4 py-14 sm:px-8 lg:px-12"
      >
        <div className="mx-auto max-w-[1120px]">
          <div className="mx-auto max-w-[660px] text-center">
            <p className="flex items-center justify-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em]">
              <span className="italic text-[#e093b9]">
                {stayInControlContent.step}
              </span>
              <span className="text-[#9d175d]">
                {stayInControlContent.eyebrow}
              </span>
            </p>

            <h2 className="mt-2.5 text-3xl font-extrabold tracking-[-0.025em] text-[#0c1438] sm:text-[36px]">
              {stayInControlContent.headingPrefix}
              <span className="text-[#b81d78]">
                {stayInControlContent.headingAccent}
              </span>
            </h2>

            <p className="mt-1.5 text-[12px] leading-[1.55] text-[#4b5563]">
              {stayInControlContent.description}
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
            {/* Left image with Spend Limit gauge overlay card */}
            <div className="relative min-h-[300px] overflow-hidden rounded-[24px] bg-[#1e293b] shadow-[0_10px_28px_rgba(15,23,42,0.06)] lg:col-span-5">
              <Image
                src={stayInControlContent.image}
                alt={stayInControlContent.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover object-center"
              />

              <div className="relative z-10 flex h-full flex-col justify-end p-5">
                <div className="max-w-[205px] rounded-2xl bg-white/95 p-4 shadow-md backdrop-blur-xs">
                  <p className="text-[7.5px] font-extrabold uppercase tracking-[0.16em] text-[#059669]">
                    {stayInControlContent.overlayEyebrow}
                  </p>
                  <p className="mt-1 text-[11.5px] font-extrabold text-[#0c1438]">
                    {stayInControlContent.overlayTitle}
                  </p>

                  {/* Semi-circular gauge */}
                  <div className="mt-3 flex justify-center">
                    <svg
                      viewBox="0 0 120 68"
                      className="h-12 w-24 overflow-visible"
                      aria-hidden="true"
                    >
                      <path
                        d="M 12 58 A 48 48 0 0 1 108 58"
                        fill="none"
                        stroke="#e2e8f0"
                        strokeWidth="10"
                        strokeLinecap="round"
                      />
                      <path
                        d="M 12 58 A 48 48 0 0 1 82 17"
                        fill="none"
                        stroke="#10b981"
                        strokeWidth="10"
                        strokeLinecap="round"
                      />
                      <line
                        x1="60"
                        y1="58"
                        x2="86"
                        y2="26"
                        stroke="#0c1438"
                        strokeWidth="3.5"
                        strokeLinecap="round"
                      />
                      <circle cx="60" cy="58" r="5" fill="#0c1438" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>

            {/* Right 4 stacked bill safety cards */}
            <div className="space-y-3.5 lg:col-span-7">
              {stayInControlContent.items.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.id}
                    className="flex items-start gap-4 rounded-2xl border border-[#eceef6] bg-white p-4 shadow-[0_4px_14px_rgba(15,23,42,0.025)]"
                  >
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl shadow-xs ${item.iconBoxClass}`}
                    >
                      <Icon
                        className="h-4 w-4 stroke-[2.2]"
                        aria-hidden="true"
                      />
                    </span>

                    <div>
                      <h3 className="text-[13px] font-extrabold text-[#0c1438]">
                        {item.title}
                      </h3>
                      <p className="mt-0.5 text-[10.5px] leading-[1.5] text-[#64748b]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-end gap-5 text-[10.5px] font-bold">
            <a
              href={stayInControlContent.ofcomLinkHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[#2563eb] hover:underline"
            >
              <span>{stayInControlContent.ofcomLinkLabel}</span>
              <ArrowRight className="h-3 w-3 shrink-0" aria-hidden="true" />
            </a>

            <Link
              href={stayInControlContent.billLimitsHref}
              className="inline-flex items-center gap-1 text-[#2563eb] hover:underline"
            >
              <span>{stayInControlContent.billLimitsLabel}</span>
              <ArrowRight className="h-3 w-3 shrink-0" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. Section 04: Travel checklist (Soft lilac #f8f3fc background) */}
      <section
        id={travelChecklistContent.id}
        className="w-full bg-[#f8f3fc] px-4 py-14 sm:px-8 lg:px-12"
      >
        <div className="mx-auto max-w-[1120px]">
          <div>
            <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em]">
              <span className="italic text-[#e093b9]">
                {travelChecklistContent.step}
              </span>
              <span className="text-[#9d175d]">
                {travelChecklistContent.eyebrow}
              </span>
            </p>

            <h2 className="mt-2.5 text-3xl font-extrabold tracking-[-0.025em] text-[#0c1438] sm:text-[36px]">
              {travelChecklistContent.headingPrefix}
              <span className="text-[#b81d78]">
                {travelChecklistContent.headingAccent}
              </span>
            </h2>

            <p className="mt-1.5 text-[12px] leading-[1.55] text-[#4b5563]">
              {travelChecklistContent.description}
            </p>
          </div>

          <div className="mt-7 grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
            {/* Left checklist card */}
            <div className="divide-y divide-[#f1f3f9] rounded-[24px] border border-[#ece4f5] bg-white px-6 py-2 shadow-[0_8px_24px_rgba(15,23,42,0.035)] lg:col-span-8">
              {travelChecklistItems.map((item) => {
                const isChecked = Boolean(checkedItems[item.id]);
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={isChecked}
                    onClick={() => toggleChecklistItem(item.id)}
                    className="flex w-full items-start gap-3.5 py-4 text-left transition"
                  >
                    <span
                      aria-hidden="true"
                      className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border transition ${
                        isChecked
                          ? "border-[#b81d78] bg-[#b81d78] text-white"
                          : "border-[#cbd5e1] bg-white text-transparent"
                      }`}
                    >
                      <Check className="h-3 w-3 stroke-[3]" />
                    </span>

                    <div>
                      <h3 className="text-[12px] font-extrabold text-[#0c1438]">
                        {item.title}
                      </h3>
                      <p className="mt-0.5 text-[10px] leading-[1.45] text-[#64748b]">
                        {item.description}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right amber suitcase counter card */}
            <div className="flex min-h-[260px] flex-col items-center justify-center rounded-[24px] bg-[#ffc458] p-8 text-center text-[#1e1300] shadow-[0_10px_24px_rgba(245,158,11,0.2)] lg:col-span-4 lg:h-full">
              {/* Suitcase SVG */}
              <svg
                viewBox="0 0 64 56"
                className="h-14 w-16 text-[#1e1300]"
                fill="none"
                aria-hidden="true"
              >
                <rect
                  x="22"
                  y="4"
                  width="20"
                  height="8"
                  rx="3"
                  stroke="currentColor"
                  strokeWidth="3.5"
                />
                <rect
                  x="10"
                  y="12"
                  width="44"
                  height="34"
                  rx="7"
                  fill="currentColor"
                />
                <line
                  x1="12"
                  y1="25"
                  x2="52"
                  y2="25"
                  stroke="#ffc458"
                  strokeWidth="2.5"
                />
                <circle cx="19" cy="49" r="3" fill="currentColor" />
                <circle cx="45" cy="49" r="3" fill="currentColor" />
              </svg>

              <p className="mt-3 text-[24px] font-black tracking-[-0.02em] text-[#1e1300]">
                {checkedCount} / {totalChecklistCount}
              </p>

              <div className="mt-3 h-1.5 w-44 overflow-hidden rounded-full bg-[#e6a432]">
                <div
                  className="h-full rounded-full bg-[#1e1300] transition-all duration-300"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>

              <p className="mt-2.5 text-[10px] font-semibold text-[#5c3d08]">
                {travelChecklistContent.readyLabel}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Section 05: Roaming FAQs (Pure white background) */}
      <section
        id={faqsContent.id}
        className="w-full bg-white px-4 py-14 sm:px-8 lg:px-12"
      >
        <div className="mx-auto max-w-[1120px]">
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <div className="relative h-[340px] w-full overflow-hidden rounded-[24px] bg-[#1e293b] shadow-[0_10px_28px_rgba(15,23,42,0.06)] sm:h-[390px]">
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

      {/* 7. Section 06: Keep exploring + Bottom CTA Banner (Soft lilac #f8f3fc background) */}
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
    </>
  );
}
