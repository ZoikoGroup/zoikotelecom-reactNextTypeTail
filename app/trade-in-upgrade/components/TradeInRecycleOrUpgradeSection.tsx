import Image from "next/image";
import { Info } from "lucide-react";

const sectionContent = {
  id: "trade-in-recycle-or-upgrade",
  step: "01",
  eyebrow: "YOUR OPTIONS",
  headingPrefix: "Trade in, recycle ",
  headingAccent: "or upgrade",
  description: "Three different routes — none is guaranteed to be available.",
  notice:
    "A Zoiko trade-in programme, online valuations and collection aren’t confirmed yet. This page explains your options and how to prepare — ask us about what’s currently available.",
} as const;

interface TradeOptionCardItem {
  id: "trade-in" | "reuse-or-recycle" | "upgrade";
  eyebrow: string;
  eyebrowClass: string;
  title: string;
  description: string;
  image: string;
  alt: string;
}

const tradeOptionCards: readonly TradeOptionCardItem[] = [
  {
    id: "trade-in",
    eyebrow: "TRADE IN",
    eyebrowClass: "text-[#e1187d]",
    title: "For a possible value",
    description:
      "Your device may have value — confirmed only after inspection under written terms.",
    image: "/Images/trade/2.png",
    alt: "Smartphones arranged on a clean pale blue surface beside small packaging boxes",
  },
  {
    id: "reuse-or-recycle",
    eyebrow: "REUSE OR RECYCLE",
    eyebrowClass: "text-[#7c3aed]",
    title: "Give it a second life",
    description:
      "Pass it on, reuse it or recycle it responsibly — a different route from trade-in.",
    image: "/Images/trade/3.png",
    alt: "Four colour-coded recycling bins in yellow, blue, red, and green lined up against a wall",
  },
  {
    id: "upgrade",
    eyebrow: "UPGRADE",
    eyebrowClass: "text-[#2563eb]",
    title: "Ask about a new device",
    description: "A new device is a separate agreement from any trade-in.",
    image: "/Images/trade/4.png",
    alt: "Smartphone displaying app icons beside a silver laptop keyboard on a textured white surface",
  },
] as const;

export default function TradeInRecycleOrUpgradeSection() {
  return (
    <section
      id={sectionContent.id}
      className="w-full bg-white px-4 pb-12 sm:px-8 lg:px-12"
    >
      <div className="mx-auto max-w-[1120px]">
        {/* Top amber notice bar */}
        <div className="flex items-start gap-3 rounded-2xl border border-[#f2dec0] bg-[#fcf2e2] px-4 py-3.5 sm:items-center sm:px-5">
          <Info
            className="mt-0.5 h-4 w-4 shrink-0 stroke-[2.2] text-[#8a5314] sm:mt-0"
            aria-hidden="true"
          />
          <p className="text-[11px] font-medium leading-[1.55] text-[#5c3d16]">
            {sectionContent.notice}
          </p>
        </div>

        {/* Centered section header */}
        <div className="mt-10 text-center">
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

        {/* Three-column route cards */}
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {tradeOptionCards.map((card) => (
            <article
              key={card.id}
              className="flex flex-col overflow-hidden rounded-[24px] border border-[#eceef6] bg-white shadow-[0_8px_24px_rgba(15,23,42,0.04)]"
            >
              <div className="relative h-[160px] w-full overflow-hidden bg-[#1e293b]">
                <Image
                  src={card.image}
                  alt={card.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover object-center"
                />
              </div>

              <div className="flex flex-1 flex-col p-6">
                <p
                  className={`text-[8.5px] font-extrabold uppercase tracking-[0.16em] ${card.eyebrowClass}`}
                >
                  {card.eyebrow}
                </p>

                <h3 className="mt-1.5 text-[15px] font-extrabold leading-snug tracking-[-0.015em] text-[#0c1438]">
                  {card.title}
                </h3>

                <p className="mt-1.5 text-[11px] leading-[1.55] text-[#4b5563]">
                  {card.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
