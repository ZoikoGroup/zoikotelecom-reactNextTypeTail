"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

const sectionContent = {
  id: "line-and-voice-check",
  step: "02",
  eyebrow: "LINE & VOICE CHECK",
  headingPrefix: "What does ",
  headingAccent: "your line need?",
  description:
    "Answer four questions to see what to confirm. Nothing is saved or sent.",
  lineTypeQuestion: "What type of broadband line?",
  voiceAlarmQuestion: "Phone or alarm on the line?",
  ownRouterQuestion: "Using your own router?",
  homeSizeQuestion: "Home size",
  aboutFibreLink: {
    label: "About full fibre",
    href: "/broadband/full-fibre",
  },
  panel: {
    eyebrow: "WHAT TO CONFIRM",
    title: "Your equipment checklist",
    subtitle: "Bring this when you ask us.",
    emptyMessage: "Choose options on the left to see what to confirm.",
    guideNote: "A guide only — your service and address decide the equipment.",
    ctaLabel: "Ask about your line",
    ctaHref: "/contact?topic=routers-line-check",
  },
} as const;

type LineTypeId = "full-fibre" | "part-fibre-sogea" | "not-sure";
type VoiceAlarmId = "home-phone" | "telecare-alarm" | "neither";
type OwnRouterId = "yes" | "no";
type HomeSizeId = "flat-small" | "larger-multi-floor";

interface SingleChoiceOption<T extends string> {
  id: T;
  label: string;
  checklistNote: string;
}

const lineTypeOptions: readonly SingleChoiceOption<LineTypeId>[] = [
  {
    id: "full-fibre",
    label: "Full fibre",
    checklistNote:
      "Confirm ONT placement inside the property and whether a separate router or combined hub is provided.",
  },
  {
    id: "part-fibre-sogea",
    label: "Part fibre / SOGEA",
    checklistNote:
      "Confirm whether a modem/gateway or compatible router is needed for your line setup.",
  },
  {
    id: "not-sure",
    label: "Not sure",
    checklistNote:
      "Check your current line type and address availability before choosing or configuring equipment.",
  },
] as const;

const voiceAlarmOptions: readonly SingleChoiceOption<VoiceAlarmId>[] = [
  {
    id: "home-phone",
    label: "Home phone",
    checklistNote:
      "Confirm how home phone calls connect (e.g., via router/ATA port or digital voice adapter) and keep handset location in mind.",
  },
  {
    id: "telecare-alarm",
    label: "Telecare / alarm",
    checklistNote:
      "Confirm compatibility and backup power/line requirements for any telecare, pendant, or security alarm before making changes.",
  },
  {
    id: "neither",
    label: "Neither",
    checklistNote:
      "No voice or alarm line to route — focus on line termination, router placement, and coverage.",
  },
] as const;

const ownRouterOptions: readonly SingleChoiceOption<OwnRouterId>[] = [
  {
    id: "yes",
    label: "Yes",
    checklistNote:
      "Check WAN/PPP/VLAN or connection settings, Wi-Fi standards, and whether a separate modem/ONT is required.",
  },
  {
    id: "no",
    label: "No",
    checklistNote:
      "Confirm what router or combined hub is included with the service and whether any setup fees or return terms apply.",
  },
] as const;

const homeSizeOptions: readonly SingleChoiceOption<HomeSizeId>[] = [
  {
    id: "flat-small",
    label: "Flat / small",
    checklistNote:
      "A single central router/hub may be enough — watch out for thick walls, metal doors, or signal dead spots.",
  },
  {
    id: "larger-multi-floor",
    label: "Larger / multi-floor",
    checklistNote:
      "Consider router placement and whether optional mesh Wi-Fi points are needed to reach distant rooms or floors.",
  },
] as const;

export default function WhatDoesYourLineNeedSection() {
  const [selectedLineType, setSelectedLineType] = useState<LineTypeId | null>(
    null,
  );
  const [selectedVoiceAlarm, setSelectedVoiceAlarm] =
    useState<VoiceAlarmId | null>(null);
  const [selectedOwnRouter, setSelectedOwnRouter] =
    useState<OwnRouterId | null>(null);
  const [selectedHomeSize, setSelectedHomeSize] = useState<HomeSizeId | null>(
    null,
  );

  const checklistItems: string[] = [];

  if (selectedLineType) {
    const match = lineTypeOptions.find((opt) => opt.id === selectedLineType);
    if (match) checklistItems.push(match.checklistNote);
  }

  if (selectedVoiceAlarm) {
    const match = voiceAlarmOptions.find(
      (opt) => opt.id === selectedVoiceAlarm,
    );
    if (match) checklistItems.push(match.checklistNote);
  }

  if (selectedOwnRouter) {
    const match = ownRouterOptions.find((opt) => opt.id === selectedOwnRouter);
    if (match) checklistItems.push(match.checklistNote);
  }

  if (selectedHomeSize) {
    const match = homeSizeOptions.find((opt) => opt.id === selectedHomeSize);
    if (match) checklistItems.push(match.checklistNote);
  }

  return (
    <section
      id={sectionContent.id}
      className="w-full bg-[#faf6f4] px-4 py-14 sm:px-8 lg:px-12"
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
              {/* Question 1: What type of broadband line? */}
              <div>
                <p className="text-[11px] font-extrabold text-[#0c1438]">
                  {sectionContent.lineTypeQuestion}
                </p>

                <div className="mt-2.5 flex flex-wrap items-center gap-2">
                  {lineTypeOptions.map((option) => {
                    const isSelected = selectedLineType === option.id;

                    return (
                      <button
                        key={option.id}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() =>
                          setSelectedLineType((prev) =>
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

              {/* Question 2: Phone or alarm on the line? */}
              <div>
                <p className="text-[11px] font-extrabold text-[#0c1438]">
                  {sectionContent.voiceAlarmQuestion}
                </p>

                <div className="mt-2.5 flex flex-wrap items-center gap-2">
                  {voiceAlarmOptions.map((option) => {
                    const isSelected = selectedVoiceAlarm === option.id;

                    return (
                      <button
                        key={option.id}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() =>
                          setSelectedVoiceAlarm((prev) =>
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

              {/* Question 3: Using your own router? */}
              <div>
                <p className="text-[11px] font-extrabold text-[#0c1438]">
                  {sectionContent.ownRouterQuestion}
                </p>

                <div className="mt-2.5 flex flex-wrap items-center gap-2">
                  {ownRouterOptions.map((option) => {
                    const isSelected = selectedOwnRouter === option.id;

                    return (
                      <button
                        key={option.id}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() =>
                          setSelectedOwnRouter((prev) =>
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

              {/* Question 4: Home size */}
              <div>
                <p className="text-[11px] font-extrabold text-[#0c1438]">
                  {sectionContent.homeSizeQuestion}
                </p>

                <div className="mt-2.5 flex flex-wrap items-center gap-2">
                  {homeSizeOptions.map((option) => {
                    const isSelected = selectedHomeSize === option.id;

                    return (
                      <button
                        key={option.id}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() =>
                          setSelectedHomeSize((prev) =>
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
            </div>

            {/* Bottom link: About full fibre */}
            <div className="mt-5">
              <Link
                href={sectionContent.aboutFibreLink.href}
                className="inline-flex items-center gap-1 text-[10.5px] font-bold text-[#c81878] transition hover:underline"
              >
                <span>{sectionContent.aboutFibreLink.label}</span>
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
