import { Calendar, Link2, Phone, Wrench, type LucideIcon } from "lucide-react";

const sectionContent = {
  id: "what-a-quote-will-cover",
  step: "05",
  eyebrow: "COSTS",
  headingPrefix: "What a quote ",
  headingAccent: "will cover",
  description: "No prices here — a verified quote will set out every charge.",
} as const;

interface QuoteCoverageItem {
  id: "rental" | "set-up" | "usage" | "forwarding";
  title: string;
  description: string;
  icon: LucideIcon;
  iconCircleClass: string;
  iconClass: string;
}

const quoteCoverageItems: readonly QuoteCoverageItem[] = [
  {
    id: "rental",
    title: "Rental",
    description: "Any regular charge for the number.",
    icon: Calendar,
    iconCircleClass: "bg-[#e9effd]",
    iconClass: "text-[#3b72f6]",
  },
  {
    id: "set-up",
    title: "Set-up",
    description: "Any one-off charge to get started.",
    icon: Wrench,
    iconCircleClass: "bg-[#f2ebfc]",
    iconClass: "text-[#8b5cf6]",
  },
  {
    id: "usage",
    title: "Usage",
    description: "Charges for calls on the number.",
    icon: Phone,
    iconCircleClass: "bg-[#fcebf3]",
    iconClass: "text-[#e11d74]",
  },
  {
    id: "forwarding",
    title: "Forwarding",
    description: "Charges for routing calls elsewhere.",
    icon: Link2,
    iconCircleClass: "bg-[#e7f7ef]",
    iconClass: "text-[#16a34a]",
  },
] as const;

export default function WhatAQuoteWillCoverSection() {
  return (
    <section
      id={sectionContent.id}
      className="w-full bg-[#f5f6fb] px-4 py-14 sm:px-8 lg:px-12"
    >
      <div className="mx-auto max-w-[1120px]">
        {/* Centered section header */}
        <div className="text-center">
          <p className="flex items-center justify-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em]">
            <span className="italic text-[#e093b9]">{sectionContent.step}</span>
            <span className="text-[#9d175d]">{sectionContent.eyebrow}</span>
          </p>

          <h2 className="mt-2.5 text-3xl font-extrabold tracking-[-0.025em] text-[#0c1438] sm:text-[36px]">
            {sectionContent.headingPrefix}
            <span className="text-[#b81d78]">
              {sectionContent.headingAccent}
            </span>
          </h2>

          <p className="mt-1.5 text-[12px] leading-[1.55] text-[#4b5563]">
            {sectionContent.description}
          </p>
        </div>

        {/* Four-column quote coverage cards */}
        <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {quoteCoverageItems.map((item) => {
            const Icon = item.icon;

            return (
              <article
                key={item.id}
                className="flex flex-col items-center rounded-3xl border border-[#eaecf4] bg-white px-5 py-6 text-center shadow-[0_8px_24px_rgba(15,23,42,0.045)]"
              >
                <div
                  className={`flex h-11 w-11 items-center justify-center rounded-full ${item.iconCircleClass}`}
                >
                  <Icon
                    className={`h-4 w-4 stroke-[2.2] ${item.iconClass}`}
                    aria-hidden="true"
                  />
                </div>

                <h3 className="mt-3.5 text-[13.5px] font-extrabold leading-snug text-[#0c1438]">
                  {item.title}
                </h3>

                <p className="mt-1.5 max-w-[190px] text-[11px] leading-[1.5] text-[#4b5563]">
                  {item.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
