"use client";

import { useState } from "react";
import { Check, Lock } from "lucide-react";

const sectionContent = {
  id: "prepare-your-device",
  step: "02",
  eyebrow: "PREPARE YOUR DEVICE",
  headingPrefix: "Back up, sign out, ",
  headingAccent: "erase",
  description:
    "Do this before you hand over any device — for trade-in, sale or recycling.",
  panel: {
    eyebrow: "YOUR PROGRESS",
    title: "Ready to hand over?",
    completedTitle: "All steps checked — ready to hand over",
    subtitle: "Tick each step as you complete it. Nothing is saved or sent.",
    securityNotice:
      "Never share your account passwords with anyone receiving your device.",
  },
} as const;

type ChecklistStepId =
  | "back-up-your-data"
  | "sign-out-of-your-accounts"
  | "remove-activation-locks"
  | "sort-sim-esim-memory-card"
  | "securely-erase";

interface ChecklistStepItem {
  id: ChecklistStepId;
  title: string;
  description: string;
}

const checklistSteps: readonly ChecklistStepItem[] = [
  {
    id: "back-up-your-data",
    title: "Back up your data",
    description:
      "Back up photos, messages and files — then check you can restore them.",
  },
  {
    id: "sign-out-of-your-accounts",
    title: "Sign out of your accounts",
    description: "Sign out of cloud, app store and messaging accounts.",
  },
  {
    id: "remove-activation-locks",
    title: "Remove activation locks",
    description: "Turn off Find My / Find My Device and any activation lock.",
  },
  {
    id: "sort-sim-esim-memory-card",
    title: "Sort your SIM, eSIM & memory card",
    description:
      "Remove the SIM and memory card. Check how to move or remove an eSIM.",
  },
  {
    id: "securely-erase",
    title: "Securely erase",
    description: "Follow the maker’s reset instructions. This can’t be undone.",
  },
] as const;

export default function BackUpSignOutEraseSection() {
  const [completedIds, setCompletedIds] = useState<ChecklistStepId[]>([]);

  const toggleStep = (id: ChecklistStepId) => {
    setCompletedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const completedCount = completedIds.length;
  const totalCount = checklistSteps.length;
  const progressPercent = Math.round((completedCount / totalCount) * 100);
  const isAllComplete = completedCount === totalCount;

  return (
    <section
      id={sectionContent.id}
      className="w-full bg-[#faf1f6] px-4 py-14 sm:px-8 lg:px-12"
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

        {/* Two-column interactive checklist + dark progress card */}
        <div className="mt-7 grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
          {/* Left interactive checklist card */}
          <div className="rounded-[24px] border border-[#efe2ea] bg-white p-6 shadow-[0_8px_24px_rgba(15,23,42,0.03)] sm:p-8 lg:col-span-6">
            <ul className="space-y-5">
              {checklistSteps.map((step) => {
                const isChecked = completedIds.includes(step.id);

                return (
                  <li key={step.id}>
                    <button
                      type="button"
                      role="checkbox"
                      aria-checked={isChecked}
                      onClick={() => toggleStep(step.id)}
                      className="group flex w-full items-start gap-3.5 text-left"
                    >
                      <span
                        className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-[4px] border transition ${
                          isChecked
                            ? "border-[#e1187d] bg-[#e1187d] text-white"
                            : "border-[#cbd5e1] bg-white group-hover:border-[#94a3b8]"
                        }`}
                      >
                        {isChecked && (
                          <Check
                            className="h-3 w-3 stroke-[3]"
                            aria-hidden="true"
                          />
                        )}
                      </span>

                      <div>
                        <p
                          className={`text-[12.5px] font-extrabold leading-snug transition ${
                            isChecked
                              ? "text-[#9d175d] line-through opacity-80"
                              : "text-[#0c1438]"
                          }`}
                        >
                          {step.title}
                        </p>
                        <p className="mt-0.5 text-[10.5px] leading-[1.5] text-[#64748b]">
                          {step.description}
                        </p>
                      </div>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Right dark progress tracker card */}
          <div className="rounded-[24px] bg-[radial-gradient(ellipse_85%_65%_at_92%_10%,rgba(145,24,96,0.45)_0%,rgba(68,14,62,0.18)_50%,transparent_78%),linear-gradient(155deg,#13071d_0%,#190924_55%,#14081f_100%)] p-6 text-white shadow-[0_14px_34px_rgba(19,7,29,0.24)] sm:p-8 lg:col-span-6">
            <p className="text-[8.5px] font-extrabold uppercase tracking-[0.18em] text-[#f472b6]">
              {sectionContent.panel.eyebrow}
            </p>

            <h3 className="mt-1.5 text-[22px] font-extrabold tracking-[-0.02em] text-white">
              {isAllComplete
                ? sectionContent.panel.completedTitle
                : sectionContent.panel.title}
            </h3>

            {/* Progress bar */}
            <div
              role="progressbar"
              aria-valuenow={completedCount}
              aria-valuemin={0}
              aria-valuemax={totalCount}
              aria-label="Device preparation progress"
              className="mt-4 h-2 w-full overflow-hidden rounded-full bg-white/15"
            >
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#e2187d] to-[#f472b6] transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>

            {/* Progress counter */}
            <p className="mt-4 text-[28px] font-extrabold leading-none tracking-[-0.02em] text-white/85">
              {completedCount} of {totalCount}
            </p>

            <p className="mt-2.5 text-[10.5px] leading-[1.5] text-white/65">
              {sectionContent.panel.subtitle}
            </p>

            {/* Bottom security warning box */}
            <div className="mt-4 flex items-start gap-2.5 rounded-2xl border border-white/15 bg-white/[0.04] px-4 py-3.5">
              <Lock
                className="mt-0.5 h-3.5 w-3.5 shrink-0 stroke-[2.2] text-white/65"
                aria-hidden="true"
              />
              <p className="text-[10px] leading-[1.55] text-white/75">
                {sectionContent.panel.securityNotice}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
