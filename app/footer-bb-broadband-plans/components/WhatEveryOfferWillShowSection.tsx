import { Check } from "lucide-react";

const sectionContent = {
  id: "comparing-offers",
  step: "02",
  eyebrow: "COMPARING OFFERS",
  headingPrefix: "What every offer ",
  headingAccent: "will show",
  description: "Missing values are shown as unknown — never guessed.",
  firstColumnHeader: "Shown for each offer",
  placeholderValue: "—",
} as const;

interface OfferFeatureItem {
  id:
    | "connection-technology-and-speed-type"
    | "monthly-price-stage-with-dates"
    | "one-off-fees-and-equipment"
    | "contract-length-and-post-term-price"
    | "full-terms-before-you-agree";
  text: string;
}

const offerFeatures: readonly OfferFeatureItem[] = [
  {
    id: "connection-technology-and-speed-type",
    text: "Connection technology and speed type",
  },
  {
    id: "monthly-price-stage-with-dates",
    text: "Each monthly price stage, with dates",
  },
  {
    id: "one-off-fees-and-equipment",
    text: "One-off fees and equipment",
  },
  {
    id: "contract-length-and-post-term-price",
    text: "Contract length and post-term price",
  },
  {
    id: "full-terms-before-you-agree",
    text: "Full terms before you agree",
  },
] as const;

interface OfferComparisonRow {
  id:
    | "technology"
    | "speed-type"
    | "monthly-price-stages"
    | "contract-length"
    | "one-off-fees"
    | "equipment"
    | "terms";
  label: string;
  offerA: string;
  offerB: string;
  offerC: string;
}

const comparisonRows: readonly OfferComparisonRow[] = [
  {
    id: "technology",
    label: "Technology",
    offerA: sectionContent.placeholderValue,
    offerB: sectionContent.placeholderValue,
    offerC: sectionContent.placeholderValue,
  },
  {
    id: "speed-type",
    label: "Speed type",
    offerA: sectionContent.placeholderValue,
    offerB: sectionContent.placeholderValue,
    offerC: sectionContent.placeholderValue,
  },
  {
    id: "monthly-price-stages",
    label: "Monthly price stages",
    offerA: sectionContent.placeholderValue,
    offerB: sectionContent.placeholderValue,
    offerC: sectionContent.placeholderValue,
  },
  {
    id: "contract-length",
    label: "Contract length",
    offerA: sectionContent.placeholderValue,
    offerB: sectionContent.placeholderValue,
    offerC: sectionContent.placeholderValue,
  },
  {
    id: "one-off-fees",
    label: "One-off fees",
    offerA: sectionContent.placeholderValue,
    offerB: sectionContent.placeholderValue,
    offerC: sectionContent.placeholderValue,
  },
  {
    id: "equipment",
    label: "Equipment",
    offerA: sectionContent.placeholderValue,
    offerB: sectionContent.placeholderValue,
    offerC: sectionContent.placeholderValue,
  },
  {
    id: "terms",
    label: "Terms",
    offerA: sectionContent.placeholderValue,
    offerB: sectionContent.placeholderValue,
    offerC: sectionContent.placeholderValue,
  },
] as const;

export default function WhatEveryOfferWillShowSection() {
  return (
    <section
      id={sectionContent.id}
      className="w-full bg-[#f5f6fb] px-4 py-14 sm:px-8 lg:px-12"
    >
      <div className="mx-auto max-w-[1120px]">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left column: step, heading, subtext & checklist */}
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
              {offerFeatures.map((feature) => (
                <li
                  key={feature.id}
                  className="flex items-center gap-2.5 text-[11.5px] font-medium text-[#334155]"
                >
                  <Check
                    className="h-3.5 w-3.5 shrink-0 stroke-[2.5] text-[#e1187d]"
                    aria-hidden="true"
                  />
                  <span>{feature.text}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right column: comparison matrix table */}
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-[22px] border border-[#e7eaf3] bg-white shadow-[0_8px_24px_rgba(15,23,42,0.04)]">
              <div className="overflow-x-auto">
                <div className="min-w-[460px]">
                  {/* Dark navy table header */}
                  <div className="grid grid-cols-[1.45fr_1fr_1fr_1fr] items-center bg-[#090829] px-5 py-3.5 text-white">
                    <span className="text-[10.5px] font-bold tracking-[-0.01em]">
                      {sectionContent.firstColumnHeader}
                    </span>
                    <span className="text-[10.5px] font-bold tracking-[-0.01em]">
                      Offer A
                    </span>
                    <span className="text-[10.5px] font-bold tracking-[-0.01em]">
                      Offer B
                    </span>
                    <span className="text-[10.5px] font-bold tracking-[-0.01em]">
                      Offer C
                    </span>
                  </div>

                  {/* Table rows */}
                  <div className="divide-y divide-[#f1f3f9]">
                    {comparisonRows.map((row) => (
                      <div
                        key={row.id}
                        className="grid grid-cols-[1.45fr_1fr_1fr_1fr] items-center px-5 py-3 text-[11px]"
                      >
                        <span className="font-bold text-[#0c1438]">
                          {row.label}
                        </span>
                        <span className="font-medium text-[#94a3b8]">
                          {row.offerA}
                        </span>
                        <span className="font-medium text-[#94a3b8]">
                          {row.offerB}
                        </span>
                        <span className="font-medium text-[#94a3b8]">
                          {row.offerC}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
