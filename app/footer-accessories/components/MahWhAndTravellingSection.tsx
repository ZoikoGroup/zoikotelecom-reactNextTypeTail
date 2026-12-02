"use client";

import { useState } from "react";
import { Check } from "lucide-react";

const sectionContent = {
  id: "power-banks",
  step: "04",
  eyebrow: "POWER BANKS",
  headingPrefix: "MAh, WH ",
  headingAccent: "& travelling",
  description:
    "Watt-hours depend on battery voltage, so mAh alone doesn’t tell the whole story.",
  calculatorTitle: "Watt-hour calculator",
  capacityLabel: "Capacity (mAh)",
  capacityPlaceholder: "e.g. 10000",
  voltageLabel: "Voltage (V)",
  voltagePlaceholder: "e.g. 3.7",
  defaultResultPrompt: "Enter the capacity and voltage from the label.",
} as const;

interface PowerBankChecklistItem {
  id:
    | "input-output-ratings"
    | "battery-safety-notices"
    | "airline-rules"
    | "damaged-batteries";
  text: string;
}

const powerBankChecklist: readonly PowerBankChecklistItem[] = [
  {
    id: "input-output-ratings",
    text: "Look for input and output ratings on each port",
  },
  {
    id: "battery-safety-notices",
    text: "Read battery safety notices",
  },
  {
    id: "airline-rules",
    text: "Airlines set their own rules — check before you fly",
  },
  {
    id: "damaged-batteries",
    text: "Damaged or swollen batteries shouldn’t be used",
  },
] as const;

export default function MahWhAndTravellingSection() {
  const [capacityMah, setCapacityMah] = useState("");
  const [voltageV, setVoltageV] = useState("");

  const parsedMah = Number.parseFloat(capacityMah);
  const parsedVoltage = Number.parseFloat(voltageV);
  const hasValidInputs =
    Number.isFinite(parsedMah) &&
    parsedMah > 0 &&
    Number.isFinite(parsedVoltage) &&
    parsedVoltage > 0;

  const wattHours = hasValidInputs ? (parsedMah * parsedVoltage) / 1000 : null;

  return (
    <section
      id={sectionContent.id}
      className="w-full bg-[#faf6f4] px-4 py-14 sm:px-8 lg:px-12"
    >
      <div className="mx-auto max-w-[1120px]">
        <div className="grid grid-cols-1 items-center gap-9 lg:grid-cols-12 lg:gap-10">
          {/* Left column: step, heading & battery checklist */}
          <div className="lg:col-span-5">
            <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em]">
              <span className="italic text-[#e093b9]">
                {sectionContent.step}
              </span>
              <span className="text-[#9d175d]">{sectionContent.eyebrow}</span>
            </p>

            <h2 className="mt-2.5 text-3xl font-extrabold tracking-[-0.025em] text-[#0c1438] sm:text-[36px]">
              {sectionContent.headingPrefix}
              <span className="text-[#b81d78]">
                {sectionContent.headingAccent}
              </span>
            </h2>

            <p className="mt-2 text-[12px] leading-[1.55] text-[#4b5563]">
              {sectionContent.description}
            </p>

            <ul className="mt-4 space-y-2.5">
              {powerBankChecklist.map((item) => (
                <li
                  key={item.id}
                  className="flex items-start gap-2.5 text-[11.5px] font-medium leading-[1.45] text-[#334155]"
                >
                  <Check
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 stroke-[2.5] text-[#e1187d]"
                    aria-hidden="true"
                  />
                  <span>{item.text}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right column: Watt-hour calculator card */}
          <div className="lg:col-span-7">
            <div className="rounded-[24px] border border-[#eceef6] bg-white p-6 shadow-[0_10px_28px_rgba(15,23,42,0.04)] sm:p-7">
              <h3 className="text-[15.5px] font-extrabold tracking-[-0.015em] text-[#0c1438]">
                {sectionContent.calculatorTitle}
              </h3>

              {/* Formula header row */}
              <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                <div className="flex-1 min-w-[82px] rounded-2xl border border-[#eef0f7] bg-[#f6f7fb] px-3 py-2.5 text-center">
                  <p className="text-[7px] font-extrabold uppercase tracking-[0.14em] text-[#64748b]">
                    CAPACITY
                  </p>
                  <p className="mt-0.5 text-[14px] font-extrabold text-[#0c1438]">
                    mAh
                  </p>
                </div>

                <span className="text-[11px] font-bold text-[#64748b]">×</span>

                <div className="flex-1 min-w-[82px] rounded-2xl border border-[#eef0f7] bg-[#f6f7fb] px-3 py-2.5 text-center">
                  <p className="text-[7px] font-extrabold uppercase tracking-[0.14em] text-[#64748b]">
                    VOLTAGE
                  </p>
                  <p className="mt-0.5 text-[14px] font-extrabold text-[#0c1438]">
                    V
                  </p>
                </div>

                <span className="text-[10.5px] font-bold text-[#64748b]">
                  ÷ 1000 =
                </span>

                <div className="flex-1 min-w-[82px] rounded-2xl border border-[#f5d0e6] bg-[#fdf2f8] px-3 py-2.5 text-center">
                  <p className="text-[7px] font-extrabold uppercase tracking-[0.14em] text-[#b81d78]">
                    ENERGY
                  </p>
                  <p className="mt-0.5 text-[14px] font-extrabold text-[#9d175d]">
                    Wh
                  </p>
                </div>
              </div>

              {/* Inputs */}
              <div className="mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="wh-capacity-mah"
                    className="block text-[10px] font-extrabold text-[#0c1438]"
                  >
                    {sectionContent.capacityLabel}
                  </label>
                  <input
                    id="wh-capacity-mah"
                    type="number"
                    inputMode="decimal"
                    min="0"
                    step="any"
                    value={capacityMah}
                    onChange={(e) => setCapacityMah(e.target.value)}
                    placeholder={sectionContent.capacityPlaceholder}
                    className="mt-1.5 h-10 w-full rounded-xl border border-[#e5e8f2] bg-white px-3.5 text-[11px] text-[#0c1438] placeholder:text-[#94a3b8] focus:border-[#c81878] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="wh-voltage-v"
                    className="block text-[10px] font-extrabold text-[#0c1438]"
                  >
                    {sectionContent.voltageLabel}
                  </label>
                  <input
                    id="wh-voltage-v"
                    type="number"
                    inputMode="decimal"
                    min="0"
                    step="any"
                    value={voltageV}
                    onChange={(e) => setVoltageV(e.target.value)}
                    placeholder={sectionContent.voltagePlaceholder}
                    className="mt-1.5 h-10 w-full rounded-xl border border-[#e5e8f2] bg-white px-3.5 text-[11px] text-[#0c1438] placeholder:text-[#94a3b8] focus:border-[#c81878] focus:outline-none"
                  />
                </div>
              </div>

              {/* Dark navy result bar */}
              <div className="mt-4 flex min-h-[48px] items-center rounded-xl bg-[#070624] px-4 py-2.5 text-white">
                {wattHours !== null ? (
                  <p className="text-[11px] font-semibold text-white">
                    <span className="font-extrabold text-[#f472b6]">
                      — {wattHours.toFixed(2).replace(/\.00$/, "")} Wh
                    </span>{" "}
                    <span className="text-white/75">
                      calculated from {parsedMah} mAh × {parsedVoltage} V ÷ 1000
                      (check airline limits before flying).
                    </span>
                  </p>
                ) : (
                  <p className="text-[10px] text-white/75">
                    <span className="font-extrabold text-white">— Wh</span>{" "}
                    <span>{sectionContent.defaultResultPrompt}</span>
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
