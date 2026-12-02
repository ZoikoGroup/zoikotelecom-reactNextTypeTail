import {
  Check,
  Lock,
  Network,
  Server,
  Wifi,
  type LucideIcon,
} from "lucide-react";

const sectionContent = {
  id: "price-and-supply",
  badge: "COMING SOON",
  step: "06",
  eyebrow: "PRICE & SUPPLY",
  headingLine1: "Bought, loaned",
  headingLine2Accent: "or included?",
  description:
    "When equipment is offered online, you’ll see exactly how it’s supplied and what it costs.",
  checklist: [
    "Whether the equipment is sold, loaned or included with a plan",
    "Set-up, delivery and return charges",
    "Any plan or phone-service terms that come with it",
    "A dated, versioned quote — no “free Wi-Fi 7” claims",
  ],
  filterPills: ["Type", "Wi-Fi", "Ports", "Supply"],
  statusPill: "Not live yet",
  pricePlaceholderLabel: "Price —",
  supplyPlaceholderLabel: "Supply —",
} as const;

interface PreviewCardItem {
  id: "wifi-unit" | "network-switch" | "rack-gateway";
  icon: LucideIcon;
}

const previewCards: readonly PreviewCardItem[] = [
  { id: "wifi-unit", icon: Wifi },
  { id: "network-switch", icon: Network },
  { id: "rack-gateway", icon: Server },
] as const;

export default function BoughtLoanedOrIncludedSection() {
  return (
    <section
      id={sectionContent.id}
      className="w-full bg-white px-4 py-14 sm:px-8 lg:px-12"
    >
      <div className="mx-auto max-w-[1120px]">
        <div className="grid grid-cols-1 items-center gap-9 lg:grid-cols-12 lg:gap-10">
          {/* Left column: badge, step, heading, subtext & checklist */}
          <div className="lg:col-span-5">
            <span className="inline-flex items-center rounded-full border border-[#f2dec0] bg-[#fcf2e2] px-3 py-1 text-[8.5px] font-extrabold uppercase tracking-[0.14em] text-[#8a5314]">
              {sectionContent.badge}
            </span>

            <p className="mt-3 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em]">
              <span className="italic text-[#e093b9]">
                {sectionContent.step}
              </span>
              <span className="text-[#9d175d]">{sectionContent.eyebrow}</span>
            </p>

            <h2 className="mt-2.5 text-3xl font-extrabold tracking-[-0.025em] text-[#0c1438] sm:text-[36px] sm:leading-[1.12]">
              {sectionContent.headingLine1}
              <br />
              <span className="text-[#b81d78]">
                {sectionContent.headingLine2Accent}
              </span>
            </h2>

            <p className="mt-2.5 max-w-[390px] text-[12px] leading-[1.55] text-[#4b5563]">
              {sectionContent.description}
            </p>

            <ul className="mt-4 space-y-2.5">
              {sectionContent.checklist.map((item) => (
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

          {/* Right column: Coming-soon catalogue preview frame + floating pill */}
          <div className="relative lg:col-span-7">
            {/* Floating dark badge at top-right */}
            <div className="absolute -top-3.5 right-4 z-20 inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#090829] px-3.5 py-2 text-[10.5px] font-extrabold text-white shadow-[0_10px_24px_rgba(9,8,41,0.32)] sm:right-6">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#e1187d] text-white">
                <Lock className="h-2.5 w-2.5 stroke-[2.5]" aria-hidden="true" />
              </span>
              <span>{sectionContent.statusPill}</span>
            </div>

            <div className="rounded-[26px] border border-[#f0e7f7] bg-[#f7f1fb] p-4 pt-5 sm:p-6">
              {/* Top filter pills */}
              <div className="flex flex-wrap items-center gap-2">
                {sectionContent.filterPills.map((pill) => (
                  <span
                    key={pill}
                    className="inline-flex items-center rounded-full border border-[#e6dcf0] bg-white px-3.5 py-1 text-[9.5px] font-semibold text-[#64748b] shadow-[0_1px_2px_rgba(15,23,42,0.03)]"
                  >
                    {pill}
                  </span>
                ))}
              </div>

              {/* Three placeholder hardware cards */}
              <div className="mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-3">
                {previewCards.map((card) => {
                  const Icon = card.icon;

                  return (
                    <div
                      key={card.id}
                      className="flex flex-col rounded-2xl border border-[#ece4f5] bg-white p-3 shadow-[0_4px_14px_rgba(15,23,42,0.025)]"
                    >
                      {/* Striped placeholder visual */}
                      <div className="flex h-[94px] w-full items-center justify-center rounded-xl border border-[#ece6f3] bg-[repeating-linear-gradient(-45deg,#f8f5fc,#f8f5fc_7px,#efe9f7_7px,#efe9f7_14px)]">
                        <Icon
                          className="h-5 w-5 stroke-[1.8] text-[#b4a7c7]"
                          aria-hidden="true"
                        />
                      </div>

                      {/* Skeleton title & subtitle lines */}
                      <div className="mt-3 space-y-1.5">
                        <div className="h-2 w-4/5 rounded-full bg-[#e5e7ef]" />
                        <div className="h-1.5 w-3/5 rounded-full bg-[#eef0f6]" />
                      </div>

                      {/* Bottom Price / Supply placeholders */}
                      <div className="mt-4 flex items-center justify-between pt-1 text-[8.5px] font-medium text-[#94a3b8]">
                        <span>{sectionContent.pricePlaceholderLabel}</span>
                        <span>{sectionContent.supplyPlaceholderLabel}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
