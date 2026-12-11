"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Calendar,
  ChevronRight,
  FileText,
  Lock,
  MessageSquare,
  Plus,
  Search,
  Wifi,
  ArrowRight,
  type LucideIcon,
} from "lucide-react";

const twoWaysContent = {
  id: "new-phone-or-keep-yours",
  step: "01",
  eyebrow: "TWO WAYS TO DO IT",
  headingPrefix: "New phone, or ",
  headingAccent: "keep yours?",
  description:
    "We don’t list phone-and-plan bundles on this page yet. Here are the routes that are available now.",
  cards: [
    {
      id: "sim-only-plan",
      badge: "KEEP YOUR PHONE",
      badgeClass: "bg-[#2f6df6] text-white",
      title: "SIM-only plan",
      description:
        "Already happy with your phone? A SIM-only plan is often the simplest way to pay less.",
      image: "/Images/footer-phone-sim-plans/2.png",
      alt: "Smartphone displaying app icons in a bright workspace",
      points: [
        "No new phone to pay off",
        "Use your phone if it’s unlocked",
        "Current plans and prices on the plans page",
      ],
      ctaLabel: "See SIM-only plans",
      ctaHref: "/mobile/sim-only",
    },
    {
      id: "phone-plus-sim",
      badge: "NEW PHONE",
      badgeClass: "bg-[#e1187d] text-white",
      title: "Phone + SIM",
      description:
        "See the phones we show on our devices pages, then pair one with a plan. Or ask us to talk you through the options.",
      image: "/Images/footer-phone-sim-plans/3.png",
      alt: "Lock screen of a smartphone resting on a wooden surface",
      points: [
        "Look at phones on our devices pages",
        "Compare the total cost over the full term",
        "Ask us before you commit",
      ],
      ctaLabel: "Browse mobile phones",
      ctaHref: "/mobile/phones",
    },
  ],
} as const;

const totalCostContent = {
  id: "what-will-it-cost-in-total",
  step: "02",
  eyebrow: "TOTAL COST",
  headingPrefix: "What will it cost ",
  headingAccent: "in total?",
  description:
    "Enter figures from any offer to see the full cost over the term. Nothing is sent or saved.",
  disclaimer:
    "An estimate from your figures only. It doesn’t include scheduled price rises, extra charges or usage outside your allowance.",
} as const;

const sixThingsContent = {
  id: "six-things-to-check",
  step: "03",
  eyebrow: "BEFORE YOU BUY",
  headingPrefix: "Six things to ",
  headingAccent: "check",
  description: "Based on Ofcom’s advice for taking out a new phone contract.",
  footerLinkLabel: "Read Ofcom’s checklist (opens in new tab)",
  footerLinkHref:
    "https://www.ofcom.org.uk/phones-telecoms-and-internet/advice-for-consumers",
} as const;

interface ChecklistCardItem {
  id:
    | "unlocked"
    | "5g-and-esim"
    | "contract-summary"
    | "compare-like-for-like"
    | "price-rises"
    | "keep-your-number";
  title: string;
  description: string;
  image: string;
  alt: string;
  icon: LucideIcon;
  iconBadgeClass: string;
}

