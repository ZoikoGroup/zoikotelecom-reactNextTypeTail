"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Check, ChevronRight, Lock } from "lucide-react";

const sectionContent = {
  id: "ask-about-a-phone",
  badge: "ENQUIRE",
  heading: "Ask about a phone",
  image: "/Images/fibre/25.png",
  alt: "Presenter speaking in front of a screen while team members sit in a brick-walled room",
  securityNotice:
    "Never include card details, passwords or ID documents in a general enquiry.",
} as const;

type EnquirySegment = "personal" | "business";

interface SegmentConfig {
  id: EnquirySegment;
  label: string;
  checklist: readonly string[];
  ctaLabel: string;
  ctaHref: string;
}

const segmentConfigs: Record<EnquirySegment, SegmentConfig> = {
  personal: {
    id: "personal",
    label: "Personal",
    checklist: [
      "The features you need — e.g. 5G, eSIM, camera, battery",
      "Whether you want a handset deal or to buy outright",
      "Any accessibility needs",
    ],
    ctaLabel: "Personal enquiry",
    ctaHref: "/contact?topic=mobile-phones&segment=personal",
  },
  business: {
    id: "business",
    label: "Business",
    checklist: [
      "How many handsets you need and the roles or teams using them",
      "Whether you prefer handset instalments, outright purchase, or SIM-only",
      "Any eSIM, dual-number, or accessibility requirements",
    ],
    ctaLabel: "Business enquiry",
    ctaHref: "/contact?topic=mobile-phones&segment=business",
  },
} as const;

const segments: readonly EnquirySegment[] = ["personal", "business"] as const;

export default function AskAboutAPhoneSection() {
  const [activeSegment, setActiveSegment] =
    useState<EnquirySegment>("personal");
  const currentConfig = segmentConfigs[activeSegment];

  return (
    <section
      id={sectionContent.id}
      className="w-full bg-[#faf6f4] px-4 py-14 sm:px-8 lg:px-12"
    >
      <div className="mx-auto max-w-[1120px]">
        <div className="grid grid-cols-1 overflow-hidden rounded-[28px] border border-[#eceef6] bg-white shadow-[0_12px_32px_rgba(15,23,42,0.05)] lg:grid-cols-12">
          {/* Left full-height photograph */}
          <div className="relative min-h-[260px] w-full bg-[#1e293b] sm:min-h-[340px] lg:col-span-6 lg:min-h-[400px]">
            <Image
              src={sectionContent.image}
              alt={sectionContent.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-center"
            />
          </div>

          {/* Right enquiry card content */}
          <div className="flex flex-col justify-center p-6 sm:p-9 lg:col-span-6 lg:px-11 lg:py-10">
            <div>
              <span className="inline-flex items-center rounded-full bg-[#eef0f7] px-3 py-1 text-[8.5px] font-extrabold uppercase tracking-[0.15em] text-[#475569]">
                {sectionContent.badge}
              </span>

              <h2 className="mt-3 text-3xl font-extrabold tracking-[-0.025em] text-[#0c1438] sm:text-[34px]">
                {sectionContent.heading}
              </h2>

              {/* Personal / Business pill switcher */}
              <div
                role="tablist"
                aria-label="Enquiry type"
                className="mt-4 inline-flex items-center rounded-full bg-[#f1f3f9] p-1"
              >
                {segments.map((segmentId) => {
                  const isActive = activeSegment === segmentId;
                  const config = segmentConfigs[segmentId];

                  return (
                    <button
                      key={segmentId}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveSegment(segmentId)}
                      className={`rounded-full px-5 py-2 text-[11px] font-extrabold transition ${
                        isActive
                          ? "bg-[#090829] text-white shadow-xs"
                          : "text-[#64748b] hover:text-[#0c1438]"
                      }`}
                    >
                      {config.label}
                    </button>
                  );
                })}
              </div>

              {/* Checklist items */}
              <ul className="mt-5 space-y-2.5">
                {currentConfig.checklist.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-[11.5px] font-medium leading-[1.45] text-[#334155]"
                  >
                    <Check
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 stroke-[2.5] text-[#e1187d]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              {/* Primary magenta CTA */}
              <div className="mt-6">
                <Link
                  href={currentConfig.ctaHref}
                  className="inline-flex h-11 w-full items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#e2187d] to-[#c91485] px-5 text-[12.5px] font-semibold text-white shadow-[0_8px_24px_rgba(226,24,125,0.4)] transition hover:brightness-110"
                >
                  <span>{currentConfig.ctaLabel}</span>
                  <ChevronRight
                    className="h-3.5 w-3.5 shrink-0 stroke-[2.5]"
                    aria-hidden="true"
                  />
                </Link>
              </div>

              {/* Bottom soft pink security warning bar */}
              <div className="mt-3 flex items-center gap-2 rounded-xl border border-[#f8d7e8] bg-[#fdf2f8] px-3.5 py-2.5">
                <Lock
                  className="h-3.5 w-3.5 shrink-0 stroke-[2.2] text-[#b81d78]"
                  aria-hidden="true"
                />
                <p className="text-[10px] font-medium leading-snug text-[#831843]">
                  {sectionContent.securityNotice}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
