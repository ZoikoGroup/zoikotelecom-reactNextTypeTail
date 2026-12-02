import Image from "next/image";
import { Info } from "lucide-react";

const sectionContent = {
  id: "accessory-families",
  step: "01",
  eyebrow: "ACCESSORY FAMILIES",
  headingPrefix: "What you can ",
  headingAccent: "ask us about",
  description: "Illustrative categories — not a list of products in stock.",
  notice:
    "Our online accessories shop isn’t live yet, so we don’t show products, stock or prices here. Photos on this page are illustrative only — ask us about specific accessories.",
} as const;

interface AccessoryFamilyCardItem {
  id:
    | "chargers-and-cables"
    | "power-banks"
    | "cases-and-protectors"
    | "headphones-and-headsets";
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  alt: string;
}

const accessoryFamilyCards: readonly AccessoryFamilyCardItem[] = [
  {
    id: "chargers-and-cables",
    eyebrow: "POWER",
    title: "Chargers & cables",
    description:
      "USB-C and other connectors — the right watts for your device.",
    image: "/Images/acc/2.png",
    alt: "Angled view of a smartphone screen with app icons on a light grey surface",
  },
  {
    id: "power-banks",
    eyebrow: "ON THE GO",
    title: "Power banks",
    description: "Portable batteries — check capacity and travel rules.",
    image: "/Images/acc/3.png",
    alt: "Aircraft wing seen from a cabin window above clouds in warm light",
  },
  {
    id: "cases-and-protectors",
    eyebrow: "PROTECTION",
    title: "Cases & protectors",
    description: "Must match your exact model and generation.",
    image: "/Images/acc/4.png",
    alt: "Close-up of a dark smartphone lock screen with warm orange and gold glow",
  },
  {
    id: "headphones-and-headsets",
    eyebrow: "AUDIO",
    title: "Headphones & headsets",
    description: "Bluetooth, wired and adapters — plus hearing needs.",
    image: "/Images/acc/5.png",
    alt: "Wireless earbuds and charging cases arranged on a soft lilac surface",
  },
] as const;

export default function WhatYouCanAskUsAboutSection() {
  return (
    <section
      id={sectionContent.id}
      className="w-full bg-[#FFFFFF] px-4 pb-12 sm:px-8 lg:px-12"
    >
      <div className="mx-auto max-w-[1120px]">
        {/* Top amber notice bar */}
        <div className="flex items-center gap-3 rounded-2xl border border-[#f2dec0] bg-[#fcf2e2] px-4 py-3 sm:px-5">
          <Info
            className="h-4 w-4 shrink-0 stroke-[2.2] text-[#8a5314]"
            aria-hidden="true"
          />
          <p className="text-[11px] font-medium leading-[1.5] text-[#5c3d16]">
            {sectionContent.notice}
          </p>
        </div>

        {/* Centered section header */}
        <div className="mt-9 text-center">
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

        {/* Four-column accessory family cards */}
        <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {accessoryFamilyCards.map((card) => (
            <article
              key={card.id}
              className="flex flex-col overflow-hidden rounded-[22px] border border-[#eceef6] bg-white shadow-[0_8px_24px_rgba(15,23,42,0.045)]"
            >
              {/* Top photograph */}
              <div className="relative h-[138px] w-full overflow-hidden bg-[#1e293b]">
                <Image
                  src={card.image}
                  alt={card.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover object-center"
                />
              </div>

              {/* Card body */}
              <div className="flex flex-1 flex-col p-4">
                <p className="text-[8px] font-extrabold uppercase tracking-[0.16em] text-[#b81d78]">
                  {card.eyebrow}
                </p>

                <h3 className="mt-1 text-[14.5px] font-extrabold leading-snug tracking-[-0.015em] text-[#0c1438]">
                  {card.title}
                </h3>

                <p className="mt-1 text-[10.5px] leading-[1.5] text-[#4b5563]">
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