const sixThingsCards: readonly ChecklistCardItem[] = [
  {
    id: "unlocked",
    title: "Unlocked?",
    description:
      "A phone bought outright is usually unlocked. Check before you choose a plan.",
    image: "/Images/footer-phone-sim-plans/4.png",
    alt: "Smartphone lock screen next to wireless earbuds on a desk",
    icon: Lock,
    iconBadgeClass: "bg-[#e1187d] text-white",
  },
  {
    id: "5g-and-esim",
    title: "5G and eSIM",
    description: "If you want 5G or eSIM, make sure the phone supports them.",
    image: "/Images/footer-phone-sim-plans/5.png",
    alt: "Smartphone home screen held outdoors near water",
    icon: Wifi,
    iconBadgeClass: "bg-[#7c3aed] text-white",
  },
  {
    id: "contract-summary",
    title: "Contract summary",
    description: "Read the summary of key terms before you sign up.",
    image: "/Images/footer-phone-sim-plans/6.png",
    alt: "Person holding a pen over printed contract pages at a table",
    icon: FileText,
    iconBadgeClass: "bg-[#2563eb] text-white",
  },
  {
    id: "compare-like-for-like",
    title: "Compare like for like",
    description:
      "Same phone, storage, data and term — and the total over the whole term.",
    image: "/Images/footer-phone-sim-plans/7.png",
    alt: "Laptop and monitor on a workspace desk with indoor plants",
    icon: Search,
    iconBadgeClass: "bg-[#0d9488] text-white",
  },
  {
    id: "price-rises",
    title: "Price rises",
    description: "Check how scheduled price changes are shown in any offer.",
    image: "/Images/footer-phone-sim-plans/8.png",
    alt: "Portrait of a smiling person wearing a crimson top",
    icon: Calendar,
    iconBadgeClass: "bg-[#f59e0b] text-white",
  },
  {
    id: "keep-your-number",
    title: "Keep your number",
    description:
      "Text PAC to 65075 for a free code from your current provider.",
    image: "/Images/footer-phone-sim-plans/9.png",
    alt: "People talking across a bright studio table with a laptop",
    icon: MessageSquare,
    iconBadgeClass: "bg-[#9d1777] text-white",
  },
] as const;

const talkItThroughContent = {
  id: "talk-it-through-with-us",
  eyebrow: "NOT SURE?",
  heading: "Talk it through with us",
  description:
    "Tell us what you need from a phone and a plan, and we’ll explain the options. We’ll never ask for card details, passwords or one-time codes to give advice.",
  image: "/Images/footer-phone-sim-plans/10.png",
  alt: "Black-and-white view of colleagues reviewing laptops together at a table",
  primaryCta: {
    label: "Contact us",
    href: "/contact",
  },
  secondaryCta: {
    label: "SIM-only plans",
    href: "/mobile/sim-only",
  },
} as const;

const faqsContent = {
  id: "phone-and-sim-faqs",
  step: "04",
  eyebrow: "QUESTIONS",
  headingPrefix: "Phone & SIM ",
  headingAccent: "FAQs",
  image: "/Images/footer-phone-sim-plans/11.png",
  alt: "Smartphones arranged on a light surface beside a notebook",
} as const;

interface FaqItem {
  id:
    | "buy-phone-and-plan-together"
    | "cheaper-to-buy-outright"
    | "already-have-a-phone"
    | "do-credit-checks"
    | "what-contract-should-show";
  question: string;
  answer: string;
}

const faqItems: readonly FaqItem[] = [
  {
    id: "buy-phone-and-plan-together",
    question: "Can I buy a phone and plan together here?",
    answer:
      "We don’t list phone-and-plan bundles on this page yet. You can explore SIM-only plans, view mobile phones on our devices pages, or contact us to talk through the options.",
  },
  {
    id: "cheaper-to-buy-outright",
    question: "Is it cheaper to buy a phone outright?",
    answer:
      "It depends on the phone price, upfront cost, monthly payments, term length, and SIM plan. Use the total cost check above to compare the full cost over the term.",
  },
  {
    id: "already-have-a-phone",
    question: "What if I already have a phone?",
    answer:
      "If you’re happy with your current phone and it’s unlocked, a SIM-only plan is often the simplest option—check current plans and prices on the plans page.",
  },
  {
    id: "do-credit-checks",
    question: "Do you do credit checks?",
    answer:
      "Eligibility and credit or affordability checks depend on the specific product, payment terms, or offer—we’ll confirm any applicable requirements clearly before you commit.",
  },
  {
    id: "what-contract-should-show",
    question: "What should a contract show?",
    answer:
      "Check the contract summary and key terms before signing up, including total cost over the term, allowances, any scheduled price changes, and how to switch or keep your number.",
  },
] as const;

