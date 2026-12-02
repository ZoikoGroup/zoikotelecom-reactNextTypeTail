import Image from "next/image";
import Link from "next/link";
import { Check, ChevronRight } from "lucide-react";

const accessoriesCardContent = {
  id: "tablet-accessories",
  badge: "ACCESSORIES",
  heading: "Pens, keyboards & charging",
  description:
    "Accessories are often specific to one tablet model and generation.",
  image: "/Images/tablets/6.png",
  alt: "Hands holding a tablet with home screen widgets and a stylus resting along the top edge",
  checklist: [
    "Pen and keyboard must match the exact model and generation",
    "Check what’s in the box — and what’s sold separately",
    "Charging port, power rating and docks vary",
    "Screen size and weight matter if you carry it daily",
  ],
  cta: {
    label: "Accessory compatibility",
    href: "/devices/accessories",
  },
} as const;

const costSectionContent = {
  id: "cost-clarity",
  badge: "COMING SOON",
  step: "04",
  eyebrow: "COST CLARITY",
  headingPrefix: "What a tablet ",
  headingAccent: "could cost",
  description:
    "When ordering is live, every part of the cost will be shown before you agree.",
  checklist: [
    "A Wi-Fi tablet is a one-off device cost",
    "A cellular tablet adds a separate data plan",
    "Upfront, monthly and full-term totals shown",
    "A phone SIM-only plan isn’t assumed to suit a tablet",
  ],
  diagramTitle: "How costs could split",
  exampleLabel: "Example layout",
  wifiBarLabel: "Device (one-off)",
  cellularDeviceLabel: "Device",
  cellularPlanLabel: "Data plan",
  summaryBoxes: [
    {
      id: "upfront",
      title: "Upfront",
      subtitle: "Paid at order",
    },
    {
      id: "monthly",
      title: "Monthly",
      subtitle: "If on a plan",
    },
    {
      id: "full-term-total",
      title: "Full-term total",
      subtitle: "Shown before you agree",
    },
  ],
} as const;

