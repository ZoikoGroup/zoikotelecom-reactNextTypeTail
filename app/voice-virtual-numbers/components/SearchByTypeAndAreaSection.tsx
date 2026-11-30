"use client";

import { useState } from "react";
import { Check } from "lucide-react";

const sectionContent = {
  id: "find-a-number",
  step: "03",
  eyebrow: "FIND A NUMBER",
  headingPrefix: "Search by type ",
  headingAccent: "and area",
  description:
    "When the finder is live, you’ll search by number type, area code and quantity. Only genuinely available numbers can be held — and nothing is charged before a quote.",
  finderTitle: "Number finder",
  comingSoonBadge: "COMING SOON",
  areaCodePlaceholder: "Area code, e.g. digits only",
  quantityPlaceholder: "Quantity",
  placeholderNumber: "•••• ••• ••••",
  availabilityBadge: "AVAILABILITY UNKNOWN",
  submitLabel: "Search numbers",
} as const;

type NumberTypeFilter = "geographic" | "03" | "freephone";

interface NumberTypeOption {
  id: NumberTypeFilter;
  label: string;
}

const numberTypeOptions: readonly NumberTypeOption[] = [
  { id: "geographic", label: "Geographic" },
  { id: "03", label: "03" },
  { id: "freephone", label: "Freephone" },
] as const;

const finderGuarantees: readonly string[] = [
  "No specific number is guaranteed",
  "Holding a number needs you to sign in first",
  "Costs are shown before you reserve",
] as const;

export default function  () {
  const [selectedType, setSelectedType] =
    useState<NumberTypeFilter>("geographic");
  const [areaCode, setAreaCode] = useState("");
  const [quantity, setQuantity] = useState("");

  return (
    <section
      id={sectionContent.id}
      className="w-full bg-[#FFFFFF] px-4 py-14 sm:px-8 lg:px-12"
    >
      <div className="mx-auto grid max-w-[1120px] grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Left interactive preview card ("COMING SOON") */}
        <div className="lg:col-span-6">
          <div className="rounded-3xl border border-[#eaecf4] bg-white p-6 shadow-[0_12px_32px_rgba(15,23,42,0.05)] sm:p-7">
            <div className="flex items-center justify-between gap-3">
              <h3 className="text-[14px] font-extrabold text-[#0c1438]">
                {sectionContent.finderTitle}
              </h3>

              <span className="inline-flex items-center rounded-md bg-[#f8e7c4] px-2.5 py-1 text-[8.5px] font-extrabold uppercase tracking-[0.14em] text-[#b45309]">
                {sectionContent.comingSoonBadge}
              </span>
            </div>

            {/* Number type segmented tabs */}
            <div
              role="group"
              aria-label="Number type"
              className="mt-4 grid grid-cols-3 gap-2.5"
            >
              {numberTypeOptions.map((option) => {
                const isSelected = selectedType === option.id;

                return (
                  <button
                    key={option.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setSelectedType(option.id)}
                    className={`flex h-9 items-center justify-center rounded-lg border text-[10.5px] font-bold transition ${
                      isSelected
                        ? "border-[#c7cde0] bg-[#f8f9fd] text-[#334155]"
                        : "border-[#eef0f7] bg-white text-[#64748b] hover:border-[#d8dde9]"
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>

            {/* Area code & quantity inputs */}
            <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-12">
              <div className="sm:col-span-8">
                <label htmlFor="number-finder-area-code" className="sr-only">
                  {sectionContent.areaCodePlaceholder}
                </label>
                <input
                  id="number-finder-area-code"
                  type="text"
                  inputMode="numeric"
                  value={areaCode}
                  onChange={(e) => setAreaCode(e.target.value)}
                  placeholder={sectionContent.areaCodePlaceholder}
                  className="h-9 w-full rounded-lg border border-[#e6e9f2] bg-[#fafbfe] px-3 text-[10.5px] text-[#0c1438] placeholder:text-[#94a3b8] focus:border-[#c81878] focus:bg-white focus:outline-none"
                />
              </div>

              <div className="sm:col-span-4">
                <label htmlFor="number-finder-quantity" className="sr-only">
                  {sectionContent.quantityPlaceholder}
                </label>
                <input
                  id="number-finder-quantity"
                  type="text"
                  inputMode="numeric"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  placeholder={sectionContent.quantityPlaceholder}
                  className="h-9 w-full rounded-lg border border-[#e6e9f2] bg-[#fafbfe] px-3 text-[10.5px] text-[#0c1438] placeholder:text-[#94a3b8] focus:border-[#c81878] focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            {/* Placeholder availability rows */}
            <div className="mt-3 space-y-2.5">
              {[0, 1].map((rowIndex) => (
                <div
                  key={rowIndex}
                  className="flex h-10 items-center justify-between gap-3 rounded-lg border border-dashed border-[#e2e6f0] bg-[#fafbfe] px-3.5"
                >
                  <span className="text-[10.5px] font-semibold tracking-[0.14em] text-[#94a3b8]">
                    {sectionContent.placeholderNumber}
                  </span>

                  <span className="inline-flex shrink-0 items-center rounded bg-[#eef1f8] px-2 py-0.5 text-[7.5px] font-extrabold uppercase tracking-[0.1em] text-[#64748b]">
                    {sectionContent.availabilityBadge}
                  </span>
                </div>
              ))}
            </div>

            {/* Disabled preview submit button */}
            <button
              type="button"
              disabled
              aria-disabled="true"
              className="mt-3.5 flex h-9 w-full cursor-not-allowed items-center justify-center rounded-lg bg-[#cbd2e1] px-4 text-[10.5px] font-bold text-white"
            >
              {sectionContent.submitLabel}
            </button>
          </div>
        </div>

        {/* Right heading, guidance & guarantees */}
        <div className="lg:col-span-6">
          <div className="max-w-[490px]">
            <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em]">
              <span className="italic text-[#e093b9]">
                {sectionContent.step}
              </span>
              <span className="text-[#9d175d]">{sectionContent.eyebrow}</span>
            </p>

            <h2 className="mt-2.5 text-3xl font-extrabold leading-tight tracking-[-0.025em] text-[#0c1438] sm:text-[36px]">
              {sectionContent.headingPrefix}
              <span className="text-[#b81d78]">
                {sectionContent.headingAccent}
              </span>
            </h2>

            <p className="mt-3 text-[12px] leading-[1.6] text-[#4b5563]">
              {sectionContent.description}
            </p>

            <ul className="mt-5 space-y-2.5">
              {finderGuarantees.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2.5 text-[11.5px] font-medium leading-[1.45] text-[#334155]"
                >
                  <Check
                    className="h-3.5 w-3.5 shrink-0 stroke-[2.5] text-[#c81878]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
