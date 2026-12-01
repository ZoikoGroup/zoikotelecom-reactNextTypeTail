import { ArrowUp, MapPin, Upload, Wifi, type LucideIcon } from "lucide-react";

const sectionContent = {
  id: "speed-explained",
  step: "02",
  eyebrow: "SPEED EXPLAINED",
  headingPrefix: "What speed ",
  headingAccent: "really means",
  description:
    "No numbers are promised here — your address-specific estimate comes with each verified offer.",
} as const;

interface SpeedExplainedCardItem {
  id: "download" | "upload" | "address-estimate" | "wired-vs-wifi";
  title: string;
  description: string;
  icon: LucideIcon;
  iconBoxClass: string;
  iconClass: string;
}

const speedExplainedCards: readonly SpeedExplainedCardItem[] = [
  {
    id: "download",
    title: "Download",
    description: "How fast data reaches you — streaming, browsing, downloads.",
    icon: ArrowUp,
    iconBoxClass: "bg-[#fcebf3]",
    iconClass: "text-[#e1187d]",
  },
  {
    id: "upload",
    title: "Upload",
    description:
      "How fast you send data — video calls, backups, sharing files.",
    icon: Upload,
    iconBoxClass: "bg-[#f2ebfc]",
    iconClass: "text-[#7c3aed]",
  },
  {
    id: "address-estimate",
    title: "Address estimate",
    description: "An estimate for your exact property, given before you order.",
    icon: MapPin,
    iconBoxClass: "bg-[#e9effd]",
    iconClass: "text-[#2f6df6]",
  },
  {
    id: "wired-vs-wifi",
    title: "Wired vs Wi-Fi",
    description: "Wi-Fi speeds depend on equipment, distance and walls.",
    icon: Wifi,
    iconBoxClass: "bg-[#fcebf3]",
    iconClass: "text-[#c02680]",
  },
] as const;

export default function WhatSpeedReallyMeansSection() {
  return (
    <section
      id={sectionContent.id}
      className="w-full bg-[#f5f6fb] px-4 py-14 sm:px-8 lg:px-12"
    >
      <div className="mx-auto max-w-[1120px]">
        {/* Left-aligned section header */}
        <div>
          <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em]">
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

        {/* Four-column explanation cards */}
        <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {speedExplainedCards.map((card) => {
            const Icon = card.icon;

            return (
              <article
                key={card.id}
                className="flex flex-col rounded-[22px] border border-[#eaecf4] bg-white p-5 shadow-[0_8px_24px_rgba(15,23,42,0.04)]"
              >
                <div
                  className={`flex h-9 w-9 items-center justify-center rounded-xl ${card.iconBoxClass}`}
                >
                  <Icon
                    className={`h-4 w-4 stroke-[2.2] ${card.iconClass}`}
                    aria-hidden="true"
                  />
                </div>

                <h3 className="mt-3.5 text-[13.5px] font-extrabold leading-snug tracking-[-0.015em] text-[#0c1438]">
                  {card.title}
                </h3>

                <p className="mt-1.5 text-[11px] leading-[1.55] text-[#4b5563]">
                  {card.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
