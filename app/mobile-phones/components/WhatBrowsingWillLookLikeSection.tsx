import Image from "next/image";
import { Check } from "lucide-react";

const sectionContent = {
  id: "browse-phones",
  badge: "COMING SOON",
  step: "04",
  eyebrow: "BROWSE PHONES",
  headingLine1: "What browsing",
  headingLine2Accent: "will look like",
  description: "When a verified catalogue is live, every phone will show:",
  image: "/Images/phones/5.png",
  alt: "Person in dark clothing holding and tapping a smartphone in an office workspace",
} as const;

interface BrowsingFeatureItem {
  id:
    | "exact-brand-model-storage"
    | "colour-and-storage-choices"
    | "side-by-side-comparison"
    | "unknown-details";
  text: string;
}

const browsingFeatures: readonly BrowsingFeatureItem[] = [
  {
    id: "exact-brand-model-storage",
    text: "Exact brand, model and storage — no “bestseller” rankings",
  },
  {
    id: "colour-and-storage-choices",
    text: "Colour and storage choices that update stock and total",
  },
  {
    id: "side-by-side-comparison",
    text: "Side-by-side comparison of up to three phones",
  },
  {
    id: "unknown-details",
    text: "Unknown details shown as unknown, never guessed",
  },
] as const;

export default function WhatBrowsingWillLookLikeSection() {
  return (
    <section
      id={sectionContent.id}
      className="w-full bg-[#faf6f4] px-4 py-14 sm:px-8 lg:px-12"
    >
      <div className="mx-auto max-w-[1120px]">
        <div className="grid grid-cols-1 items-center gap-9 lg:grid-cols-12 lg:gap-10">
          {/* Left column: Coming Soon badge, step, heading & checklist */}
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

            <p className="mt-2.5 text-[12px] leading-[1.55] text-[#4b5563]">
              {sectionContent.description}
            </p>

            <ul className="mt-4 space-y-2.5">
              {browsingFeatures.map((feature) => (
                <li
                  key={feature.id}
                  className="flex items-start gap-2.5 text-[11.5px] font-medium leading-[1.45] text-[#334155]"
                >
                  <Check
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 stroke-[2.5] text-[#e1187d]"
                    aria-hidden="true"
                  />
                  <span>{feature.text}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right column: rounded smartphone usage photograph */}
          <div className="lg:col-span-7">
            <div className="relative h-[250px] w-full overflow-hidden rounded-[24px] bg-[#1e293b] shadow-[0_12px_28px_rgba(15,23,42,0.08)] sm:h-[310px] lg:h-[325px]">
              <Image
                src={sectionContent.image}
                alt={sectionContent.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover object-center"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