const keepExploringContent = {
  id: "keep-exploring-mobile",
  step: "05",
  eyebrow: "MORE IN MOBILE",
  headingPrefix: "Keep ",
  headingAccent: "exploring",
  cards: [
    {
      id: "mobile-plans",
      eyebrow: "MOBILE",
      title: "Mobile Plans",
      description: "SIM-only plans for your phone.",
      image: "/Images/footer-phone-sim-plans/12.png",
      alt: "Close-up of a smartphone screen showing mobile apps",
      ctaLabel: "Find out",
      ctaHref: "/mobile/sim-only",
    },
    {
      id: "mobile-phones",
      eyebrow: "DEVICES",
      title: "Mobile phones",
      description: "Phones on our devices pages.",
      image: "/Images/footer-phone-sim-plans/13.png",
      alt: "Smartphone lock screen beside wireless earbuds on a wooden desk",
      ctaLabel: "Browse",
      ctaHref: "/mobile/phones",
    },
    {
      id: "multi-line-plans",
      eyebrow: "MOBILE",
      title: "Multi-line Plans",
      description: "More than one connection.",
      image: "/Images/footer-phone-sim-plans/14.png",
      alt: "Eyeglasses and pen resting on a printed layout sheet",
      ctaLabel: "Find out",
      ctaHref: "/mobile/multi-line",
    },
  ],
} as const;

const bottomBannerContent = {
  id: "compare-the-whole-cost",
  heading: "Compare the whole cost",
  description:
    "A cheaper monthly price isn’t always cheaper overall. Add it up before you decide.",
  primaryCta: {
    label: "Total cost check",
    href: "#what-will-it-cost-in-total",
  },
  secondaryCta: {
    label: "SIM-only plans",
    href: "/mobile/sim-only",
  },
} as const;

function parseAmount(value: string): number {
  const numeric = Number.parseFloat(value);
  return Number.isFinite(numeric) && numeric > 0 ? numeric : 0;
}

function formatGbp(amount: number): string {
  return `£${amount.toFixed(2)}`;
}

