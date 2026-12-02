"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, ChevronRight } from "lucide-react";

const sectionContent = {
  id: "connectivity-helper",
  step: "03",
  eyebrow: "CONNECTIVITY HELPER",
  headingPrefix: "Which suits ",
  headingAccent: "you?",
  description:
    "Answer a few questions to see what to confirm. Nothing is saved or sent.",
  usageQuestion: "Where will you mostly use it?",
  hotspotQuestion: "Would you use your phone’s hotspot?",
  extrasQuestion: "Anything else?",
  extrasHint: "(choose any)",
  esimLink: {
    label: "How eSIM works",
    href: "/esim",
  },
  panel: {
    eyebrow: "WHAT TO CONFIRM",
    title: "Your tablet checklist",
    subtitle: "Bring this when you ask us.",
    emptyMessage: "Choose options on the left to see what to confirm.",
    guideNote:
      "A guide only — not confirmation that a tablet or plan will work.",
    ctaLabel: "Ask about a tablet",
    ctaHref: "/contact?topic=tablets",
  },
} as const;

type UsageOptionId = "home-wifi" | "out-and-about" | "mix";
type HotspotOptionId = "yes" | "no";
type ExtraOptionId = "esim" | "pen-keyboard" | "children-school" | "work";

interface SingleChoiceOption<T extends string> {
  id: T;
  label: string;
  checklistNote: string;
}

const usageOptions: readonly SingleChoiceOption<UsageOptionId>[] = [
  {
    id: "home-wifi",
    label: "At home / on Wi-Fi",
    checklistNote:
      "Wi-Fi-only model is usually suitable if you stay within home, school, or workplace Wi-Fi.",
  },
  {
    id: "out-and-about",
    label: "Out and about",
    checklistNote:
      "Wi-Fi + Cellular model lets you connect on the move — confirm 4G/5G band support and mobile data plan.",
  },
  {
    id: "mix",
    label: "A mix",
    checklistNote:
      "Compare a Wi-Fi + Cellular tablet against a Wi-Fi model paired with your phone’s hotspot.",
  },
] as const;

const hotspotOptions: readonly SingleChoiceOption<HotspotOptionId>[] = [
  {
    id: "yes",
    label: "Yes",
    checklistNote:
      "Check that your mobile plan allows tethering/personal hotspot and has enough data allowance.",
  },
  {
    id: "no",
    label: "No",
    checklistNote:
      "Without tethering, you will need a Wi-Fi + Cellular tablet and a separate data plan for mobile access.",
  },
] as const;

const extraOptions: readonly SingleChoiceOption<ExtraOptionId>[] = [
  {
    id: "esim",
    label: "eSIM",
    checklistNote:
      "Confirm the exact tablet model supports eSIM (not all cellular tablets include eSIM) and has an eligible plan.",
  },
  {
    id: "pen-keyboard",
    label: "Pen / keyboard",
    checklistNote:
      "Stylus and keyboard compatibility varies by exact model and generation — check before ordering accessories.",
  },
  {
    id: "children-school",
    label: "For children / school",
    checklistNote:
      "Confirm required school apps, operating system version, and parental control settings.",
  },
  {
    id: "work",
    label: "For work",
    checklistNote:
      "Confirm business MDM/device management support, security requirements, and team billing options.",
  },
] as const;

