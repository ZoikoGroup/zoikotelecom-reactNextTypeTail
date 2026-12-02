import Image from "next/image";
import { CreditCard, Smartphone, Truck, type LucideIcon } from "lucide-react";

const sectionContent = {
  id: "before-you-commit",
  step: "05",
  eyebrow: "BEFORE YOU COMMIT",
  headingPrefix: "Trade-in, finance ",
  headingAccent: "& delivery",
  description:
    "Each of these is confirmed in writing before you agree — nothing is guaranteed on this page.",
  bgImage: "/Images/phones/6.jpg",
  bgAlt:
    "Overhead flat-lay of smartphones, packaging box, and stationery on a desk",
} as const;

interface CommitmentCardItem {
  id: "trade-in-and-upgrade" | "paying-in-instalments" | "delivery-and-returns";
  title: string;
  description: string;
  badge: string;
  icon: LucideIcon;
  iconBgClass: string;
}

const commitmentCards: readonly CommitmentCardItem[] = [
  {
    id: "trade-in-and-upgrade",
    title: "Trade-in & upgrade",
    description:
      "Don’t rely on any trade-in value until you have a written offer for your exact phone and its condition.",
    badge: "NOT LIVE ONLINE",
    icon: Smartphone,
    iconBgClass: "bg-[#e1187d] text-white",
  },
  {
    id: "paying-in-instalments",
    title: "Paying in instalments",
    description:
      "Device instalments may involve a credit check. Terms and eligibility are set out before you apply.",
    badge: "NOT LIVE ONLINE",
    icon: CreditCard,
    iconBgClass: "bg-[#7c3aed] text-white",
  },
  {
    id: "delivery-and-returns",
    title: "Delivery & returns",
    description:
      "Delivery options, cancellation and return rights are shown before you order — your statutory rights still apply.",
    badge: "CONFIRMED AT ORDER",
    icon: Truck,
    iconBgClass: "bg-[#2f6df6] text-white",
  },
] as const;

export default function TradeInFinanceAndDeliverySection() {
  return (
    <section
      id={sectionContent.id}
      className="relative w-full overflow-hidden bg-[#1e1b2e] px-4 py-16 text-white sm:px-8 lg:px-12"
    >
      {/* Background flat-lay photograph & slate-plum gradient overlay */}
      <div className="absolute inset-0">
        <Image
          src={sectionContent.bgImage}
          alt={sectionContent.bgAlt}
          fill
          sizes="100vw"
          className="object-cover object-center opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#232238]/88 via-[#26213b]/80 to-[#471b47]/82" />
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

          <p className="mt-2 text-[12px] leading-[1.55] text-white/75">
            {sectionContent.description}
          </p>
        </div>

        {/* Three-column glass commitment cards */}
        <div className="mt-9 grid grid-cols-1 gap-6 md:grid-cols-3">
          {commitmentCards.map((card) => {
            const Icon = card.icon;

            return (
              <article
                key={card.id}
                className="flex flex-col justify-between rounded-[24px] border border-white/15 bg-white/[0.08] p-6 shadow-[0_12px_32px_rgba(10,8,24,0.28)] backdrop-blur-md"
              >
                <div>
                  <span
                    className={`inline-flex h-9 w-9 items-center justify-center rounded-xl shadow-sm ${card.iconBgClass}`}
                  >
                    <Icon className="h-4 w-4 stroke-[2.2]" aria-hidden="true" />
                  </span>

                  <h3 className="mt-4 text-[15px] font-extrabold leading-snug tracking-[-0.015em] text-white">
                    {card.title}
                  </h3>

                  <p className="mt-2 text-[11px] leading-[1.6] text-white/75">
                    {card.description}
                  </p>
                </div>

                <div className="mt-5">
                  <span className="inline-flex items-center rounded-full bg-[#fcf2e2] px-3.5 py-1 text-[8px] font-extrabold uppercase tracking-[0.14em] text-[#8a5314]">
                    {card.badge}
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