export default function PhoneSimPlansSections() {
  const [upfrontCost, setUpfrontCost] = useState<string>("");
  const [monthlyPhonePayment, setMonthlyPhonePayment] = useState<string>("");
  const [phonePaymentMonths, setPhonePaymentMonths] = useState<string>("");
  const [monthlyPlanPrice, setMonthlyPlanPrice] = useState<string>("");
  const [planTermMonths, setPlanTermMonths] = useState<string>("");
  const [openFaqIds, setOpenFaqIds] = useState<Record<string, boolean>>({});

  const upfrontNum = parseAmount(upfrontCost);
  const phonePaymentsNum =
    parseAmount(monthlyPhonePayment) * parseAmount(phonePaymentMonths);
  const planPaymentsNum =
    parseAmount(monthlyPlanPrice) * parseAmount(planTermMonths);
  const totalOverTerm = upfrontNum + phonePaymentsNum + planPaymentsNum;

  const termMonths = Math.max(
    parseAmount(phonePaymentMonths),
    parseAmount(planTermMonths),
  );
  const worksOutAt =
    termMonths > 0 ? `${formatGbp(totalOverTerm / termMonths)} / mo` : "—";

  const toggleFaq = (id: FaqItem["id"]) => {
    setOpenFaqIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <>
      <section
        id={twoWaysContent.id}
        className="w-full bg-white px-4 py-14 sm:px-8 lg:px-12"
      >
        <div className="mx-auto max-w-[1120px]">
          <div className="mx-auto max-w-[660px] text-center">
            <p className="flex items-center justify-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em]">
              <span className="italic text-[#e093b9]">
                {twoWaysContent.step}
              </span>
              <span className="text-[#9d175d]">{twoWaysContent.eyebrow}</span>
            </p>

            <h2 className="mt-2.5 text-3xl font-extrabold tracking-[-0.025em] text-[#0c1438] sm:text-[36px]">
              {twoWaysContent.headingPrefix}
              <span className="text-[#b81d78]">
                {twoWaysContent.headingAccent}
              </span>
            </h2>

            <p className="mt-1.5 text-[12px] leading-[1.55] text-[#4b5563]">
              {twoWaysContent.description}
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {twoWaysContent.cards.map((card) => (
              <article
                key={card.id}
                className="relative flex min-h-[290px] flex-col justify-between overflow-hidden rounded-[26px] bg-[#160d2c] p-6 text-white shadow-[0_14px_34px_rgba(16,10,36,0.16)] sm:p-8"
              >
                <Image
                  src={card.image}
                  alt={card.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover object-center opacity-70"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#140a29]/95 via-[#22103d]/85 to-[#140a29]/15" />

                <div className="relative z-10 max-w-[430px]">
                  <span
                    className={`inline-flex items-center rounded-full px-3 py-1 text-[7.5px] font-extrabold uppercase tracking-[0.16em] ${card.badgeClass}`}
                  >
                    {card.badge}
                  </span>

                  <h3 className="mt-3.5 text-[24px] font-extrabold tracking-[-0.02em] text-white">
                    {card.title}
                  </h3>

                  <p className="mt-1.5 text-[11.5px] leading-[1.55] text-white/80">
                    {card.description}
                  </p>

                  <ul className="mt-4 space-y-1.5">
                    {card.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2 text-[11px] font-medium text-white/90"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-0.5 text-[10.5px] font-bold text-[#f472b6]"
                        >
                          ✓
                        </span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="relative z-10 mt-6">
                  <Link
                    href={card.ctaHref}
                    className="inline-flex h-10 items-center justify-center gap-1 rounded-xl bg-gradient-to-r from-[#e2187d] to-[#c91485] px-4 text-[11px] font-bold text-white shadow-[0_8px_20px_rgba(226,24,125,0.4)] transition hover:brightness-110"
                  >
                    <span>{card.ctaLabel}</span>
                    <ChevronRight
                      className="h-3.5 w-3.5 shrink-0 stroke-[2.5]"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id={totalCostContent.id}
        className="w-full bg-[#f8f3fc] px-4 py-14 sm:px-8 lg:px-12"
      >
        <div className="mx-auto max-w-[1120px]">
          <div className="mx-auto max-w-[660px] text-center">
            <p className="flex items-center justify-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em]">
              <span className="italic text-[#e093b9]">
                {totalCostContent.step}
              </span>
              <span className="text-[#9d175d]">{totalCostContent.eyebrow}</span>
            </p>

            <h2 className="mt-2.5 text-3xl font-extrabold tracking-[-0.025em] text-[#0c1438] sm:text-[36px]">
              {totalCostContent.headingPrefix}
              <span className="text-[#b81d78]">
                {totalCostContent.headingAccent}
              </span>
            </h2>

            <p className="mt-1.5 text-[12px] leading-[1.55] text-[#4b5563]">
              {totalCostContent.description}
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
            <div className="rounded-[26px] border border-[#ece4f5] bg-white p-6 shadow-[0_10px_28px_rgba(15,23,42,0.035)] sm:p-7 lg:col-span-8">
              <h3 className="text-[17px] font-extrabold tracking-[-0.015em] text-[#0c1438]">
                Your figures
              </h3>
              <p className="mt-1 text-[11px] text-[#64748b]">
                Use the numbers from the offer you’re looking at.
              </p>

              <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="rounded-2xl bg-[#f7f8fc] p-4 sm:p-5">
                  <div className="flex items-center gap-2">
                    <span
                      aria-hidden="true"
                      className="h-2 w-2 rounded-full bg-[#e1187d]"
                    />
                    <h4 className="text-[11px] font-extrabold text-[#0c1438]">
                      The phone
                    </h4>
                  </div>

                  <div className="mt-3.5">
                    <label
                      htmlFor="cost-upfront"
                      className="block text-[9.5px] font-bold text-[#334155]"
                    >
                      Upfront cost
                    </label>
                    <div className="mt-1 flex h-9 items-center rounded-lg border border-[#e2e6f0] bg-white px-3">
                      <span className="mr-1.5 text-[10.5px] font-semibold text-[#94a3b8]">
                        £
                      </span>
                      <input
                        id="cost-upfront"
                        type="number"
                        min="0"
                        step="0.01"
                        placeholder="0"
                        value={upfrontCost}
                        onChange={(e) => setUpfrontCost(e.target.value)}
                        className="w-full bg-transparent text-[11px] font-bold text-[#0c1438] placeholder-[#94a3b8] outline-none"
                      />
                    </div>
                  </div>

                  <div className="mt-3">
                    <label
                      htmlFor="cost-monthly-phone"
                      className="block text-[9.5px] font-bold text-[#334155]"
                    >
                      Monthly phone payment
                    </label>
                    <div className="mt-1 flex h-9 items-center rounded-lg border border-[#e2e6f0] bg-white px-3">
                      <span className="mr-1.5 text-[10.5px] font-semibold text-[#94a3b8]">
                        £
                      </span>
                      <input
                        id="cost-monthly-phone"
                        type="number"
                        min="0"
                        step="0.01"
                        placeholder="0"
                        value={monthlyPhonePayment}
                        onChange={(e) => setMonthlyPhonePayment(e.target.value)}
                        className="w-full bg-transparent text-[11px] font-bold text-[#0c1438] placeholder-[#94a3b8] outline-none"
                      />
                    </div>
                  </div>

                  <div className="mt-3">
                    <label
                      htmlFor="cost-phone-months"
                      className="block text-[9.5px] font-bold text-[#334155]"
                    >
                      Phone payment months
                    </label>
                    <div className="mt-1 flex h-9 items-center rounded-lg border border-[#e2e6f0] bg-white px-3">
                      <input
                        id="cost-phone-months"
                        type="number"
                        min="0"
                        step="1"
                        placeholder="0"
                        value={phonePaymentMonths}
                        onChange={(e) => setPhonePaymentMonths(e.target.value)}
                        className="w-full bg-transparent text-[11px] font-bold text-[#0c1438] placeholder-[#94a3b8] outline-none"
                      />
                      <span className="ml-2 text-[9px] font-semibold text-[#94a3b8]">
                        months
                      </span>
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl bg-[#f7f8fc] p-4 sm:p-5">
                  <div className="flex items-center gap-2">
                    <span
                      aria-hidden="true"
                      className="h-2 w-2 rounded-full bg-[#2f6df6]"
                    />
                    <h4 className="text-[11px] font-extrabold text-[#0c1438]">
                      The plan
                    </h4>
                  </div>

                  <div className="mt-3.5">
                    <label
                      htmlFor="cost-monthly-plan"
                      className="block text-[9.5px] font-bold text-[#334155]"
                    >
                      Monthly plan price
                    </label>
                    <div className="mt-1 flex h-9 items-center rounded-lg border border-[#e2e6f0] bg-white px-3">
                      <span className="mr-1.5 text-[10.5px] font-semibold text-[#94a3b8]">
                        £
                      </span>
                      <input
                        id="cost-monthly-plan"
                        type="number"
                        min="0"
                        step="0.01"
                        placeholder="0"
                        value={monthlyPlanPrice}
                        onChange={(e) => setMonthlyPlanPrice(e.target.value)}
                        className="w-full bg-transparent text-[11px] font-bold text-[#0c1438] placeholder-[#94a3b8] outline-none"
                      />
                    </div>
                  </div>

                  <div className="mt-3">
                    <label
                      htmlFor="cost-plan-term"
                      className="block text-[9.5px] font-bold text-[#334155]"
                    >
                      Plan term
                    </label>
                    <div className="mt-1 flex h-9 items-center rounded-lg border border-[#e2e6f0] bg-white px-3">
                      <input
                        id="cost-plan-term"
                        type="number"
                        min="0"
                        step="1"
                        placeholder="0"
                        value={planTermMonths}
                        onChange={(e) => setPlanTermMonths(e.target.value)}
                        className="w-full bg-transparent text-[11px] font-bold text-[#0c1438] placeholder-[#94a3b8] outline-none"
                      />
                      <span className="ml-2 text-[9px] font-semibold text-[#94a3b8]">
                        months
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <aside className="rounded-[24px] border border-[#ece4f5] bg-white p-6 shadow-[0_10px_28px_rgba(15,23,42,0.035)] sm:p-7 lg:col-span-4">
              <div className="text-center">
                <p className="text-[7.5px] font-extrabold uppercase tracking-[0.18em] text-[#b81d78]">
                  YOUR ESTIMATE
                </p>
                <h3 className="mt-1 text-[17px] font-extrabold tracking-[-0.015em] text-[#0c1438]">
                  Total cost check
                </h3>
              </div>

              <dl className="mt-5 divide-y divide-[#f1f3f9] text-[10.5px]">
                <div className="flex items-center justify-between py-2.5">
                  <dt className="text-[#64748b]">Upfront</dt>
                  <dd className="font-bold text-[#0c1438]">
                    {formatGbp(upfrontNum)}
                  </dd>
                </div>
                <div className="flex items-center justify-between py-2.5">
                  <dt className="text-[#64748b]">Phone payments</dt>
                  <dd className="font-bold text-[#0c1438]">
                    {formatGbp(phonePaymentsNum)}
                  </dd>
                </div>
                <div className="flex items-center justify-between py-2.5">
                  <dt className="text-[#64748b]">Plan payments</dt>
                  <dd className="font-bold text-[#0c1438]">
                    {formatGbp(planPaymentsNum)}
                  </dd>
                </div>
              </dl>

              <div className="mt-1 flex items-baseline justify-between border-t-2 border-[#0c1438] pt-3">
                <span className="text-[11px] font-extrabold text-[#0c1438]">
                  Total over the term
                </span>
                <span className="text-[19px] font-extrabold tracking-[-0.02em] text-[#e1187d]">
                  {formatGbp(totalOverTerm)}
                </span>
              </div>

              <div className="mt-3 flex items-center justify-between border-t border-dotted border-[#e2e6f0] pt-3 text-[10px]">
                <span className="text-[#64748b]">Works out at</span>
                <span className="font-bold text-[#0c1438]">{worksOutAt}</span>
              </div>

              <div className="mt-3.5 h-1.5 w-full overflow-hidden rounded-full bg-[#eef0f7]" />

              <div className="mt-2.5 flex items-center gap-3 text-[8.5px] font-semibold text-[#64748b]">
                <span className="inline-flex items-center gap-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#f59e0b]" />
                  <span>Upfront</span>
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#e1187d]" />
                  <span>Phone</span>
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#2f6df6]" />
                  <span>Plan</span>
                </span>
              </div>

              <p className="mt-3 text-[9px] leading-[1.5] text-[#94a3b8]">
                {totalCostContent.disclaimer}
              </p>
            </aside>
          </div>
        </div>
      </section>

      <section
        id={sixThingsContent.id}
        className="w-full bg-white px-4 py-14 sm:px-8 lg:px-12"
      >
        <div className="mx-auto max-w-[1120px]">
          <div className="mx-auto max-w-[660px] text-center">
            <p className="flex items-center justify-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em]">
              <span className="italic text-[#e093b9]">
                {sixThingsContent.step}
              </span>
              <span className="text-[#9d175d]">{sixThingsContent.eyebrow}</span>
            </p>

            <h2 className="mt-2.5 text-3xl font-extrabold tracking-[-0.025em] text-[#0c1438] sm:text-[36px]">
              {sixThingsContent.headingPrefix}
              <span className="text-[#b81d78]">
                {sixThingsContent.headingAccent}
              </span>
            </h2>

            <p className="mt-1.5 text-[12px] leading-[1.55] text-[#4b5563]">
              {sixThingsContent.description}
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {sixThingsCards.map((card) => {
              const Icon = card.icon;
              return (
                <article
                  key={card.id}
                  className="flex flex-col overflow-hidden rounded-[22px] border border-[#eceef6] bg-white shadow-[0_8px_24px_rgba(15,23,42,0.035)]"
                >
                  <div className="relative h-[126px] w-full overflow-hidden bg-[#1e293b]">
                    <Image
                      src={card.image}
                      alt={card.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover object-center"
                    />
                    <span
                      className={`absolute right-3.5 bottom-3 flex h-7 w-7 items-center justify-center rounded-lg shadow-sm ${card.iconBadgeClass}`}
                    >
                      <Icon
                        className="h-3.5 w-3.5 stroke-[2.2]"
                        aria-hidden="true"
                      />
                    </span>
                  </div>

                  <div className="p-5">
                    <h3 className="text-[14px] font-extrabold leading-snug tracking-[-0.015em] text-[#0c1438]">
                      {card.title}
                    </h3>
                    <p className="mt-1 text-[10px] leading-[1.5] text-[#4b5563]">
                      {card.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="mt-7 text-center">
            <a
              href={sixThingsContent.footerLinkHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[10.5px] font-bold text-[#c81878] transition hover:underline"
            >
              <span>{sixThingsContent.footerLinkLabel}</span>
              <ArrowRight
                className="h-3 w-3 shrink-0 stroke-[2.2]"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      </section>

      <section
        id={faqsContent.id}
        className="w-full bg-[#f8f3fc] px-4 py-14 sm:px-8 lg:px-12"
      >
        <div className="mx-auto max-w-[1120px]">
          <article
            id={talkItThroughContent.id}
            className="relative overflow-hidden rounded-[26px] bg-[#160b29] px-6 py-10 text-white shadow-[0_14px_34px_rgba(16,11,41,0.18)] sm:px-10 lg:px-12 lg:py-12"
          >
            <Image
              src={talkItThroughContent.image}
              alt={talkItThroughContent.alt}
              fill
              sizes="100vw"
              className="object-cover object-center opacity-70"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#1a0d30]/15 via-[#26103d]/92 to-[#2f0c38]/96" />

            <div className="relative z-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div className="lg:w-5/12" />

              <div className="lg:w-7/12">
                <p className="text-[8px] font-extrabold uppercase tracking-[0.18em] text-[#f3a8cc]">
                  {talkItThroughContent.eyebrow}
                </p>

                <h2 className="mt-1.5 text-[24px] font-extrabold tracking-[-0.02em] text-white sm:text-[28px]">
                  {talkItThroughContent.heading}
                </h2>

                <p className="mt-2 max-w-[490px] text-[11px] leading-[1.6] text-white/80">
                  {talkItThroughContent.description}
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <Link
                    href={talkItThroughContent.primaryCta.href}
                    className="inline-flex h-10 items-center justify-center gap-1 rounded-xl bg-gradient-to-r from-[#e2187d] to-[#c91485] px-4 text-[11px] font-bold text-white shadow-[0_8px_20px_rgba(226,24,125,0.4)] transition hover:brightness-110"
                  >
                    <span>{talkItThroughContent.primaryCta.label}</span>
                    <ChevronRight
                      className="h-3.5 w-3.5 shrink-0 stroke-[2.5]"
                      aria-hidden="true"
                    />
                  </Link>

                  <Link
                    href={talkItThroughContent.secondaryCta.href}
                    className="inline-flex h-10 items-center justify-center rounded-xl border border-white/30 bg-white/[0.06] px-4 text-[11px] font-bold text-white transition hover:border-white/50 hover:bg-white/[0.12]"
                  >
                    {talkItThroughContent.secondaryCta.label}
                  </Link>
                </div>
              </div>
            </div>
          </article>

          <div className="mt-12 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <div className="relative h-[300px] w-full overflow-hidden rounded-[24px] bg-[#dbeafe] shadow-[0_10px_28px_rgba(15,23,42,0.05)] sm:h-[340px]">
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
