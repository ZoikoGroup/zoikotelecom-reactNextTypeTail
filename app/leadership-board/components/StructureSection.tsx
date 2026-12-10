"use client";

import Image from "next/image";
import { useState } from "react";
import SectionHeader from "./SectionHeader";
import { COMPANIES_HOUSE_URL } from "./LeadershipBoardHero";

type StructureId = "psc" | "zt" | "board";

interface StructureNode {
  id: StructureId;
  buttonTitle: string;
  buttonSubtitle: string;
  accent: string;
  icon: string;
  topPx: number;
  eyebrow: string;
  panelTitle: string;
  panelDescription: string;
  bullets: readonly string[];
  linkLabel: string;
  linkHref: string;
}

const structureNodes: readonly StructureNode[] = [
  {
    id: "psc",
    buttonTitle: "Zoiko Communications\nGroup Inc",
    buttonSubtitle: "Person with significant control",
    accent: "#7B3FE4",
    icon: "/Images/leadership-board/icons/structure-psc.svg",
    topPx: 40,
    eyebrow: "FROM THE PUBLIC REGISTER",
    panelTitle: "Corporate person with significant control",
    panelDescription:
      "Companies House lists Zoiko Communications Group Inc as the corporate person with significant control (PSC) of Zoiko Telecom Ltd.",
    bullets: [
      "Listed on the public PSC register",
      "A separate entity from the UK operating company",
      "Full control details are held on the live register",
    ],
    linkLabel: "Open the PSC register (opens in new tab) →",
    linkHref: `${COMPANIES_HOUSE_URL}/persons-with-significant-control`,
  },
  {
    id: "zt",
    buttonTitle: "Zoiko Telecom Ltd",
    buttonSubtitle: "UK company 15021457",
    accent: "#E0127C",
    icon: "/Images/leadership-board/icons/structure-zt.svg",
    topPx: 210,
    eyebrow: "FROM THE PUBLIC REGISTER",
    panelTitle: "The company you deal with",
    panelDescription:
      "Zoiko Telecom Ltd provides the services on this website. It is the\nlegal entity responsible for your contract and your data.",
    bullets: [
      "Incorporated 23 July 2023",
      "Its privacy notice names the UK data controller",
      "Separate from the Zoiko Communications Group websites",
    ],
    linkLabel: "Open the company overview (opens in new tab) →",
    linkHref: COMPANIES_HOUSE_URL,
  },
  {
    id: "board",
    buttonTitle: "The board of directors",
    buttonSubtitle: "2 current directors listed",
    accent: "#3D7BFF",
    icon: "/Images/leadership-board/icons/structure-board.svg",
    topPx: 380,
    eyebrow: "FROM THE PUBLIC REGISTER",
    panelTitle: "Officers listed on the register",
    panelDescription:
      "Companies House lists two current directors for Zoiko Telecom Ltd: one individual director (Junior Taylor) and one corporate director (ZOIKO GROUP INC).",
    bullets: [
      "Junior Taylor — current individual director",
      "ZOIKO GROUP INC — current corporate director",
      "Mandeep Goma is listed as a former director",
    ],
    linkLabel: "Open the officers list (opens in new tab) →",
    linkHref: `${COMPANIES_HOUSE_URL}/officers`,
  },
] as const;

