"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

const trackOptions = [
  "Network & wholesale",
  "Devices & CPE",
  "IoT / M2M",
  "Cloud & UCaaS",
  "Systems & integrations",
  "Security & monitoring",
  "Implementation services",
  "Research & innovation",
  "Other / not sure",
] as const;

const stageOptions = ["Early idea", "Ready to pilot", "Live product"] as const;

const regionOptions = ["United Kingdom", "Europe", "Elsewhere"] as const;

export default function EnquiryBriefSection() {
  const [selectedTracks, setSelectedTracks] = useState<string[]>([]);
  const [stage, setStage] = useState<string>("");
  const [region, setRegion] = useState<string>("");
  const [copied, setCopied] = useState(false);

  const toggleTrack = (track: string) => {
    setSelectedTracks((prev) =>
      prev.includes(track) ? prev.filter((t) => t !== track) : [...prev, track]
    );
  };

  const hasSelections =
    selectedTracks.length > 0 || stage !== "" || region !== "";

  const briefSummaryText = [
    selectedTracks.length > 0
      ? `Tracks: ${selectedTracks.join(", ")}`
      : null,
    stage ? `Stage: ${stage}` : null,
    region ? `Customer region: ${region}` : null,
  ]
    .filter(Boolean)
    .join(" | ");

  const handleCopy = async () => {
    if (!briefSummaryText) return;
    try {
      await navigator.clipboard.writeText(briefSummaryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  };

  return (
    <section
      id="brief"
      className="w-full px-6 py-[50px] sm:px-10 lg:px-[120px]"
      style={{
        background: "linear-gradient(180deg, #F6F4FF 0%, #FFFFFF 100%)",
      }}
    >
      <div className="mx-auto flex max-w-[1200px] flex-col gap-7">
        {/* Header */}
        <div className="flex flex-col gap-[9px]">
          <p className="flex items-center gap-3">
            <span
              className="text-[28px] font-medium italic uppercase leading-none text-[#E8C9D8]"
              style={{ fontFamily: "var(--font-poppins), sans-serif" }}
            >
              05
            </span>
            <span
              className="text-[12.5px] font-bold uppercase tracking-[0.22em] text-[#A3237D]"
              style={{ fontFamily: "var(--font-poppins), sans-serif" }}
            >
              Enquiry brief
            </span>
          </p>

          <h2
            className="pt-px text-[32px] font-extrabold leading-[1.12] tracking-[-0.01em] text-[#0A1446] sm:text-[42px] sm:leading-[47px]"
            style={{ fontFamily: "var(--font-poppins), sans-serif" }}
          >
            Build your <span className="text-[#A3237D]">enquiry brief</span>
          </h2>

          <p className="pt-[3px] text-[17px] leading-[27.2px] text-[#1E1B2E]">
            Choose a few options to create a short summary. Nothing is saved or
            sent from this page.
          </p>
        </div>

        {/* Interactive Builder Grid */}
        <div className="grid grid-cols-1 items-start gap-[22px] lg:grid-cols-[1.15fr_1fr]">
          {/* Left Form Card */}
          <form
            onSubmit={(e) => e.preventDefault()}
            className="flex flex-col gap-[18px] rounded-[30px] border border-[#E3E6F2] bg-white p-7"
          >
            {/* Fieldset 1: Tracks */}
            <fieldset className="flex flex-col gap-2">
              <legend
                className="pb-px text-[14px] font-bold text-[#0A1446]"
                style={{ fontFamily: "var(--font-poppins), sans-serif" }}
              >
                Which tracks?{" "}
                <span className="font-medium text-[#5A6283]">(choose any)</span>
              </legend>

              <div className="flex flex-wrap gap-2">
                {trackOptions.map((option) => {
                  const checked = selectedTracks.includes(option);
                  return (
                    <label
                      key={option}
                      className={`inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-[14px] border px-[14px] py-[11px] text-[13.5px] font-semibold transition ${
                        checked
                          ? "border-[#E0127C] bg-[#FFF5FA] text-[#0A1446]"
                          : "border-[#E6DCEB] bg-white text-[#0A1446] hover:border-[#C7B3D6]"
                      }`}
                      style={{ fontFamily: "var(--font-poppins), sans-serif" }}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleTrack(option)}
                        className="h-[13px] w-[13px] shrink-0 rounded-[2.5px] border border-[#767676] accent-[#E0127C]"
                      />
                      <span>{option}</span>
                    </label>
                  );
                })}
              </div>
            </fieldset>

            {/* Fieldset 2: Stage */}
            <fieldset className="flex flex-col gap-2">
              <legend
                className="pb-px text-[14px] font-bold text-[#0A1446]"
                style={{ fontFamily: "var(--font-poppins), sans-serif" }}
              >
                Where are you now?
              </legend>

              <div className="flex flex-wrap gap-2">
                {stageOptions.map((option) => {
                  const checked = stage === option;
                  return (
                    <label
                      key={option}
                      className={`inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-[14px] border px-[14px] py-[11px] text-[13.5px] font-semibold transition ${
                        checked
                          ? "border-[#E0127C] bg-[#FFF5FA] text-[#0A1446]"
                          : "border-[#E6DCEB] bg-white text-[#0A1446] hover:border-[#C7B3D6]"
                      }`}
                      style={{ fontFamily: "var(--font-poppins), sans-serif" }}
                    >
                      <input
                        type="radio"
                        name="partner-stage"
                        value={option}
                        checked={checked}
                        onChange={() => setStage(option)}
                        className="h-[13px] w-[13px] shrink-0 accent-[#E0127C]"
                      />
                      <span>{option}</span>
                    </label>
                  );
                })}
              </div>
            </fieldset>

            {/* Fieldset 3: Region */}
            <fieldset className="flex flex-col gap-2">
              <legend
                className="pb-px text-[14px] font-bold text-[#0A1446]"
                style={{ fontFamily: "var(--font-poppins), sans-serif" }}
              >
                Your customers are mainly in
              </legend>

              <div className="flex flex-wrap gap-2">
                {regionOptions.map((option) => {
                  const checked = region === option;
                  return (
                    <label
                      key={option}
                      className={`inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-[14px] border px-[14px] py-[11px] text-[13.5px] font-semibold transition ${
                        checked
                          ? "border-[#E0127C] bg-[#FFF5FA] text-[#0A1446]"
                          : "border-[#E6DCEB] bg-white text-[#0A1446] hover:border-[#C7B3D6]"
                      }`}
                      style={{ fontFamily: "var(--font-poppins), sans-serif" }}
                    >
                      <input
                        type="radio"
                        name="customer-region"
                        value={option}
                        checked={checked}
                        onChange={() => setRegion(option)}
                        className="h-[13px] w-[13px] shrink-0 accent-[#E0127C]"
                      />
                      <span>{option}</span>
                    </label>
                  );
                })}
              </div>
            </fieldset>
          </form>

          {/* Right Summary Dark Card */}
          <div
            aria-live="polite"
            className="flex min-h-[389px] flex-col justify-center rounded-[30px] px-7 pb-7 pt-[33px] text-white"
            style={{
              background:
                "linear-gradient(168deg, #2A0A28 0%, #12081F 65%, #1B2A6B 100%)",
            }}
          >
            <p
              className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#FF8FC4]"
              style={{ fontFamily: "var(--font-poppins), sans-serif" }}
            >
              Your brief
            </p>

            <h3
              className="mt-2 text-[24px] font-extrabold leading-[1.2] tracking-[-0.01em] text-white"
              style={{ fontFamily: "var(--font-poppins), sans-serif" }}
            >
              Enquiry summary
            </h3>

            <p className="mt-1 pb-3.5 text-[13.5px] leading-[21.6px] text-white/80">
              Use this when you get in touch.
            </p>

            <div className="rounded-[14px] border border-dashed border-white/20 px-3 py-[11px]">
              {hasSelections ? (
                <div className="flex flex-col gap-2 text-[13.5px] leading-[21.6px] text-white/90">
                  {selectedTracks.length > 0 && (
                    <p>
                      <span className="font-semibold text-[#FF8FC4]">
                        Tracks:
                      </span>{" "}
                      {selectedTracks.join(", ")}
                    </p>
                  )}
                  {stage && (
                    <p>
                      <span className="font-semibold text-[#FF8FC4]">
                        Stage:
                      </span>{" "}
                      {stage}
                    </p>
                  )}
                  {region && (
                    <p>
                      <span className="font-semibold text-[#FF8FC4]">
                        Customers mainly in:
                      </span>{" "}
                      {region}
                    </p>
                  )}
                  <div className="pt-1">
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="cursor-pointer rounded-md border border-white/25 bg-white/10 px-2.5 py-1 text-[12px] font-semibold text-white transition hover:bg-white/20"
                      style={{ fontFamily: "var(--font-poppins), sans-serif" }}
                    >
                      {copied ? "Copied summary" : "Copy brief"}
                    </button>
                  </div>
                </div>
              ) : (
                <p className="text-[13.5px] leading-[21.6px] text-white/70">
                  Choose options on the left to build your brief.
                </p>
              )}
            </div>

            <p className="py-3 text-[12px] leading-[19.2px] text-white/65">
              Sending an enquiry isn’t acceptance or a commitment from either
              side.
            </p>

            <Link
              href="/contact"
              className="inline-flex w-full items-center justify-center gap-2 rounded-[12px] py-[12.5px] text-[15px] font-semibold text-white shadow-[0_10px_26px_rgba(224,18,124,0.4)] transition hover:brightness-110"
              style={{
                fontFamily: "var(--font-poppins), sans-serif",
                background:
                  "linear-gradient(90deg, #F0168A 0%, #E0127C 50%, #C8106E 100%)",
              }}
            >
              <span>Contact us</span>
              <Image
                src="/Images/partners-technology-partners/icons/btn-arrow-right.svg"
                alt=""
                width={16}
                height={16}
                className="h-4 w-4 shrink-0"
              />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