export default function WhichSuitsYouTabletSection() {
  const [selectedUsage, setSelectedUsage] = useState<UsageOptionId | null>(
    null,
  );
  const [selectedHotspot, setSelectedHotspot] =
    useState<HotspotOptionId | null>(null);
  const [selectedExtras, setSelectedExtras] = useState<ExtraOptionId[]>([]);

  const toggleExtra = (id: ExtraOptionId) => {
    setSelectedExtras((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const checklistItems: string[] = [];

  if (selectedUsage) {
    const match = usageOptions.find((opt) => opt.id === selectedUsage);
    if (match) checklistItems.push(match.checklistNote);
  }

  if (selectedHotspot) {
    const match = hotspotOptions.find((opt) => opt.id === selectedHotspot);
    if (match) checklistItems.push(match.checklistNote);
  }

  for (const extraId of selectedExtras) {
    const match = extraOptions.find((opt) => opt.id === extraId);
    if (match) checklistItems.push(match.checklistNote);
  }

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

        {/* Two-column interactive selector card + dark checklist panel */}
        <div className="mt-7 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
          {/* Left questionnaire card */}
          <div className="flex flex-col justify-between rounded-[24px] border border-[#e8ebf4] bg-white p-6 shadow-[0_8px_24px_rgba(15,23,42,0.03)] sm:p-7 lg:col-span-6">
            <div className="space-y-5">
              {/* Question 1: Where will you mostly use it? */}
              <div>
                <p className="text-[11px] font-extrabold text-[#0c1438]">
                  {sectionContent.usageQuestion}
                </p>

                <div className="mt-2.5 flex flex-wrap items-center gap-2">
                  {usageOptions.map((option) => {
                    const isSelected = selectedUsage === option.id;

                    return (
                      <button
                        key={option.id}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() =>
                          setSelectedUsage((prev) =>
                            prev === option.id ? null : option.id,
                          )
                        }
                        className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-[10.5px] font-bold transition ${
                          isSelected
                            ? "border-[#e1187d] bg-[#fdf2f8] text-[#9d175d]"
                            : "border-[#e5e8f2] bg-white text-[#0c1438] hover:border-[#cbd5e1]"
                        }`}
                      >
                        <span
                          className={`flex h-3 w-3 items-center justify-center rounded-full border ${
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

              {/* Question 2: Would you use your phone's hotspot? */}
              <div>
                <p className="text-[11px] font-extrabold text-[#0c1438]">
                  {sectionContent.hotspotQuestion}
                </p>

                <div className="mt-2.5 flex flex-wrap items-center gap-2">
                  {hotspotOptions.map((option) => {
                    const isSelected = selectedHotspot === option.id;

                    return (
                      <button
                        key={option.id}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() =>
                          setSelectedHotspot((prev) =>
                            prev === option.id ? null : option.id,
                          )
                        }
                        className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-[10.5px] font-bold transition ${
                          isSelected
                            ? "border-[#e1187d] bg-[#fdf2f8] text-[#9d175d]"
                            : "border-[#e5e8f2] bg-white text-[#0c1438] hover:border-[#cbd5e1]"
                        }`}
                      >
                        <span
                          className={`flex h-3 w-3 items-center justify-center rounded-full border ${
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

              {/* Question 3: Anything else? (choose any) */}
              <div>
                <p className="text-[11px] font-extrabold text-[#0c1438]">
                  {sectionContent.extrasQuestion}{" "}
                  <span className="font-normal italic text-[#64748b]">
                    {sectionContent.extrasHint}
                  </span>
                </p>

                <div className="mt-2.5 flex flex-wrap items-center gap-2">
                  {extraOptions.map((option) => {
                    const isSelected = selectedExtras.includes(option.id);

                    return (
                      <button
                        key={option.id}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => toggleExtra(option.id)}
                        className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-[10.5px] font-bold transition ${
                          isSelected
                            ? "border-[#e1187d] bg-[#fdf2f8] text-[#9d175d]"
                            : "border-[#e5e8f2] bg-white text-[#0c1438] hover:border-[#cbd5e1]"
                        }`}
                      >
                        <span
                          className={`flex h-3 w-3 items-center justify-center rounded-[3px] border ${
                            isSelected
                              ? "border-[#e1187d] bg-[#e1187d] text-white"
                              : "border-[#cbd5e1] bg-white"
                          }`}
                        >
                          {isSelected && (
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

            {/* Bottom link: How eSIM works */}
            <div className="mt-5">
              <Link
                href={sectionContent.esimLink.href}
                className="inline-flex items-center gap-1 text-[10.5px] font-bold text-[#c81878] transition hover:underline"
              >
                <span>{sectionContent.esimLink.label}</span>
                <ChevronRight
                  className="h-3 w-3 shrink-0 stroke-[2.4]"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>

          {/* Right dark checklist panel */}
          <div className="flex flex-col justify-between rounded-[24px] bg-[radial-gradient(ellipse_85%_65%_at_92%_10%,rgba(145,24,96,0.52)_0%,rgba(68,14,62,0.22)_50%,transparent_78%),linear-gradient(155deg,#07061e_0%,#0b0928_55%,#130b2e_100%)] p-6 text-white shadow-[0_14px_34px_rgba(12,7,28,0.22)] sm:p-7 lg:col-span-6">
            <div>
              <p className="text-[8px] font-extrabold uppercase tracking-[0.18em] text-[#f3a8cc]">
                {sectionContent.panel.eyebrow}
              </p>

              <h3 className="mt-1 text-[21px] font-extrabold tracking-[-0.02em] text-white">
                {sectionContent.panel.title}
              </h3>

              <p className="mt-0.5 text-[10.5px] text-white/65">
                {sectionContent.panel.subtitle}
              </p>

              {/* Dashed checklist box */}
              <div className="mt-4 min-h-[76px] rounded-2xl border border-dashed border-white/20 bg-white/[0.03] px-4 py-3.5">
                {checklistItems.length > 0 ? (
                  <ul className="space-y-2 text-[10.5px] leading-[1.5] text-white/90">
                    {checklistItems.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#f472b6]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className="flex h-[46px] items-center">
                    <p className="text-[10.5px] text-white/55">
                      {sectionContent.panel.emptyMessage}
                    </p>
                  </div>
                )}
              </div>

              <p className="mt-3 text-[9.5px] leading-[1.45] text-white/60">
                {sectionContent.panel.guideNote}
              </p>
            </div>

            <div className="mt-5">
              <Link
                href={sectionContent.panel.ctaHref}
                className="inline-flex h-11 w-full items-center justify-center gap-1.5 rounded-lg bg-gradient-to-r from-[#e2187d] to-[#c91485] px-5 text-[12px] font-semibold text-white shadow-[0_8px_24px_rgba(226,24,125,0.45)] transition hover:brightness-110"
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
