"use client";

import { useMemo, useState } from "react";
import { Check } from "lucide-react";

const sectionContent = {
  id: "household-guide",
  step: "01",
  eyebrow: "HOUSEHOLD GUIDE",
  headingPrefix: "What could ",
  headingAccent: "your home need?",
  description: "Answer three quick questions. Nothing is saved or sent.",
  usersLabel: "How many people use the internet at home?",
  usersPlaceholder: "1–20",
  devicesLabel: "Roughly how many devices?",
  devicesOptional: "(optional)",
  devicesPlaceholder: "1–50, or leave blank if not sure",
  activitiesLabel: "What do you do online?",
  suggestionEyebrow: "SUGGESTION",
  suggestionHeading: "Speeds to explore",
  suggestionSubheading: "Based on what you’ve told us.",
  emptyTitle: "Tell us a little more",
  emptyDescription:
    "Add the number of people and at least one activity to see a suggestion.",
  disclaimer:
    "This is a guide to explore, not a recommendation or a guaranteed speed. Availability depends on your property.",
} as const;

type ActivityId =
  | "browsing-email"
  | "video-calls"
  | "hd-4k-streaming"
  | "large-downloads-uploads"
  | "gaming";

interface ActivityOption {
  id: ActivityId;
  label: string;
  weight: number;
}

const activityOptions: readonly ActivityOption[] = [
  { id: "browsing-email", label: "Browsing & email", weight: 1 },
  { id: "video-calls", label: "Video calls", weight: 2 },
  { id: "hd-4k-streaming", label: "HD/4K streaming", weight: 3 },
  {
    id: "large-downloads-uploads",
    label: "Large downloads or uploads",
    weight: 3,
  },
  { id: "gaming", label: "Gaming", weight: 2 },
] as const;

function getSpeedBandSuggestion(usersCount: number, selected: ActivityId[]) {
  const activityScore = selected.reduce((sum, id) => {
    const match = activityOptions.find((item) => item.id === id);
    return sum + (match ? match.weight : 0);
  }, 0);

  const combinedScore = usersCount * 2 + activityScore * 3;

  if (combinedScore <= 10) {
    return {
      title: "Around 70–150 Mbps to explore",
      detail:
        "Suited to lighter everyday browsing, occasional video calls, and standard streaming across a small household.",
    };
  }

  if (combinedScore <= 22) {
    return {
      title: "Around 150–500 Mbps to explore",
      detail:
        "Worth looking at if multiple people stream in HD/4K, join video calls, or transfer larger files concurrently.",
    };
  }

  return {
    title: "Around 500–900+ Mbps to explore",
    detail:
      "Useful starting range to check for busier households with heavy concurrent streaming, large uploads/downloads, and gaming.",
  };
}