export default function TabletAccessoriesAndCostSection() {
  return (
    <div className="w-full">
      {/* Top section: Tablet Accessories card on warm cream (#faf6f4) */}
      <section
        id={accessoriesCardContent.id}
        className="w-full bg-[#faf6f4] px-4 pt-12 pb-10 sm:px-8 lg:px-12"
      >
        <div className="mx-auto max-w-[1120px]">
          <article className="grid grid-cols-1 overflow-hidden rounded-[26px] border border-[#eceef6] bg-white shadow-[0_10px_28px_rgba(15,23,42,0.04)] lg:grid-cols-12">
            {/* Left image column */}
            <div className="relative min-h-[240px] w-full bg-[#ece6f5] sm:min-h-[400px] lg:col-span-6">
              <Image
                src={accessoriesCardContent.image}
                alt={accessoriesCardContent.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center"
              />
            </div>

            {/* Right content column */}
            <div className="flex flex-col justify-center p-6 sm:p-8 lg:col-span-6 lg:px-10 lg:py-9">
              <div>
                <span className="inline-flex items-center rounded-full border border-[#f8d7e8] bg-[#fdf2f8] px-3 py-1 text-[8px] font-extrabold uppercase tracking-[0.15em] text-[#b81d78]">
                  {accessoriesCardContent.badge}
                </span>

                <h2 className="mt-3 text-2xl font-extrabold tracking-[-0.025em] text-[#0c1438] sm:text-[28px] sm:leading-[1.18]">
                  {accessoriesCardContent.heading}
                </h2>

                <p className="mt-2 max-w-[440px] text-[11px] leading-[1.55] text-[#4b5563]">
                  {accessoriesCardContent.description}
                </p>

                <ul className="mt-4 space-y-2">
                  {accessoriesCardContent.checklist.map((item) => (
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

                <div className="mt-4">
                  <Link
                    href={accessoriesCardContent.cta.href}
                    className="inline-flex items-center gap-1 text-[11px] font-bold text-[#c81878] transition hover:underline"
                  >
                    <span>{accessoriesCardContent.cta.label}</span>
                    <ChevronRight
                      className="h-3.5 w-3.5 shrink-0 stroke-[2.2]"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* Bottom section: 04 Cost Clarity on white */}
      <section
        id={costSectionContent.id}
        className="w-full bg-white px-4 py-14 sm:px-8 lg:px-12"
      >
        <div className="mx-auto max-w-[1120px]">
          <div className="grid grid-cols-1 items-center gap-9 lg:grid-cols-12 lg:gap-10">
            {/* Left column: Coming Soon pill, step, heading & cost bullets */}
            <div className="lg:col-span-5">
              <span className="inline-flex items-center rounded-full border border-[#f2dec0] bg-[#fcf2e2] px-3 py-1 text-[8.5px] font-extrabold uppercase tracking-[0.14em] text-[#8a5314]">
                {costSectionContent.badge}
              </span>

              <p className="mt-3 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em]">
                <span className="italic text-[#e093b9]">
                  {costSectionContent.step}
                </span>
                <span className="text-[#9d175d]">
                  {costSectionContent.eyebrow}
                </span>
              </p>

              <h2 className="mt-2.5 text-3xl font-extrabold tracking-[-0.025em] text-[#0c1438] sm:text-[36px] sm:leading-[1.12]">
                {costSectionContent.headingPrefix}
                <span className="text-[#b81d78]">
                  {costSectionContent.headingAccent}
                </span>
              </h2>

              <p className="mt-2.5 max-w-[390px] text-[12px] leading-[1.55] text-[#4b5563]">
                {costSectionContent.description}
              </p>

              <ul className="mt-4 space-y-2.5">
                {costSectionContent.checklist.map((item) => (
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

            {/* Right column: How costs could split example card */}
            <div className="lg:col-span-7">
              <div className="rounded-[24px] border border-[#eceef6] bg-white p-6 shadow-[0_10px_28px_rgba(15,23,42,0.04)] sm:p-7">
                <h3 className="text-[15.5px] font-extrabold tracking-[-0.015em] text-[#0c1438]">
                  {costSectionContent.diagramTitle}
                </h3>

                {/* Wi-Fi tablet row */}
                <div className="mt-4">
                  <div className="flex items-center justify-between text-[10px]">
                    <span className="font-bold text-[#0c1438]">
                      Wi-Fi tablet
                    </span>
                    <span className="text-[#94a3b8]">
                      {costSectionContent.exampleLabel}
                    </span>
                  </div>

                  <div className="mt-2 flex h-9 w-full items-center justify-center rounded-xl bg-gradient-to-r from-[#5b21b6] via-[#86198f] to-[#9d174d] px-4 text-[10.5px] font-bold text-white shadow-xs">
                    {costSectionContent.wifiBarLabel}
                  </div>
                </div>

                {/* Cellular tablet split bar */}
                <div className="mt-4">
                  <div className="flex items-center justify-between text-[10px]">
                    <span className="font-bold text-[#0c1438]">
                      Cellular tablet
                    </span>
                    <span className="text-[#94a3b8]">
                      {costSectionContent.exampleLabel}
                    </span>
                  </div>

                  <div className="mt-2 grid grid-cols-12 overflow-hidden rounded-xl text-[10.5px] font-bold text-white shadow-xs">
                    <div className="col-span-7 flex h-9 items-center justify-center bg-gradient-to-r from-[#4c1d95] to-[#86198f] px-3">
                      {costSectionContent.cellularDeviceLabel}
                    </div>
                    <div className="col-span-5 flex h-9 items-center justify-center bg-gradient-to-r from-[#db2777] to-[#f472b6] px-3">
                      {costSectionContent.cellularPlanLabel}
                    </div>
                  </div>
                </div>

                {/* Bottom three cost summary cards */}
                <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                  {costSectionContent.summaryBoxes.map((box) => (
                    <div
                      key={box.id}
                      className="rounded-xl border border-[#eef0f7] bg-[#f8f9fc] px-3.5 py-2.5"
                    >
                      <p className="text-[10px] font-extrabold text-[#0c1438]">
                        {box.title}
                      </p>
                      <p className="mt-0.5 text-[8.5px] text-[#64748b]">
                        {box.subtitle}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
