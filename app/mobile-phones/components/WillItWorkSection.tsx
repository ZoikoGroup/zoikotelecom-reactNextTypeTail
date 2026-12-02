"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, ChevronRight } from "lucide-react";

const sectionContent = {
  id: "compatibility",
  step: "03",
  eyebrow: "COMPATIBILITY",
  headingPrefix: "Will it work ",
  headingAccent: "the way you need?",
  description:
    "Pick what matters to you and see what to confirm. Nothing is saved or sent.",
  modelQuestion: "Do you know the exact phone model?",
  needsQuestion: "What do you need?",
  needsHint: "(choose any)",
  disclaimer:
    "Compatibility always depends on the exact phone, the plan and coverage where you are.",
  learnMore: {
    label: "Learn about eSIM",
    href: "/esim",
  },
  panel: {
    eyebrow: "WHAT TO CONFIRM",
    title: "Your checklist",
    subtitle: "Bring this when you ask about a phone.",
    emptyMessage: "Choose options on the left to see what to confirm.",
    guideNote: "A guide, not a confirmation that a phone or plan will work.",
    ctaLabel: "Ask about a phone",
    ctaHref: "/contact?topic=mobile-phones&action=compatibility",
  },
} as const;

type ModelKnowledge = "yes" | "not-sure" | null;
type NeedId =
  | "5g"
  | "esim"
  | "4g-wifi-calling"
  | "two-numbers"
  | "accessibility";

interface ModelOption {
  id: Exclude<ModelKnowledge, null>;
  label: string;
  checklistNote: string;
}

const modelOptions: readonly ModelOption[] = [
  {
    id: "yes",
    label: "Yes",
    checklistNote:
      "Exact make, model, variant/SKU, and unlocked status for your chosen handset.",
  },
  {
    id: "not-sure",
    label: "Not sure",
    checklistNote:
      "Device requirements and budget so we can verify an eligible model with you.",
  },
] as const;

interface NeedOption {
  id: NeedId;
  label: string;
  checklistNote: string;
}

const needOptions: readonly NeedOption[] = [
  {
    id: "5g",
    label: "5G",
    checklistNote:
      "5G capability on the exact handset, a 5G-enabled plan, and local 5G coverage.",
  },
  {
    id: "esim",
    label: "eSIM",
    checklistNote:
      "eSIM support on both the specific phone model and the chosen mobile plan.",
  },
  {
    id: "4g-wifi-calling",
    label: "4G / Wi-Fi Calling",
    checklistNote:
      "Model-specific 4G Calling and Wi-Fi Calling support on our network.",
  },
  {
    id: "two-numbers",
    label: "Two numbers",
    checklistNote:
      "Dual-SIM / eSIM + physical SIM support and how separate lines are billed.",
  },
  {
    id: "accessibility",
    label: "Accessibility features",
    checklistNote:
      "Specific accessibility features and settings on the exact phone model.",
  },
] as const;