export default function WhatCouldYourHomeNeedSection() {
  const [usersInput, setUsersInput] = useState<string>("");
  const [devicesInput, setDevicesInput] = useState<string>("");
  const [selectedActivities, setSelectedActivities] = useState<ActivityId[]>(
    [],
  );

  const toggleActivity = (id: ActivityId) => {
    setSelectedActivities((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const parsedUsers = useMemo(() => {
    const num = Number.parseInt(usersInput.trim(), 10);
    if (!Number.isFinite(num) || num < 1) return null;
    return Math.min(num, 20);
  }, [usersInput]);

  const parsedDevices = useMemo(() => {
    if (!devicesInput.trim()) return null;
    const num = Number.parseInt(devicesInput.trim(), 10);
    if (!Number.isFinite(num) || num < 1) return null;
    return Math.min(num, 50);
  }, [devicesInput]);

  const hasEnoughInput = parsedUsers !== null && selectedActivities.length > 0;

  const suggestion = useMemo(() => {
    if (!hasEnoughInput || parsedUsers === null) return null;
    return getSpeedBandSuggestion(parsedUsers, selectedActivities);
  }, [hasEnoughInput, parsedUsers, selectedActivities]);

  return (
    <section
      id={sectionContent.id}
      className="w-full bg-white px-4 py-14 sm:px-8 lg:px-12"
    >
      <div className="mx-auto max-w-[1120px]">
        {/* Section header */}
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

        {/* Two-column interactive guide */}
        <div className="mt-7 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
          {/* Left light questions card */}
          <div className="rounded-[28px] border border-[#eaecf4] bg-white p-6 shadow-[0_8px_24px_rgba(15,23,42,0.04)] sm:p-7 lg:col-span-7">
            <div className="space-y-5">
              {/* Question 1 */}
              <div>
                <label
                  htmlFor="home-users-count"
                  className="block text-[11.5px] font-extrabold text-[#0c1438]"
                >
                  {sectionContent.usersLabel}
                </label>
                <input
                  id="home-users-count"
                  type="number"
                  min={1}
                  max={20}
                  inputMode="numeric"
                  value={usersInput}
                  onChange={(e) => setUsersInput(e.target.value)}
                  placeholder={sectionContent.usersPlaceholder}
                  className="mt-2 h-11 w-full rounded-xl border border-[#e3e7f0] bg-white px-3.5 text-[12.5px] text-[#0c1438] placeholder:text-[#94a3b8] focus:border-[#b81d78] focus:outline-none"
                />
              </div>

              {/* Question 2 */}
              <div>
                <label
                  htmlFor="home-devices-count"
                  className="block text-[11.5px] font-extrabold text-[#0c1438]"
                >
                  {sectionContent.devicesLabel}{" "}
                  <span className="font-normal text-[#64748b]">
                    {sectionContent.devicesOptional}
                  </span>
                </label>
                <input
                  id="home-devices-count"
                  type="number"
                  min={1}
                  max={50}
                  inputMode="numeric"
                  value={devicesInput}
                  onChange={(e) => setDevicesInput(e.target.value)}
                  placeholder={sectionContent.devicesPlaceholder}
                  className="mt-2 h-11 w-full rounded-xl border border-[#e3e7f0] bg-white px-3.5 text-[12.5px] text-[#0c1438] placeholder:text-[#94a3b8] focus:border-[#b81d78] focus:outline-none"
                />
              </div>

              {/* Question 3 */}
              <div>
                <p className="text-[11.5px] font-extrabold text-[#0c1438]">
                  {sectionContent.activitiesLabel}
                </p>

                <div className="mt-2.5 flex flex-wrap gap-2.5">
                  {activityOptions.map((activity) => {
                    const checked = selectedActivities.includes(activity.id);

                    return (
                      <button
                        key={activity.id}
                        type="button"
                        role="checkbox"
                        aria-checked={checked}
                        onClick={() => toggleActivity(activity.id)}
                        className={`inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-[11px] font-bold transition ${
                          checked
                            ? "border-[#b81d78] bg-[#fdf2f8] text-[#0c1438]"
                            : "border-[#e3e7f0] bg-white text-[#1e293b] hover:border-[#cbd5e1]"
                        }`}
                      >
                        <span
                          className={`flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-[3px] border ${
                            checked
                              ? "border-[#b81d78] bg-[#b81d78] text-white"
                              : "border-[#cbd5e1] bg-white"
                          }`}
                          aria-hidden="true"
                        >
                          {checked && (
                            <Check className="h-2.5 w-2.5 stroke-[3]" />
                          )}
                        </span>
                        <span>{activity.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Right dark suggestion panel */}
          <div className="flex flex-col justify-between rounded-[28px] bg-[#0b061d] bg-[radial-gradient(ellipse_85%_65%_at_50%_0%,rgba(68,16,84,0.55)_0%,rgba(11,6,29,0)_72%),radial-gradient(ellipse_75%_65%_at_50%_100%,rgba(23,37,108,0.55)_0%,rgba(11,6,29,0)_72%)] p-6 text-white shadow-[0_14px_34px_rgba(15,23,42,0.12)] sm:p-7 lg:col-span-5">
            <div>
              <p className="text-[9.5px] font-extrabold uppercase tracking-[0.2em] text-[#e04892]">
                {sectionContent.suggestionEyebrow}
              </p>

              <h3 className="mt-2 text-[22px] font-extrabold leading-tight tracking-[-0.02em] text-white">
                {sectionContent.suggestionHeading}
              </h3>

              <p className="mt-1 text-[11.5px] text-white/65">
                {sectionContent.suggestionSubheading}
              </p>

              <div className="mt-6 rounded-2xl border border-white/15 bg-white/[0.05] px-5 py-4">
                {suggestion ? (
                  <div>
                    <p className="text-[13.5px] font-extrabold text-white">
                      {suggestion.title}
                    </p>
                    <p className="mt-1 text-[11px] leading-[1.55] text-white/75">
                      {suggestion.detail}
                    </p>
                    {parsedDevices !== null && (
                      <p className="mt-2 text-[10px] text-[#f3a8cc]">
                        Noted roughly {parsedDevices} connected{" "}
                        {parsedDevices === 1 ? "device" : "devices"}.
                      </p>
                    )}
                  </div>
                ) : (
                  <div>
                    <p className="text-[13px] font-extrabold text-white">
                      {sectionContent.emptyTitle}
                    </p>
                    <p className="mt-1 text-[11px] leading-[1.55] text-white/60">
                      {sectionContent.emptyDescription}
                    </p>
                  </div>
                )}
              </div>
            </div>

            <p className="mt-6 text-[10px] leading-[1.55] text-white/45">
              {sectionContent.disclaimer}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
