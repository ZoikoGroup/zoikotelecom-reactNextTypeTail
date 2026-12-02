import Image from "next/image";
import { Check, ShoppingBag } from "lucide-react";

const sectionContent = {
  id: "price-and-true-cost",
  badge: "COMING SOON",
  step: "05",
  eyebrow: "PRICE & TRUE COST",
  headingLine1: "What an accessory",
  headingLine2Accent: "will cost",
  description:
    "When online ordering is live, you’ll see the full cost before you pay.",
  image: "/Images/acc/8.jpg",
  alt: "Smartphone in a pastel blue protective case alongside wireless earbuds and charging case on a light desk",
  floatingPillLabel: "Not live yet",
} as const;

interface AccessoryCostItem {
  id:
    | "price-including-vat"
    | "delivery-and-return-costs"
    | "whats-in-the-box"
    | "not-free-with-sim";
  text: string;
}

const accessoryCostChecklist: readonly AccessoryCostItem[] = [
  {
    id: "price-including-vat",
    text: "Price including VAT",
  },
  {
    id: "delivery-and-return-costs",
    text: "Delivery charges and return costs",
  },
  {
    id: "whats-in-the-box",
    text: "Exactly what’s in the box — and what isn’t",
  },
  {
    id: "not-free-with-sim",
    text: "Accessories aren’t free with a SIM plan unless a verified offer says so",
  },
] as const;

export default function WhatAnAccessoryWillCostSection() {
  return (
    <section
      id={sectionContent.id}
      className="w-full bg-[#faf6f4] px-4 py-14 sm:px-8 lg:px-12"
    >
      <div className="mx-auto max-w-[1120px]">
        <div className="grid grid-cols-1 items-center gap-9 lg:grid-cols-12 lg:gap-10">
          {/* Left column: Coming Soon badge, step, heading & cost checklist */}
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
              {accessoryCostChecklist.map((item) => (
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
          </div>

          {/* Right column: rounded photograph with floating "Not live yet" pill */}
          <div className="lg:col-span-7">
            <div className="relative mx-auto w-full">
              <div className="relative h-[250px] w-full overflow-hidden rounded-[24px] bg-[#e2e8f0] shadow-[0_12px_28px_rgba(15,23,42,0.08)] sm:h-[300px] lg:h-[315px]">
                <Image
                  src={sectionContent.image}
                  alt={sectionContent.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover object-center"
                />
              </div>

              {/* Floating top-right navy badge */}
              <div className="absolute -top-3 right-3 z-10 inline-flex items-center gap-2 rounded-2xl bg-[#070624] py-2 pl-2.5 pr-4 text-white shadow-[0_12px_26px_rgba(7,6,36,0.28)] sm:-right-3 sm:-top-3.5">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#e1187d] text-white">
                  <ShoppingBag
                    className="h-3 w-3 stroke-[2.4]"
                    aria-hidden="true"
                  />
                </span>
                <span className="text-[10.5px] font-bold tracking-tight text-white">
                  {sectionContent.floatingPillLabel}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
