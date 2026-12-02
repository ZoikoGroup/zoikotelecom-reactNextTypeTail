"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Check, ChevronRight, Info } from "lucide-react";

/* -------------------------------------------------------------------------- */
/* Section 01: Start with how you’ll use it                                   */
/* -------------------------------------------------------------------------- */

const useCaseSectionContent = {
  id: "start-with-how-youll-use-it",
  step: "01",
  eyebrow: "WHO IT’S FOR",
  headingPrefix: "Start with ",
  headingAccent: "how you’ll use it",
  description: "Illustrative needs — not stocked products.",
  notice:
    "Our online laptop shop isn’t live yet, so we don’t show brands, models, stock or prices here. Use this page to work out what you need, then ask us what’s available.",
} as const;

interface LaptopUseCaseCardItem {
  id: "everyday-and-home" | "work-and-teams" | "study-and-learning";
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  alt: string;
}

const laptopUseCaseCards: readonly LaptopUseCaseCardItem[] = [
  {
    id: "everyday-and-home",
    eyebrow: "PERSONAL",
    title: "Everyday & home",
    description: "Browsing, calls, streaming and family admin.",
    image: "/Images/laptops/2.png",
    alt: "Laptop on a warm wooden desk beside a glowing desk lamp in a home workspace",
  },
  {
    id: "work-and-teams",
    eyebrow: "BUSINESS",
    title: "Work & teams",
    description: "Field work, office use and managed devices.",
    image: "/Images/laptops/3.png",
    alt: "Team members working at desks with laptops in an open modern office",
  },
  {
    id: "study-and-learning",
    eyebrow: "EDUCATION",
    title: "Study & learning",
    description: "Course software, portability and battery.",
    image: "/Images/laptops/4.png",
    alt: "Students collaborating with a laptop in front of bookshelves",
  },
] as const;

/* -------------------------------------------------------------------------- */
/* Section 02: What should you compare? (Spec Finder)                         */
/* -------------------------------------------------------------------------- */

const specFinderContent = {
  id: "spec-matcher",
  step: "02",
  eyebrow: "SPEC FINDER",
  headingPrefix: "What should ",
  headingAccent: "you compare?",
  description:
    "Pick how you’ll use it and what matters most. Nothing is saved or sent.",
  audienceQuestion: "Who is it for?",
  mainUseQuestion: "Main use",
  mattersMostQuestion: "What matters most?",
  mattersMostHint: "(choose any)",
  disclaimer:
    "A guide to what to compare — not a recommendation of any brand or model.",
  panel: {
    eyebrow: "YOUR SPEC CHECKLIST",
    title: "What to compare",
    subtitle: "Bring this when you ask us.",
    emptyMessage: "Choose options on the left to see what to compare.",
    footerNote: "Every detail must be confirmed for the exact model.",
    ctaLabel: "Ask about a laptop",
    ctaHref: "/contact?topic=laptops",
  },
} as const;

type AudienceOptionId = "personal" | "business" | "education";
type MainUseOptionId = "everyday" | "study" | "creative-work" | "on-the-move";
type PriorityOptionId =
  | "light-to-carry"
  | "battery-life"
  | "ports"
  | "accessibility"
  | "mobile-data-esim";

interface ChoiceOption<T extends string> {
  id: T;
  label: string;
  compareNote: string;
}

const audienceOptions: readonly ChoiceOption<AudienceOptionId>[] = [
  {
    id: "personal",
    label: "Personal",
    compareNote:
      "Check operating system familiarity, storage size, and everyday comfort for home use.",
  },
  {
    id: "business",
    label: "Business",
    compareNote:
      "Confirm business OS edition, security/management needs, support terms, and team rollout.",
  },
  {
    id: "education",
    label: "Education",
    compareNote:
      "Verify compatibility with required course software, exam tools, and campus Wi-Fi/port needs.",
  },
] as const;

const mainUseOptions: readonly ChoiceOption<MainUseOptionId>[] = [
  {
    id: "everyday",
    label: "Everyday",
    compareNote:
      "Balanced processor, sufficient RAM for multitasking, and a clear, comfortable display.",
  },
  {
    id: "study",
    label: "Study",
    compareNote:
      "Reliable battery life for lectures/library sessions, lightweight chassis, and note-taking/app support.",
  },
  {
    id: "creative-work",
    label: "Creative work",
    compareNote:
      "Higher RAM, capable graphics/processor performance, colour accuracy, and fast storage.",
  },
  {
    id: "on-the-move",
    label: "On the move",
    compareNote:
      "Low weight, sturdy build, strong battery runtime, and fast wake/connectivity.",
  },
] as const;

