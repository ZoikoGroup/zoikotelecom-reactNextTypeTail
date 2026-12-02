import Image from "next/image";
import { AlertTriangle, Power, Truck, type LucideIcon } from "lucide-react";

const sectionContent = {
  id: "after-you-buy",
  step: "06",
  eyebrow: "AFTER YOU BUY",
  headingPrefix: "Delivery, returns ",
  headingAccent: "& recalls",
  description:
    "Your rights and our responsibilities — set out clearly before any order.",
  bgImage: "/Images/acc/9.jpg",
  bgAlt:
    "Collectible character figurines arranged on a display shelf under ambient studio lighting",
} as const;

interface AfterPurchaseCardItem {
  id: "delivery-and-returns" | "recalls-and-safety-notices" | "old-electricals";
  title: string;
  description: string;
  icon: LucideIcon;
  iconBgClass: string;
}

const afterPurchaseCards: readonly AfterPurchaseCardItem[] = [
  {
    id: "delivery-and-returns",
    title: "Delivery & returns",
    description:
      "Dispatch and delivery are shown only when they’re confirmed. Cancellation and return rights are set out before you order.",
    icon: Truck,
    iconBgClass: "bg-[#e1187d] text-white",
  },
  {
    id: "recalls-and-safety-notices",
    title: "Recalls & safety notices",
    description:
      "A recall isn’t the same as a normal return — follow the official guidance. Your statutory rights still apply.",
    icon: AlertTriangle,
    iconBgClass: "bg-[#7c3aed] text-white",
  },
  {
    id: "old-electricals",
    title: "Old electricals",
    description:
      "Don’t bin old chargers or batteries with household waste — use an electrical recycling point.",
    icon: Power,
    iconBgClass: "bg-[#2f6df6] text-white",
  },
] as const;

export default function DeliveryReturnsAndRecallsSection() {
  return (
    <section
      id={sectionContent.id}
      className="relative w-full overflow-hidden bg-[#1e1b2e] px-4 py-16 text-white sm:px-8 lg:px-12"
    >
      {/* Background photograph & slate-plum gradient overlay */}
      <div className="absolute inset-0">
        <Image
          src={sectionContent.bgImage}
          alt={sectionContent.bgAlt}
          fill
          sizes="100vw"
          className="object-cover object-center opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#232238]/85 via-[#28213e]/76 to-[#54194b]/80" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1a172b]/65 via-transparent to-[#1a172b]/75" />
      </div>

      <div className="relative mx-auto max-w-[1120px]">
        {/* Centered section header */}
        <div className="mx-auto max-w-[680px] text-center">
          <p className="flex items-center justify-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em]">
            <span className="italic text-[#e093b9]">{sectionContent.step}</span>
            <span className="text-[#e8b4d0]">{sectionContent.eyebrow}</span>
          </p>

          <h2 className="mt-2.5 text-3xl font-extrabold tracking-[-0.025em] text-white sm:text-4xl lg:text-[40px] lg:leading-[1.14]">
            {sectionContent.headingPrefix}
            <span className="text-[#f472b6]">
              {sectionContent.headingAccent}
            </span>
          </h2>

          <p className="mt-2 text-[12px] leading-[1.55] text-white/80">
            {sectionContent.description}
          </p>
        </div>

        {/* Three-column glass responsibility cards */}
        <div className="mt-9 grid grid-cols-1 gap-6 md:grid-cols-3">
          {afterPurchaseCards.map((card) => {
            const Icon = card.icon;

            return (
              <article
                key={card.id}
                className="flex flex-col rounded-[24px] border border-white/15 bg-white/[0.08] p-6 shadow-[0_12px_32px_rgba(10,8,24,0.28)] backdrop-blur-md"
              >
                <span
                  className={`inline-flex h-9 w-9 items-center justify-center rounded-xl shadow-sm ${card.iconBgClass}`}
                >
                  <Icon className="h-4 w-4 stroke-[2.2]" aria-hidden="true" />
                </span>

                <h3 className="mt-4 text-[15px] font-extrabold leading-snug tracking-[-0.015em] text-white">
                  {card.title}
                </h3>

                <p className="mt-2 text-[11px] leading-[1.6] text-white/80">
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
