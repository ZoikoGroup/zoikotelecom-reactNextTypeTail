"use client";

import Image from "next/image";
import { useState } from "react";
import SectionHeader from "./SectionHeader";

type PillarKey = "E" | "S" | "G";

interface PillarConfig {
  key: PillarKey;
  tabLabel: string;
  eyebrow: string;
  title: string;
  accent: string;
  gradient: string;
  image: string;
  imageAlt: string;
  aims: readonly string[];
  evidence: readonly string[];
}

const pillars: readonly PillarConfig[] = [
  {
    key: "E",
    tabLabel: "Environmental",
    eyebrow: "ENVIRONMENTAL",
    title: "Energy, emissions and devices",
    accent: "#1FB58F",
    gradient:
      "linear-gradient(144deg, rgba(31, 181, 143, 1) 0%, rgba(10, 20, 70, 1) 100%)",
    image: "/Images/sustainability-esg/pillar-environmental-solar-7671d5.png",
    imageAlt: "Solar panels in a field under blue sky",
    aims: [
      "Use energy more efficiently and prefer renewable sources where\nwe can",
      "Help customers keep devices in use for longer",
      "Reduce waste from packaging and equipment",
    ],
    evidence: [
      "Energy use (kWh)",
      "Renewable supply contracts",
      "Scope 1, 2 and 3 estimates",
      "Device reuse figures",
    ],
  },
  {
    key: "S",
    tabLabel: "Social",
    eyebrow: "SOCIAL",
    title: "People, supply chain and customers",
    accent: "#E0127C",
    gradient:
      "linear-gradient(144deg, rgba(224, 18, 124, 1) 0%, rgba(10, 20, 70, 1) 100%)",
    image: "/Images/sustainability-esg/related-modern-slavery-3dff06.png",
    imageAlt: "Two professionals shaking hands in an office",
    aims: [
      "Promote diversity, equity and inclusion in our workplace and supply chain",
      "Maintain ethical and responsible business practices across our operations",
      "Keep services accessible and support communities where we operate",
    ],
    evidence: [
      "Workforce and pay metrics",
      "Supplier due-diligence checks",
      "Modern Slavery statement records",
      "Accessibility audit outcomes",
    ],
  },
  {
    key: "G",
    tabLabel: "Governance",
    eyebrow: "GOVERNANCE",
    title: "Oversight, risk and accountability",
    accent: "#3D7BFF",
    gradient:
      "linear-gradient(144deg, rgba(61, 123, 255, 1) 0%, rgba(10, 20, 70, 1) 100%)",
    image: "/Images/sustainability-esg/related-leadership-3dff06.png",
    imageAlt: "Team collaborating around a whiteboard and meeting table",
    aims: [
      "Ensure compliance with applicable laws, rules and green-claims standards",
      "Maintain a clear risk management and policy-review process",
      "Check sustainability claims against evidence before publishing them",
    ],
    evidence: [
      "Annual policy review logs",
      "Board and management sign-off",
      "Claim verification sign-off",
      "Published data methodology notes",
    ],
  },
] as const;

