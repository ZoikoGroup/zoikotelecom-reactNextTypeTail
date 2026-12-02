"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

const sectionContent = {
  id: "compatibility-check",
  step: "02",
  eyebrow: "FIT MATCHER",
  headingPrefix: "What should ",
  headingAccent: "you check?",
  description:
    "Choose an accessory type to build a checklist. Nothing is saved or sent.",
  accessoryLabel: "Accessory type",
  deviceModelLabel: "Your device model",
  deviceModelHint: "(optional)",
  deviceModelPlaceholder: "e.g. the exact name in your phone’s settings",
  disclaimer:
    "Compatibility stays unknown until every detail is confirmed for your exact model.",
  panel: {
    eyebrow: "BEFORE YOU BUY",
    title: "Your checklist",
    subtitle: "Bring this when you ask us.",
    emptyMessage: "Choose an accessory type to see what to check.",
    guideNote:
      "A guide only — not confirmation that an accessory fits or is safe for your device.",
    ctaLabel: "Ask about accessories",
    ctaHref: "/contact?topic=accessories",
  },
} as const;

type AccessoryTypeId =
  | "charger"
  | "usb-c-cable"
  | "power-bank"
  | "case-protector"
  | "headphones";

interface AccessoryChecklistConfig {
  id: AccessoryTypeId;
  label: string;
  checks: readonly string[];
}

const accessoryTypes: readonly AccessoryChecklistConfig[] = [
  {
    id: "charger",
    label: "Charger",
    checks: [
      "Supported charging standards and USB Power Delivery profiles for your device.",
      "Rated wattage per port when one or multiple devices are plugged in.",
      "Mains plug region, safety markings, and genuine manufacturer/certified specs.",
    ],
  },
  {
    id: "usb-c-cable",
    label: "USB-C cable",
    checks: [
      "Maximum power/current rating (watts/amps) needed for your charger and device.",
      "Data transfer or video output specs if you need more than basic charging.",
      "Cable length and strain-relief build for your everyday setup.",
    ],
  },
  {
    id: "power-bank",
    label: "Power bank",
    checks: [
      "Capacity in mAh and nominal voltage (V) — and converted energy in Watt-hours (Wh).",
      "Input and output ratings on each port plus charging protocols supported.",
      "Airline carry-on battery rules before flying and physical condition before use.",
    ],
  },
  {
    id: "case-protector",
    label: "Case / protector",
    checks: [
      "Exact phone brand, model name, and generation/year variant.",
      "Cutouts for buttons, ports, cameras, and wireless charging or magnetic alignment.",
      "Screen or lens protector compatibility without lifting edges on a fitted case.",
    ],
  },
  {
    id: "headphones",
    label: "Headphones",
    checks: [
      "Connection method — Bluetooth version, wired connector, or adapter needed.",
      "Microphone, call controls, and any hearing-aid or accessibility features.",
      "Fit, comfort, and audio profiles suited to how you use them.",
    ],
  },
] as const;

export default function WhatShouldYouCheckSection() {
  const [selectedType, setSelectedType] = useState<AccessoryTypeId | null>(
    null,
  );
  const [deviceModel, setDeviceModel] = useState("");

  const activeAccessory = accessoryTypes.find(
    (item) => item.id === selectedType,
  );
  const trimmedModel = deviceModel.trim();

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

        {/* Two-column matcher card + dark checklist card */}
        <div className="mt-7 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
          {/* Left selector card */}
          <div className="flex flex-col justify-between rounded-[24px] border border-[#eceef6] bg-white p-6 shadow-[0_8px_24px_rgba(15,23,42,0.035)] sm:p-7 lg:col-span-7">
            <div>
              <p className="text-[11px] font-extrabold text-[#0c1438]">
                {sectionContent.accessoryLabel}
              </p>

              <div className="mt-3 flex flex-wrap items-center gap-2">
                {accessoryTypes.map((item) => {
                  const isSelected = selectedType === item.id;

                  return (
                    <button
                      key={item.id}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() =>
                        setSelectedType((prev) =>
                          prev === item.id ? null : item.id,
                        )
                      }
                      className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-[10.5px] font-bold transition ${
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
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Optional device model input */}
              <div className="mt-5">
                <label
                  htmlFor="accessory-device-model"
                  className="block text-[11px] font-extrabold text-[#0c1438]"
                >
                  {sectionContent.deviceModelLabel}{" "}
                  <span className="font-normal italic text-[#64748b]">
                    {sectionContent.deviceModelHint}
                  </span>
                </label>

                <input
                  id="accessory-device-model"
                  type="text"
                  value={deviceModel}
                  onChange={(e) => setDeviceModel(e.target.value)}
                  placeholder={sectionContent.deviceModelPlaceholder}
                  className="mt-2 h-10 w-full rounded-xl border border-[#e5e8f2] bg-white px-3.5 text-[11px] text-[#0c1438] placeholder:text-[#94a3b8] focus:border-[#c81878] focus:outline-none"
                />
              </div>
            </div>

            <p className="mt-6 text-[10px] leading-[1.5] text-[#64748b]">
              {sectionContent.disclaimer}
            </p>
          </div>

          {/* Right dark checklist panel */}
          <div className="flex flex-col justify-between rounded-[24px] bg-[radial-gradient(ellipse_85%_65%_at_92%_10%,rgba(145,24,96,0.52)_0%,rgba(68,14,62,0.22)_50%,transparent_78%),linear-gradient(155deg,#07061e_0%,#0b0928_55%,#130b2e_100%)] p-6 text-white shadow-[0_14px_34px_rgba(12,7,28,0.22)] sm:p-7 lg:col-span-5">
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

              {/* Checklist output box */}
              <div className="mt-4 min-h-[104px] rounded-2xl border border-white/15 bg-white/[0.04] p-4">
                {activeAccessory || trimmedModel ? (
                  <ul className="space-y-2 text-[10.5px] leading-[1.5] text-white/90">
                    {trimmedModel && (
                      <li className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#f472b6]" />
                        <span>
                          <strong className="font-bold text-white">
                            Device model:
                          </strong>{" "}
                          Confirm exact specs and fit for “{trimmedModel}”.
                        </span>
                      </li>
                    )}

                    {activeAccessory?.checks.map((checkItem) => (
                      <li key={checkItem} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#f472b6]" />
                        <span>{checkItem}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className="flex h-[72px] items-center">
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
