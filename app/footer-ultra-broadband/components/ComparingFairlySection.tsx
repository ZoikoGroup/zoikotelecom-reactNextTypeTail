import { Check } from "lucide-react";

const sectionContent = {
  id: "plans-and-prices",
  step: "03",
  eyebrow: "PLANS & PRICES",
  headingPrefix: "Comparing ",
  headingAccent: "fairly",
  description:
    "Online availability checking isn’t ready on this page. When it is, offers will be compared on equal terms.",
  statusBadge: "NOT READY ON THIS PAGE",
  timelineHeading: "Price timeline (example layout)",
  timelineFooter: "Real figures appear only with a verified offer.",
} as const;

interface FairnessPointItem {
  id: "verified-offers" | "side-by-side" | "monthly-vat" | "unequal-contracts";
  text: string;
}

const fairnessPoints: readonly FairnessPointItem[] = [
  {
    id: "verified-offers",
    text: "Only verified offers for your exact property",
  },
  {
    id: "side-by-side",
    text: "Up to three compared side by side",
  },
  {
    id: "monthly-vat",
    text: "Monthly price timeline including VAT",
  },
  {
    id: "unequal-contracts",
    text: "No totals compared across unequal contract lengths",
  },
] as const;

interface TimelineRowItem {
  id: "months-1-12" | "price-change" | "after-the-term" | "one-off-fees";
  label: string;
  barWidthClass: string;
  gradientClass: string;
}

const timelineRows: readonly TimelineRowItem[] = [
  {
    id: "months-1-12",
    label: "Months 1–12",
    barWidthClass: "w-full max-w-[330px]",
    gradientClass: "from-[#7c5cff]/35 via-[#b794f4]/25 to-[#e5197e]/20",
  },
  {
    id: "price-change",
    label: "Price change",
    barWidthClass: "w-[58%] max-w-[205px]",
    gradientClass: "from-[#7c5cff]/30 via-[#a855f7]/25 to-[#e5197e]/20",
  },
  {
    id: "after-the-term",
    label: "After the term",
    barWidthClass: "w-[80%] max-w-[275px]",
    gradientClass: "from-[#60a5fa]/30 via-[#8b5cf6]/25 to-[#d946ef]/20",
  },
  {
    id: "one-off-fees",
    label: "One-off fees",
    barWidthClass: "w-[36%] max-w-[130px]",
    gradientClass: "from-[#7c5cff]/30 via-[#c084fc]/25 to-[#ec4899]/20",
  },
] as const;

export default function ComparingFairlySection() {
  return (
    <section
      id={sectionContent.id}
      className="w-full bg-white px-4 py-14 sm:px-8 lg:px-12"
    >
      <div className="mx-auto max-w-[1120px]">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left column: step, heading, checklist & availability badge */}
          <div className="lg:col-span-6">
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
              {fairnessPoints.map((point) => (
                <li
                  key={point.id}
                  className="flex items-center gap-2.5 text-[11.5px] font-medium text-[#334155]"
                >
                  <Check
                    className="h-3.5 w-3.5 shrink-0 stroke-[2.5] text-[#e1187d]"
                    aria-hidden="true"
                  />
                  <span>{point.text}</span>
                </li>
              ))}
            </ul>

            <div className="mt-5">
              <span className="inline-flex items-center rounded-md border border-[#f2dec0] bg-[#fcf2e2] px-3 py-1 text-[8.5px] font-extrabold uppercase tracking-[0.14em] text-[#8a5314]">
                {sectionContent.statusBadge}
              </span>
            </div>
          </div>

          {/* Right column: example price timeline card */}
          <div className="lg:col-span-6">
            <div className="rounded-[26px] border border-[#e7eaf3] bg-white p-6 shadow-[0_8px_24px_rgba(15,23,42,0.04)] sm:p-7">
              <h3 className="text-[13.5px] font-extrabold tracking-[-0.015em] text-[#0c1438]">
                {sectionContent.timelineHeading}
              </h3>

              <div className="mt-5 divide-y divide-[#f1f3f9]">
                {timelineRows.map((row) => (
                  <div
                    key={row.id}
                    className="grid grid-cols-[120px_1fr] items-center gap-4 py-3.5 sm:grid-cols-[135px_1fr]"
                  >
                    <span className="text-[11px] font-bold text-[#0c1438]">
                      {row.label}
                    </span>

                    <div className="flex items-center">
                      <div
                        className={`h-3 rounded-full bg-gradient-to-r ${row.gradientClass} ${row.barWidthClass}`}
                        aria-hidden="true"
                      />
                    </div>
                  </div>
                ))}
              </div>

              <p className="mt-4 text-[10px] text-[#94a3b8]">
                {sectionContent.timelineFooter}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