export default function WillItWorkSection() {
  const [modelKnowledge, setModelKnowledge] = useState<ModelKnowledge>(null);
  const [selectedNeeds, setSelectedNeeds] = useState<NeedId[]>([]);

  const toggleNeed = (id: NeedId) => {
    setSelectedNeeds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const selectedModelItem = modelOptions.find((m) => m.id === modelKnowledge);
  const selectedNeedItems = needOptions.filter((n) =>
    selectedNeeds.includes(n.id),
  );
  const hasSelections =
    Boolean(selectedModelItem) || selectedNeedItems.length > 0;

  return (
    <section
      id={sectionContent.id}
      className="w-full bg-white px-4 py-14 sm:px-8 lg:px-12"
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

        {/* Two-column selector card + dark checklist card */}
        <div className="mt-7 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
          {/* Left selector card */}
          <div className="flex flex-col justify-between rounded-[24px] border border-[#e7eaf3] bg-white p-6 shadow-[0_8px_24px_rgba(15,23,42,0.035)] sm:p-7 lg:col-span-6">
            <div>
              {/* Question 1: Exact phone model */}
              <div>
                <p className="text-[11.5px] font-extrabold text-[#0c1438]">
                  {sectionContent.modelQuestion}
                </p>

                <div className="mt-3 flex flex-wrap items-center gap-2.5">
                  {modelOptions.map((option) => {
                    const isSelected = modelKnowledge === option.id;

                    return (
                      <button
                        key={option.id}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() =>
                          setModelKnowledge((prev) =>
                            prev === option.id ? null : option.id,
                          )
                        }
                        className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-[11px] font-bold transition ${
                          isSelected
                            ? "border-[#e1187d] bg-[#fdf2f8] text-[#9d175d]"
                            : "border-[#e5e8f2] bg-white text-[#0c1438] hover:border-[#cbd5e1]"
                        }`}
                      >
                        <span
                          className={`flex h-3.5 w-3.5 items-center justify-center rounded-full border ${
                            isSelected
                              ? "border-[#e1187d] bg-[#e1187d]"
                              : "border-[#cbd5e1] bg-white"
                          }`}
                        >
                          {isSelected && (
                            <span className="h-1.5 w-1.5 rounded-full bg-white" />
                          )}
                        </span>
                        <span>{option.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Question 2: Capabilities / needs */}
              <div className="mt-6">
                <p className="text-[11.5px] font-extrabold text-[#0c1438]">
                  {sectionContent.needsQuestion}{" "}
                  <span className="font-normal italic text-[#64748b]">
                    {sectionContent.needsHint}
                  </span>
                </p>

                <div className="mt-3 flex flex-wrap items-center gap-2">
                  {needOptions.map((option) => {
                    const isChecked = selectedNeeds.includes(option.id);

                    return (
                      <button
                        key={option.id}
                        type="button"
                        aria-pressed={isChecked}
                        onClick={() => toggleNeed(option.id)}
                        className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-[11px] font-bold transition ${
                          isChecked
                            ? "border-[#e1187d] bg-[#fdf2f8] text-[#9d175d]"
                            : "border-[#e5e8f2] bg-white text-[#0c1438] hover:border-[#cbd5e1]"
                        }`}
                      >
                        <span
                          className={`flex h-3.5 w-3.5 items-center justify-center rounded-[4px] border ${
                            isChecked
                              ? "border-[#e1187d] bg-[#e1187d] text-white"
                              : "border-[#cbd5e1] bg-white"
                          }`}
                        >
                          {isChecked && (
                            <Check
                              className="h-2.5 w-2.5 stroke-[3]"
                              aria-hidden="true"
                            />
                          )}
                        </span>
                        <span>{option.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Bottom note & Learn about eSIM link */}
            <div className="mt-7 pt-2">
              <p className="text-[10.5px] leading-[1.5] text-[#64748b]">
                {sectionContent.disclaimer}
              </p>

              <div className="mt-3">
                <Link
                  href={sectionContent.learnMore.href}
                  className="inline-flex items-center gap-1 text-[11px] font-bold text-[#c81878] transition hover:underline"
                >
                  <span>{sectionContent.learnMore.label}</span>
                  <ChevronRight
                    className="h-3.5 w-3.5 shrink-0 stroke-[2.2]"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>
          </div>

          {/* Right dark checklist panel */}
          <div className="flex flex-col justify-between rounded-[24px] bg-[radial-gradient(ellipse_85%_65%_at_92%_10%,rgba(145,24,96,0.52)_0%,rgba(68,14,62,0.22)_50%,transparent_78%),linear-gradient(155deg,#07061e_0%,#0b0928_55%,#130b2e_100%)] p-6 text-white shadow-[0_14px_34px_rgba(12,7,28,0.22)] sm:p-7 lg:col-span-6">
            <div>
              <p className="text-[8.5px] font-extrabold uppercase tracking-[0.18em] text-[#f3a8cc]">
                {sectionContent.panel.eyebrow}
              </p>

              <h3 className="mt-1.5 text-[22px] font-extrabold tracking-[-0.02em] text-white">
                {sectionContent.panel.title}
              </h3>

              <p className="mt-1 text-[11px] leading-[1.5] text-white/65">
                {sectionContent.panel.subtitle}
              </p>

              {/* Checklist output box */}
              <div className="mt-5 min-h-[112px] rounded-2xl border border-white/15 bg-white/[0.04] p-4">
                {hasSelections ? (
                  <ul className="space-y-2.5 text-[11px] leading-[1.5] text-white/90">
                    {selectedModelItem && (
                      <li className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#f472b6]" />
                        <span>
                          <strong className="font-bold text-white">
                            Model ({selectedModelItem.label}):
                          </strong>{" "}
                          {selectedModelItem.checklistNote}
                        </span>
                      </li>
                    )}

                    {selectedNeedItems.map((need) => (
                      <li key={need.id} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#f472b6]" />
                        <span>
                          <strong className="font-bold text-white">
                            {need.label}:
                          </strong>{" "}
                          {need.checklistNote}
                        </span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className="flex h-[80px] items-center">
                    <p className="text-[11px] text-white/55">
                      {sectionContent.panel.emptyMessage}
                    </p>
                  </div>
                )}
              </div>

              <p className="mt-3 text-[10px] leading-[1.5] text-white/60">
                {sectionContent.panel.guideNote}
              </p>
            </div>

            {/* Magenta CTA button */}
            <div className="mt-6">
              <Link
                href={sectionContent.panel.ctaHref}
                className="inline-flex h-11 w-full items-center justify-center gap-1.5 rounded-lg bg-gradient-to-r from-[#e2187d] to-[#c91485] px-5 text-[12.5px] font-semibold text-white shadow-[0_8px_24px_rgba(226,24,125,0.45)] transition hover:brightness-110"
              >
                <span>{sectionContent.panel.ctaLabel}</span>
                <ChevronRight
                  className="h-3.5 w-3.5 shrink-0 stroke-[2.5]"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
