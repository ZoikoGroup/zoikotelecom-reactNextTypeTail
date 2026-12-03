"use client";

import { useState } from "react";
import Image from "next/image";
import {
  BatteryCharging,
  Check,
  ChevronRight,
  Eye,
  HardDrive,
  Lock,
  Smartphone,
  type LucideIcon,
} from "lucide-react";

/* -------------------------------------------------------------------------- */
/* Section 03: What affects a device's value                                  */
/* -------------------------------------------------------------------------- */

const valueSectionContent = {
  id: "what-affects-a-devices-value",
  step: "03",
  eyebrow: "VALUE",
  headingPrefix: "What affects ",
  headingAccent: "a device’s value",
  description:
    "These are the kinds of factors a valuation looks at — we don’t show any amounts.",
  flowSteps: [
    "Self-assessed estimate",
    "Inspection",
    "Confirmed value in writing",
  ],
} as const;

type ValueFactorId =
  | "make-and-model"
  | "storage"
  | "screen"
  | "battery"
  | "locks";

interface ValueFactorCardItem {
  id: ValueFactorId;
  title: string;
  description: string;
  icon: LucideIcon;
  inactiveIconBoxClass: string;
}

const valueFactorCards: readonly ValueFactorCardItem[] = [
  {
    id: "make-and-model",
    title: "Make & model",
    description: "The exact model and version",
    icon: Smartphone,
    inactiveIconBoxClass: "bg-[#fce7f3] text-[#e1187d]",
  },
  {
    id: "storage",
    title: "Storage",
    description: "Capacity and region",
    icon: HardDrive,
    inactiveIconBoxClass: "bg-[#f1ebf9] text-[#7c3aed]",
  },
  {
    id: "screen",
    title: "Screen",
    description: "Cracks, marks or faults",
    icon: Eye,
    inactiveIconBoxClass: "bg-[#e8effd] text-[#2563eb]",
  },
  {
    id: "battery",
    title: "Battery",
    description: "Health and charging",
    icon: BatteryCharging,
    inactiveIconBoxClass: "bg-[#fce7f3] text-[#b81d78]",
  },
  {
    id: "locks",
    title: "Locks",
    description: "Activation locks removed",
    icon: Lock,
    inactiveIconBoxClass: "bg-[#eef0f7] text-[#0c1438]",
  },
] as const;

/* -------------------------------------------------------------------------- */
/* Section: Ownership, locks & agreements                                     */
/* -------------------------------------------------------------------------- */

const eligibilityContent = {
  id: "ownership-locks-and-agreements",
  badge: "ELIGIBILITY",
  heading: "Ownership, locks & agreements",
  description: "A device can only be traded in when it’s yours to pass on.",
  image: "/Images/trade/5.png",
  alt: "Open silver laptop displaying code on a clean desk beside a yellow mug and small potted plant",
  checklist: [
    "You must be the legitimate owner and agree to the trade-in",
    "Activation Lock or Find My must be turned off",
    "Check whether the device is still under a finance or device agreement",
    "Trading in doesn’t automatically end a phone plan or handset loan",
  ],
} as const;