const priorityOptions: readonly ChoiceOption<PriorityOptionId>[] = [
  {
    id: "light-to-carry",
    label: "Light to carry",
    compareNote:
      "Compare weight and thickness — lighter thin-and-light models may trade off ports or cooling.",
  },
  {
    id: "battery-life",
    label: "Battery life",
    compareNote:
      "Look beyond headline hours — check real-world workload impact and USB-C charging support.",
  },
  {
    id: "ports",
    label: "Ports",
    compareNote:
      "Check exact USB-C/Thunderbolt, USB-A, HDMI, SD card, or headphone ports so you know what needs an adapter.",
  },
  {
    id: "accessibility",
    label: "Accessibility",
    compareNote:
      "Confirm screen scaling/contrast, keyboard layout/feel, audio support, and assistive features.",
  },
  {
    id: "mobile-data-esim",
    label: "Mobile data / eSIM",
    compareNote:
      "Confirm built-in cellular/eSIM support on the exact configuration or plan for phone hotspot tethering.",
  },
] as const;

export default function StartWithHowYoullUseLaptopAndSpecFinder() {
  const [selectedAudience, setSelectedAudience] =
    useState<AudienceOptionId | null>(null);
  const [selectedMainUse, setSelectedMainUse] =
    useState<MainUseOptionId | null>(null);
  const [selectedPriorities, setSelectedPriorities] = useState<
    PriorityOptionId[]
  >([]);

  const togglePriority = (id: PriorityOptionId) => {
    setSelectedPriorities((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const checklistItems: string[] = [];

  if (selectedAudience) {
    const match = audienceOptions.find((opt) => opt.id === selectedAudience);
    if (match) checklistItems.push(match.compareNote);
  }

  if (selectedMainUse) {
    const match = mainUseOptions.find((opt) => opt.id === selectedMainUse);
    if (match) checklistItems.push(match.compareNote);
  }

  for (const priorityId of selectedPriorities) {
    const match = priorityOptions.find((opt) => opt.id === priorityId);
    if (match) checklistItems.push(match.compareNote);
  }

  return (
    <div className="w-full">
      {/* Section 01: Start with how you'll use it (White background) */}
      <section
        id={useCaseSectionContent.id}
        className="w-full bg-white px-4 pb-12 sm:px-8 lg:px-12"
      >
        <div className="mx-auto max-w-[1120px]">
          {/* Top amber notice bar */}
          <div className="flex items-center gap-3 rounded-2xl border border-[#f2dec0] bg-[#fcf2e2] px-4 py-3 sm:px-5">
            <Info
              className="h-4 w-4 shrink-0 stroke-[2.2] text-[#8a5314]"
              aria-hidden="true"
            />
            <p className="text-[11px] font-medium leading-[1.5] text-[#5c3d16]">
              {useCaseSectionContent.notice}
            </p>
          </div>

          {/* Centered section header */}
          <div className="mt-9 text-center">
            <p className="flex items-center justify-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em]">
              <span className="italic text-[#e093b9]">
                {useCaseSectionContent.step}
              </span>
              <span className="text-[#9d175d]">
                {useCaseSectionContent.eyebrow}
              </span>
            </p>

            <h2 className="mt-2.5 text-3xl font-extrabold tracking-[-0.025em] text-[#0c1438] sm:text-[36px]">
              {useCaseSectionContent.headingPrefix}
              <span className="text-[#b81d78]">
                {useCaseSectionContent.headingAccent}
              </span>
            </h2>

            <p className="mt-1.5 text-[12px] leading-[1.55] text-[#4b5563]">
              {useCaseSectionContent.description}
            </p>
          </div>

          {/* Three-column image overlay cards */}
          <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-3">
            {laptopUseCaseCards.map((card) => (
              <article
                key={card.id}
                className="group relative flex min-h-[215px] flex-col justify-end overflow-hidden rounded-[24px] bg-[#141129] p-6 text-white shadow-[0_12px_28px_rgba(15,23,42,0.12)]"
              >
                <Image
                  src={card.image}
                  alt={card.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover object-center transition duration-300 group-hover:scale-[1.02]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#09081c]/90 via-[#13102b]/45 to-transparent" />

                <div className="relative z-10">
                  <p className="text-[8.5px] font-extrabold uppercase tracking-[0.16em] text-[#f472b6]">
                    {card.eyebrow}
                  </p>

                  <h3 className="mt-1 text-[16px] font-extrabold leading-snug tracking-[-0.015em] text-white">
                    {card.title}
                  </h3>

                  <p className="mt-1 text-[10.5px] leading-[1.5] text-white/75">
                    {card.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 02: What should you compare? (Warm cream #faf6f4 background) */}
      <section
        id={specFinderContent.id}
        className="w-full bg-[#faf6f4] px-4 py-14 sm:px-8 lg:px-12"
      >
        <div className="mx-auto max-w-[1120px]">
          {/* Left-aligned section header */}
          <div>
            <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em]">
              <span className="italic text-[#e093b9]">
                {specFinderContent.step}
              </span>
              <span className="text-[#9d175d]">
                {specFinderContent.eyebrow}
              </span>
            </p>

            <h2 className="mt-2.5 text-3xl font-extrabold tracking-[-0.025em] text-[#0c1438] sm:text-[36px]">
              {specFinderContent.headingPrefix}
              <span className="text-[#b81d78]">
                {specFinderContent.headingAccent}
              </span>
            </h2>

            <p className="mt-1.5 text-[12px] leading-[1.55] text-[#4b5563]">
              {specFinderContent.description}
            </p>
          </div>

          {/* Two-column interactive spec finder + dark checklist panel */}
          <div className="mt-7 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
            {/* Left selector card */}
            <div className="flex flex-col justify-between rounded-[24px] border border-[#e8ebf4] bg-white p-6 shadow-[0_8px_24px_rgba(15,23,42,0.03)] sm:p-7 lg:col-span-6">
              <div className="space-y-5">
                {/* Who is it for? */}
                <div>
                  <p className="text-[11px] font-extrabold text-[#0c1438]">
                    {specFinderContent.audienceQuestion}
                  </p>

                  <div className="mt-2.5 flex flex-wrap items-center gap-2">
                    {audienceOptions.map((option) => {
                      const isSelected = selectedAudience === option.id;

                      return (
                        <button
                          key={option.id}
                          type="button"
                          aria-pressed={isSelected}
                          onClick={() =>
                            setSelectedAudience((prev) =>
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

                {/* Main use */}
                <div>
                  <p className="text-[11px] font-extrabold text-[#0c1438]">
                    {specFinderContent.mainUseQuestion}
                  </p>

                  <div className="mt-2.5 flex flex-wrap items-center gap-2">
                    {mainUseOptions.map((option) => {
                      const isSelected = selectedMainUse === option.id;

                      return (
                        <button
                          key={option.id}
                          type="button"
                          aria-pressed={isSelected}
                          onClick={() =>
                            setSelectedMainUse((prev) =>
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

                {/* What matters most? (choose any) */}
                <div>
                  <p className="text-[11px] font-extrabold text-[#0c1438]">
                    {specFinderContent.mattersMostQuestion}{" "}
                    <span className="font-normal italic text-[#64748b]">
                      {specFinderContent.mattersMostHint}
                    </span>
                  </p>

                  <div className="mt-2.5 flex flex-wrap items-center gap-2">
                    {priorityOptions.map((option) => {
                      const isSelected = selectedPriorities.includes(option.id);

                      return (
                        <button
                          key={option.id}
                          type="button"
                          aria-pressed={isSelected}
                          onClick={() => togglePriority(option.id)}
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

              <p className="mt-5 text-[9.5px] italic text-[#64748b]">
                {specFinderContent.disclaimer}
              </p>
            </div>

            {/* Right dark checklist panel */}
            <div className="flex flex-col justify-between rounded-[24px] bg-[radial-gradient(ellipse_85%_65%_at_92%_10%,rgba(145,24,96,0.52)_0%,rgba(68,14,62,0.22)_50%,transparent_78%),linear-gradient(155deg,#07061e_0%,#0b0928_55%,#130b2e_100%)] p-6 text-white shadow-[0_14px_34px_rgba(12,7,28,0.22)] sm:p-7 lg:col-span-6">
              <div>
                <p className="text-[8px] font-extrabold uppercase tracking-[0.18em] text-[#f3a8cc]">
                  {specFinderContent.panel.eyebrow}
                </p>

                <h3 className="mt-1 text-[21px] font-extrabold tracking-[-0.02em] text-white">
                  {specFinderContent.panel.title}
                </h3>

                <p className="mt-0.5 text-[10.5px] text-white/65">
                  {specFinderContent.panel.subtitle}
                </p>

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
                        {specFinderContent.panel.emptyMessage}
                      </p>
                    </div>
                  )}
                </div>

                <p className="mt-3 text-[9.5px] leading-[1.45] text-white/60">
                  {specFinderContent.panel.footerNote}
                </p>
              </div>

              <div className="mt-5">
                <Link
                  href={specFinderContent.panel.ctaHref}
                  className="inline-flex h-11 w-full items-center justify-center gap-1.5 rounded-lg bg-gradient-to-r from-[#e2187d] to-[#c91485] px-5 text-[12px] font-semibold text-white shadow-[0_8px_24px_rgba(226,24,125,0.45)] transition hover:brightness-110"
                >
                  <span>{specFinderContent.panel.ctaLabel}</span>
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
    </div>
  );
}