export default function EsgPillarsSection() {
  const [activeKey, setActiveKey] = useState<PillarKey>("E");
  const activePillar =
    pillars.find((pillar) => pillar.key === activeKey) ?? pillars[0];

  return (
    <section
      aria-labelledby="esg-section-02"
      className="w-full px-6 py-[50px] sm:px-10 lg:px-[120px]"
      style={{
        background:
          "linear-gradient(180deg, rgba(245, 243, 255, 1) 0%, rgba(255, 255, 255, 1) 100%)",
      }}
    >
      <div className="mx-auto flex w-full max-w-[1200px] flex-col items-center gap-[26px]">
        <SectionHeader
          number="02"
          eyebrow="Three pillars"
          headingId="esg-section-02"
          title={
            <>
              Environmental, Social,{" "}
              <span className="text-[#A3237D]">Governance</span>
            </>
          }
          subtitle={
            <>
              What each pillar covers, what we aim to do — and the evidence
              we’d need before claiming
              <br className="hidden lg:inline" /> results.
            </>
          }
        />

        {/* Tablist */}
        <div
          role="tablist"
          aria-label="ESG pillars"
          className="flex flex-wrap items-center justify-center gap-[10px] pt-[8px]"
        >
          {pillars.map((pillar) => {
            const isSelected = pillar.key === activeKey;
            return (
              <button
                key={pillar.key}
                type="button"
                role="tab"
                id={`esg-tab-${pillar.key}`}
                aria-selected={isSelected}
                aria-controls={`esg-tabpanel-${pillar.key}`}
                onClick={() => setActiveKey(pillar.key)}
                className="inline-flex cursor-pointer items-center gap-[10px] rounded-full border-2 p-[10px] pr-[20px] transition"
                style={{
                  backgroundColor: isSelected ? pillar.accent : "#FFFFFF",
                  borderColor: isSelected ? pillar.accent : "#DDE3F0",
                }}
              >
                <span
                  className="flex h-[38px] w-[38px] items-center justify-center rounded-full text-[15px] font-extrabold transition"
                  style={{
                    fontFamily: "var(--font-poppins), sans-serif",
                    backgroundColor: isSelected ? "#FFFFFF" : pillar.accent,
                    color: isSelected ? pillar.accent : "#FFFFFF",
                  }}
                >
                  {pillar.key}
                </span>
                <span
                  className="text-[15px] font-extrabold"
                  style={{
                    fontFamily: "var(--font-poppins), sans-serif",
                    color: isSelected ? "#FFFFFF" : "#0A1446",
                  }}
                >
                  {pillar.tabLabel}
                </span>
              </button>
            );
          })}
        </div>

        {/* Tabpanel */}
        <div
          role="tabpanel"
          id={`esg-tabpanel-${activePillar.key}`}
          aria-labelledby={`esg-tab-${activePillar.key}`}
          className="grid w-full grid-cols-1 overflow-hidden rounded-[32px] border border-[#E3E8F4] bg-white shadow-[0px_24px_50px_0px_rgba(10,20,70,0.07)] lg:min-h-[442px] lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]"
        >
          {/* Left media column */}
          <div
            className="relative h-[280px] w-full overflow-hidden sm:h-[360px] lg:h-[440px]"
            style={{ background: activePillar.gradient }}
          >
            <Image
              src={activePillar.image}
              alt={activePillar.imageAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 614px"
              className="object-cover"
            />
            <span
              aria-hidden="true"
              className="absolute left-[26px] top-[22px] text-[96px] font-extrabold leading-[1] text-white sm:text-[120px]"
              style={{
                fontFamily: "var(--font-poppins), sans-serif",
                textShadow: "0px 10px 30px rgba(0, 0, 0, 0.35)",
              }}
            >
              {activePillar.key}
            </span>
          </div>

          {/* Right copy column */}
          <div className="flex flex-col justify-center gap-[8px] px-6 py-8 sm:px-[38px] lg:pt-[44px] lg:pb-[42px]">
            <p
              className="text-[10.5px] font-extrabold uppercase tracking-[0.14em]"
              style={{
                fontFamily: "var(--font-poppins), sans-serif",
                color: activePillar.accent,
              }}
            >
              {activePillar.eyebrow}
            </p>

            <h3
              className="py-[2px] text-[24px] font-extrabold leading-[1.2] tracking-[-0.01em] text-[#0A1446] sm:text-[28px]"
              style={{ fontFamily: "var(--font-poppins), sans-serif" }}
            >
              {activePillar.title}
            </h3>

            <h4
              className="pt-[12px] pb-[1px] text-[13px] font-extrabold uppercase tracking-[0.08em] text-[#5B6480]"
              style={{ fontFamily: "var(--font-poppins), sans-serif" }}
            >
              WHAT WE AIM TO DO
            </h4>

            <ul className="flex flex-col gap-[10px]">
              {activePillar.aims.map((aim) => (
                <li key={aim} className="flex items-start gap-[10px]">
                  <span className="mt-[1px] flex h-[21px] w-[20px] shrink-0 items-start pt-[1px]">
                    <Image
                      src="/Images/sustainability-esg/icons/icon-check-circle.svg"
                      alt=""
                      width={20}
                      height={20}
                      className="h-[20px] w-[20px]"
                    />
                  </span>
                  <span className="text-[15px] font-normal leading-[24px] text-[#3A4268]">
                    {aim.split("\n").map((line, index) => (
                      <span key={line}>
                        {index > 0 && <br className="hidden xl:inline" />}
                        {index > 0 ? ` ${line}` : line}
                      </span>
                    ))}
                  </span>
                </li>
              ))}
            </ul>

            <h4
              className="pt-[12px] pb-[1px] text-[13px] font-extrabold uppercase tracking-[0.08em] text-[#5B6480]"
              style={{ fontFamily: "var(--font-poppins), sans-serif" }}
            >
              EVIDENCE WE’D NEED BEFORE CLAIMING RESULTS
            </h4>

            <div className="flex flex-wrap gap-[8px]">
              {activePillar.evidence.map((item) => (
                <span
                  key={item}
                  className="inline-flex h-[34px] items-center rounded-full border border-dashed border-[#C9D1E4] bg-[#F3F5FA] px-[12px] py-[6px] text-[12.5px] font-bold leading-[1.6] text-[#4A5372]"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
