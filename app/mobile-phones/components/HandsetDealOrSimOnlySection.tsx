import Link from "next/link";
import { Check, ChevronRight } from "lucide-react";

const sectionContent = {
  id: "handset-or-sim-only",
  step: "02",
  eyebrow: "COST CLARITY",
  headingPrefix: "Handset deal ",
  headingAccent: "or SIM-only?",
  description:
    "Two different ways to pay — compare the full cost before you agree.",
  cta: {
    label: "See SIM-only plans",
    href: "/plans",
  },
  cardHeading: "How your costs could split",
} as const;

interface CostChecklistItem {
  id:
    | "sim-only-service"
    | "separate-device-airtime"
    | "outright-vs-instalments"
    | "full-term-total"
    | "pounds-and-pence";
  text: string;
}

const costChecklistItems: readonly CostChecklistItem[] = [
  {
    id: "sim-only-service",
    text: "SIM-only gives you mobile service without a new phone",
  },
  {
    id: "separate-device-airtime",
    text: "A handset deal can have separate device and airtime payments",
  },
  {
    id: "outright-vs-instalments",
    text: "Outright purchase and device instalments are different paths",
  },
  {
    id: "full-term-total",
    text: "You’ll see the total over the full term before you agree",
  },
  {
    id: "pounds-and-pence",
    text: "Any price changes are shown in pounds and pence",
  },
] as const;

interface CostSplitBar {
  id: "handset-deal" | "outright-plus-sim";
  title: string;
  badge: string;
  leftSegment: {
    label: string;
    className: string;
  };
  rightSegment: {
    label: string;
    className: string;
  };
}

const costSplitBars: readonly CostSplitBar[] = [
  {
    id: "handset-deal",
    title: "Handset deal",
    badge: "Example layout",
    leftSegment: {
      label: "Device payment",
      className: "flex-[1.35] bg-gradient-to-r from-[#7c3aed] to-[#a21caf]",
    },
    rightSegment: {
      label: "Airtime plan",
      className: "flex-1 bg-gradient-to-r from-[#e1187d] to-[#f472b6]",
    },
  },
  {
    id: "outright-plus-sim",
    title: "Outright phone + SIM-only",
    badge: "Example layout",
    leftSegment: {
      label: "Phone (paid once)",
      className: "flex-[1.15] bg-gradient-to-r from-[#7c3aed] to-[#a21caf]",
    },
    rightSegment: {
      label: "SIM-only plan",
      className: "flex-[1.1] bg-gradient-to-r from-[#2563eb] to-[#3b82f6]",
    },
  },
] as const;

interface DisclosurePill {
  id: "term" | "full-term-total" | "price-changes";
  title: string;
  subtitle: string;
}

const disclosurePills: readonly DisclosurePill[] = [
  {
    id: "term",
    title: "Term",
    subtitle: "Months, per part",
  },
  {
    id: "full-term-total",
    title: "Full-term total",
    subtitle: "Shown before you agree",
  },
  {
    id: "price-changes",
    title: "Price changes",
    subtitle: "In £ and pence",
  },
] as const;

export default function HandsetDealOrSimOnlySection() {
  return (
    <section
      id={sectionContent.id}
      className="w-full bg-[#faf6f4] px-4 py-14 sm:px-8 lg:px-12"
    >
      <div className="mx-auto max-w-[1120px]">
        <div className="grid grid-cols-1 items-center gap-9 lg:grid-cols-12 lg:gap-10">
          {/* Left column: step, heading, checklist & SIM-only CTA */}
          <div className="lg:col-span-5">
            <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em]">
              <span className="italic text-[#e093b9]">
                {sectionContent.step}
              </span>
              <span className="text-[#9d175d]">{sectionContent.eyebrow}</span>
            </p>

            <h2 className="mt-2.5 text-3xl font-extrabold tracking-[-0.025em] text-[#0c1438] sm:text-[36px]">
              {sectionContent.headingPrefix}
              <span className="text-[#b81d78]">
                {sectionContent.headingAccent}
              </span>
            </h2>

            <p className="mt-2 text-[12px] leading-[1.55] text-[#4b5563]">
              {sectionContent.description}
            </p>

            <ul className="mt-5 space-y-2.5">
              {costChecklistItems.map((item) => (
                <li
                  key={item.id}
                  className="flex items-start gap-2.5 text-[11.5px] font-medium leading-[1.45] text-[#334155]"
                >
                  <Check
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 stroke-[2.5] text-[#e1187d]"
                    aria-hidden="true"
                  />
                  <span>{item.text}</span>
                </li>
              ))}
            </ul>

            <div className="mt-5">
              <Link
                href={sectionContent.cta.href}
                className="inline-flex items-center gap-1 text-[11.5px] font-bold text-[#c81878] transition hover:underline"
              >
                <span>{sectionContent.cta.label}</span>
                <ChevronRight
                  className="h-3.5 w-3.5 shrink-0 stroke-[2.2]"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>

          {/* Right column: cost split visualization card */}
          <div className="lg:col-span-7">
            <div className="rounded-[24px] border border-[#eceef6] bg-white p-6 shadow-[0_10px_28px_rgba(15,23,42,0.04)] sm:p-7">
              <h3 className="text-[15.5px] font-extrabold tracking-[-0.015em] text-[#0c1438]">
                {sectionContent.cardHeading}
              </h3>

              {/* Stacked comparison split bars */}
              <div className="mt-5 space-y-5">
                {costSplitBars.map((bar) => (
                  <div key={bar.id}>
                    <div className="flex items-center justify-between gap-2 text-[10.5px]">
                      <span className="font-bold text-[#0c1438]">
                        {bar.title}
                      </span>
                      <span className="font-medium text-[#64748b]">
                        {bar.badge}
                      </span>
                    </div>

                    <div className="mt-2 flex h-9 w-full overflow-hidden rounded-xl text-[10px] font-bold text-white shadow-xs">
                      <div
                        className={`flex items-center justify-center px-3 text-center ${bar.leftSegment.className}`}
                      >
                        <span className="truncate">
                          {bar.leftSegment.label}
                        </span>
                      </div>

                      <div
                        className={`flex items-center justify-center px-3 text-center ${bar.rightSegment.className}`}
                      >
                        <span className="truncate">
                          {bar.rightSegment.label}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Bottom 3-column summary pills */}
              <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                {disclosurePills.map((pill) => (
                  <div
                    key={pill.id}
                    className="rounded-xl border border-[#eef0f7] bg-[#f6f7fb] px-3.5 py-2.5"
                  >
                    <p className="text-[10.5px] font-extrabold leading-tight text-[#0c1438]">
                      {pill.title}
                    </p>
                    <p className="mt-0.5 text-[9.5px] leading-tight text-[#64748b]">
                      {pill.subtitle}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