export default function StructureSection() {
  const [selectedId, setSelectedId] = useState<StructureId>("zt");
  const active =
    structureNodes.find((node) => node.id === selectedId) ?? structureNodes[1];

  return (
    <section
      aria-labelledby="leadership-section-02"
      className="w-full px-6 py-[50px] sm:px-10 lg:px-[120px]"
      style={{
        background:
          "linear-gradient(180deg, rgba(245, 243, 255, 1) 0%, rgba(255, 255, 255, 1) 100%)",
      }}
    >
      <div className="mx-auto flex w-full max-w-[1200px] flex-col items-center gap-[26px]">
        <SectionHeader
          number="02"
          eyebrow="Structure"
          headingId="leadership-section-02"
          title={
            <>
              How the company is{" "}
              <span className="text-[#A3237D]">controlled</span>
            </>
          }
          subtitle="Select a part of the structure to see what the public record says about it."
        />

        {/* Interactive Diagram + Detail Card */}
        <div className="grid w-full grid-cols-1 gap-[28px] pt-[8px] lg:min-h-[508px] lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
          {/* Left Interactive Structure Panel */}
          <div
            className="relative flex min-h-[440px] flex-col items-center justify-center gap-6 overflow-hidden rounded-[30px] px-4 py-8 lg:block lg:h-[500px] lg:p-0"
            style={{
              background:
                "radial-gradient(circle at 50% 40%, rgba(27, 39, 102, 1) 0%, rgba(10, 20, 70, 1) 70%)",
            }}
          >
            <Image
              src="/Images/leadership-board/icons/structure-lines.svg"
              alt=""
              width={627}
              height={501}
              className="pointer-events-none hidden lg:block lg:absolute lg:inset-0 lg:h-full lg:w-full lg:object-contain"
            />

            {structureNodes.map((node) => {
              const isSelected = node.id === selectedId;
              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => setSelectedId(node.id)}
                  aria-pressed={isSelected}
                  className={`relative z-10 flex w-full max-w-[270px] cursor-pointer items-center gap-[12px] rounded-[20px] border-2 px-[16px] py-[14px] text-left transition lg:absolute lg:left-1/2 lg:-translate-x-1/2 ${
                    isSelected
                      ? "border-white bg-white shadow-[0px_0px_0px_6px_rgba(158,192,255,0.35)]"
                      : "border-white/20 bg-white/[0.08] hover:bg-white/[0.14]"
                  }`}
                  style={{ top: `${node.topPx}px` }}
                >
                  <span
                    className="flex h-[46px] w-[46px] shrink-0 items-center justify-center rounded-[14px]"
                    style={{ backgroundColor: node.accent }}
                  >
                    <Image
                      src={node.icon}
                      alt=""
                      width={22}
                      height={22}
                      className="h-[22px] w-[22px]"
                    />
                  </span>

                  <span className="flex flex-col">
                    <span
                      className={`pb-[1px] text-[14.5px] font-extrabold leading-[1.25] ${
                        isSelected ? "text-[#0A1446]" : "text-white"
                      }`}
                      style={{ fontFamily: "var(--font-poppins), sans-serif" }}
                    >
                      {node.buttonTitle.split("\n").map((line, i) => (
                        <span key={line}>
                          {i > 0 && <br />}
                          {line}
                        </span>
                      ))}
                    </span>
                    <span
                      className={`text-[12px] font-normal leading-[19.2px] ${
                        isSelected ? "text-[#5B6480]" : "text-white/70"
                      }`}
                    >
                      {node.buttonSubtitle}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right Detail Panel */}
          <article className="flex flex-col justify-center gap-[9px] rounded-[30px] border border-[#E3E8F4] bg-white px-[34px] py-[40px] shadow-[0px_20px_44px_0px_rgba(10,20,70,0.07)] lg:justify-start lg:pb-[189px]">
            <p
              className="text-[10.5px] font-extrabold uppercase tracking-[0.14em] text-[#E0127C]"
              style={{ fontFamily: "var(--font-poppins), sans-serif" }}
            >
              {active.eyebrow}
            </p>

            <h3
              className="pt-[1px] pb-[2px] text-[26px] font-extrabold leading-[1.2] tracking-[-0.01em] text-[#0A1446]"
              style={{ fontFamily: "var(--font-poppins), sans-serif" }}
            >
              {active.panelTitle}
            </h3>

            <p className="pt-[1px] text-[15px] font-normal leading-[24px] text-[#1E1B2E]">
              {active.panelDescription.split("\n").map((line, i) => (
                <span key={line}>
                  {i > 0 && <br className="hidden xl:inline" />}
                  {i > 0 ? ` ${line}` : line}
                </span>
              ))}
            </p>

            <ul className="flex flex-col gap-[10px] pt-[5px] pb-[9px]">
              {active.bullets.map((bullet) => (
                <li key={bullet} className="flex items-start gap-[10px]">
                  <span className="mt-[1px] flex h-[21px] w-[20px] shrink-0 items-start pt-[1px]">
                    <Image
                      src="/Images/leadership-board/icons/icon-check.svg"
                      alt=""
                      width={20}
                      height={20}
                      className="h-[20px] w-[20px]"
                    />
                  </span>
                  <span className="text-[15px] font-normal leading-[24px] text-[#3A4268]">
                    {bullet}
                  </span>
                </li>
              ))}
            </ul>

            <a
              href={active.linkHref}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[15px] font-extrabold leading-[1.6] text-[#3D7BFF] underline underline-offset-2 transition hover:text-[#0A1446]"
            >
              {active.linkLabel}
            </a>
          </article>
        </div>

        {/* Bottom Dark Distinction Banner */}
        <div className="grid w-full grid-cols-1 overflow-hidden rounded-[28px] bg-[#0A1446] lg:h-[220px] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.40fr)]">
          <div
            className="relative h-[190px] w-full lg:h-[220px]"
            style={{
              background:
                "linear-gradient(156deg, rgba(61, 123, 255, 1) 0%, rgba(123, 63, 228, 1) 100%)",
            }}
          >
            <Image
              src="/Images/leadership-board/structure-office-buildings-2c0975.png"
              alt="Modern glass office buildings"
              fill
              sizes="(max-width: 1024px) 100vw, 500px"
              className="object-cover"
            />
          </div>

          <div className="flex flex-col justify-center gap-[8px] px-6 py-8 sm:px-[36px] lg:pt-[32px] lg:pb-[67.62px]">
            <h3
              className="py-[1px] text-[22px] font-extrabold leading-[1.25] text-white"
              style={{ fontFamily: "var(--font-poppins), sans-serif" }}
            >
              Zoiko Telecom Ltd and Zoiko Communications Group
              <br className="hidden xl:inline" /> are different websites
            </h3>

            <p className="text-[14.5px] font-normal leading-[23.2px] text-white/82">
              The group has its own website describing its global leadership.
              That doesn’t automatically
              <br className="hidden xl:inline" /> describe who runs the UK
              company — so we don’t copy group profiles onto this page.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