export default function TradeValueAndEligibilitySections() {
  const [selectedFactorId, setSelectedFactorId] =
    useState<ValueFactorId>("make-and-model");

  return (
    <div className="w-full">
      {/* Section 03: What affects a device's value (White background) */}
      <section
        id={valueSectionContent.id}
        className="w-full bg-white px-4 py-14 sm:px-8 lg:px-12"
      >
        <div className="mx-auto max-w-[1120px]">
          {/* Centered header */}
          <div className="text-center">
            <p className="flex items-center justify-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em]">
              <span className="italic text-[#e093b9]">
                {valueSectionContent.step}
              </span>
              <span className="text-[#9d175d]">
                {valueSectionContent.eyebrow}
              </span>
            </p>

            <h2 className="mt-2.5 text-3xl font-extrabold tracking-[-0.025em] text-[#0c1438] sm:text-[36px]">
              {valueSectionContent.headingPrefix}
              <span className="text-[#b81d78]">
                {valueSectionContent.headingAccent}
              </span>
            </h2>

            <p className="mt-1.5 text-[12px] leading-[1.55] text-[#4b5563]">
              {valueSectionContent.description}
            </p>
          </div>

          {/* 5-column interactive valuation factor cards */}
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
            {valueFactorCards.map((card) => {
              const Icon = card.icon;
              const isSelected = selectedFactorId === card.id;

              return (
                <button
                  key={card.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setSelectedFactorId(card.id)}
                  className={`flex flex-col items-center rounded-[22px] border px-4 py-6 text-center transition ${
                    isSelected
                      ? "border-[#ff2d95] bg-gradient-to-b from-[#ff2e93] to-[#f42388] text-white shadow-[0_12px_28px_rgba(244,35,136,0.28)]"
                      : "border-[#eceef6] bg-white text-[#0c1438] shadow-[0_8px_24px_rgba(15,23,42,0.03)] hover:border-[#d5dbea]"
                  }`}
                >
                  <span
                    className={`flex h-10 w-10 items-center justify-center rounded-xl transition ${
                      isSelected
                        ? "bg-white text-[#e1187d] shadow-xs"
                        : card.inactiveIconBoxClass
                    }`}
                  >
                    <Icon className="h-4 w-4 stroke-[2.2]" aria-hidden="true" />
                  </span>

                  <h3
                    className={`mt-3.5 text-[13.5px] font-extrabold leading-snug tracking-[-0.015em] ${
                      isSelected ? "text-white" : "text-[#0c1438]"
                    }`}
                  >
                    {card.title}
                  </h3>

                  <p
                    className={`mt-1 text-[10px] leading-[1.45] ${
                      isSelected ? "text-white/90" : "text-[#64748b]"
                    }`}
                  >
                    {card.description}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Bottom dark valuation process bar */}
          <div className="mt-5 rounded-[18px] bg-[#0c1438] px-4 py-4 shadow-[0_10px_24px_rgba(12,20,56,0.14)] sm:px-6">
            <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3.5">
              {valueSectionContent.flowSteps.map((stepLabel, index) => (
                <div
                  key={stepLabel}
                  className="flex items-center gap-2.5 sm:gap-3.5"
                >
                  <span className="inline-flex items-center rounded-xl border border-white/15 bg-white/[0.08] px-4 py-2 text-[10.5px] font-bold text-white">
                    {stepLabel}
                  </span>

                  {index < valueSectionContent.flowSteps.length - 1 && (
                    <ChevronRight
                      className="h-3.5 w-3.5 shrink-0 stroke-[2.4] text-[#60a5fa]"
                      aria-hidden="true"
                    />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section: Ownership, locks & agreements (Soft blush #faf1f6 background) */}
      <section
        id={eligibilityContent.id}
        className="w-full bg-[#faf1f6] px-4 py-14 sm:px-8 lg:px-12"
      >
        <div className="mx-auto max-w-[1120px]">
          <article className="grid grid-cols-1 overflow-hidden rounded-[26px] border border-[#efe2ea] bg-white shadow-[0_10px_28px_rgba(15,23,42,0.04)] lg:grid-cols-12">
            {/* Left photograph column */}
            <div className="relative min-h-[240px] w-full sm:min-h-[350px] lg:col-span-6">
              <Image
                src={eligibilityContent.image}
                alt={eligibilityContent.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center"
              />
            </div>

            {/* Right content column */}
            <div className="flex flex-col justify-center p-6 sm:p-8 lg:col-span-6 lg:px-10 lg:py-9">
              <div>
                <span className="inline-flex items-center rounded-full border border-[#f8d7e8] bg-[#fdf2f8] px-3 py-1 text-[8px] font-extrabold uppercase tracking-[0.15em] text-[#b81d78]">
                  {eligibilityContent.badge}
                </span>

                <h2 className="mt-3 text-2xl font-extrabold tracking-[-0.025em] text-[#0c1438] sm:text-[26px] sm:leading-[1.2]">
                  {eligibilityContent.heading}
                </h2>

                <p className="mt-2 max-w-[440px] text-[11px] leading-[1.55] text-[#4b5563]">
                  {eligibilityContent.description}
                </p>

                <ul className="mt-4 space-y-2.5">
                  {eligibilityContent.checklist.map((item) => (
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
              </div>
            </div>
          </article>
        </div>
      </section>
    </div>
  );
}
