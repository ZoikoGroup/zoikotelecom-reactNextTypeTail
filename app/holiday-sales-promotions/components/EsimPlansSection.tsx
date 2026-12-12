"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

type EsimDurationKey = "24" | "12" | "30d";

const ESIM_TABS: readonly { id: EsimDurationKey; label: string }[] = [
  { id: "24", label: "24 Month Plan" },
  { id: "12", label: "12 Month Plan" },
  { id: "30d", label: "30 Day Plan" },
] as const;

const ESIM_PLANS = [
  {
    name: "Z-Essentials",
    data: "10GB",
    prices: { "24": "£9.50", "12": "£10.50", "30d": "£12" },
    features: [
      "No long-term contracts",
      "5G-ready SIMs",
      "Inclusive EU roaming",
      "Instant QR activation",
      "UK customer support",
    ],
  },
  {
    name: "Z-Comfort",
    data: "20GB",
    prices: { "24": "£11", "12": "£12.50", "30d": "£14" },
    features: [
      "No long-term contracts",
      "5G-ready SIMs",
      "Inclusive EU roaming",
      "Instant QR activation",
      "UK customer support",
    ],
  },
  {
    name: "Z-Royal",
    data: "50GB",
    prices: { "24": "£15", "12": "£16.50", "30d": "£18" },
    features: [
      "No long-term contracts",
      "5G-ready SIMs",
      "Inclusive EU roaming",
      "Instant QR activation",
      "UK customer support",
    ],
  },
] as const;

export default function EsimPlansSection() {
  const [selectedDuration, setSelectedDuration] =
    useState<EsimDurationKey>("24");

  return (
    <section className="relative overflow-hidden bg-[#F7F5FB] px-4 py-12 sm:px-8 lg:px-[120px] lg:py-[50px]">
      {/* Background Watermark */}
      <p
        aria-hidden="true"
        className="pointer-events-none absolute top-[18px] left-1/2 -translate-x-1/2 text-[72px] leading-none font-extrabold tracking-[0.04em] whitespace-nowrap text-transparent select-none [-webkit-text-stroke:1.5px_rgba(10,20,70,0.07)] sm:text-[110px] lg:text-[150px]"
        style={{ fontFamily: "var(--font-poppins), sans-serif" }}
      >
        HOLIDAY SALE
      </p>

      <div className="relative z-10 mx-auto max-w-[1200px] flex flex-col gap-[22px]">
        {/* Header */}
        <div className="flex flex-col gap-[7px] pt-1">
          <p
            className="text-[11.5px] font-extrabold tracking-[0.16em] text-[#E0127C] uppercase"
            style={{ fontFamily: "var(--font-poppins), sans-serif" }}
          >
            EE eSIM PLANS
          </p>
          <h2
            className="text-[30px] leading-[1.12] font-extrabold tracking-[-0.01em] text-[#0A1446] sm:text-[38px] lg:text-[44px]"
            style={{ fontFamily: "var(--font-poppins), sans-serif" }}
          >
            eSIM Plans for your team
          </h2>
          <p className="text-[16px] leading-[1.6] text-[#4A5372]">
            All eSIMs activate instantly via QR code and need no physical SIM.
          </p>
        </div>

        {/* Tabs & Disclaimer */}
        <div className="flex flex-col justify-between gap-4 pt-1 lg:flex-row lg:items-center">
          <div
            role="tablist"
            aria-label="eSIM plan length"
            className="inline-flex flex-wrap items-center gap-1 self-start rounded-full bg-[#EDE3F7] p-[5px]"
          >
            {ESIM_TABS.map((tab) => {
              const active = selectedDuration === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedDuration(tab.id)}
                  className={`h-[42px] cursor-pointer rounded-full px-5 text-[14px] font-bold transition ${
                    active
                      ? "bg-[linear-gradient(90deg,#E0127C_0%,#A3237D_100%)] text-white shadow-[0_8px_18px_rgba(224,18,124,0.3)]"
                      : "text-[#0A1446] hover:bg-white/60"
                  }`}
                  style={{ fontFamily: "var(--font-poppins), sans-serif" }}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <p className="max-w-[430px] text-[13px] leading-[1.6] text-[#5B6480]">
            Standard prices. Not part of the New Year business offer unless your
            written quote confirms it.
          </p>
        </div>

        {/* 3 Plan Cards */}
        <div className="grid grid-cols-1 gap-[22px] md:grid-cols-2 lg:grid-cols-3">
          {ESIM_PLANS.map((plan) => (
            <article
              key={plan.name}
              className="flex flex-col overflow-hidden rounded-[24px] border border-[#ECE6F3] bg-white shadow-[0_18px_40px_rgba(10,20,70,0.08)]"
            >
              <div className="flex h-[40px] items-center justify-center bg-[linear-gradient(90deg,#E0127C_0%,#7B3FE4_100%)] text-[13px] font-bold text-white">
                Powered by EE’s network
              </div>

              <div className="flex flex-1 flex-col justify-between p-6 pt-6 pb-[26px]">
                <div>
                  <h3
                    className="border-b border-[#EFEAF5] pb-[15px] text-[23px] font-extrabold tracking-[-0.01em] text-[#E0127C]"
                    style={{ fontFamily: "var(--font-poppins), sans-serif" }}
                  >
                    {plan.name}
                  </h3>

                  <div className="flex items-end justify-between gap-3 py-4">
                    <div>
                      <p className="text-[13px] text-[#4A5372]">Data</p>
                      <p
                        className="mt-0.5 text-[28px] leading-[1.1] font-extrabold text-[#0A1446] sm:text-[32px]"
                        style={{
                          fontFamily: "var(--font-poppins), sans-serif",
                        }}
                      >
                        {plan.data}
                      </p>
                    </div>
                    <div className="flex items-baseline gap-1 text-right">
                      <span
                        className="text-[34px] leading-none font-extrabold text-[#0A1446]"
                        style={{
                          fontFamily: "var(--font-poppins), sans-serif",
                        }}
                      >
                        {plan.prices[selectedDuration]}
                      </span>
                      <span className="text-[13px] text-[#5B6480]">
                        /month
                      </span>
                    </div>
                  </div>

                  <ul className="flex flex-col gap-2 pb-[22px]">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-center gap-2.5">
                        <Image
                          src="/Images/holiday-sales-promotions/icons/plan-check-icon.svg"
                          alt=""
                          width={17}
                          height={17}
                        />
                        <span className="text-[14.5px] leading-[1.6] text-[#26304F]">
                          {feat}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <Link
                    href="/esim"
                    className="inline-flex h-[48px] items-center justify-center rounded-full border-2 border-[#E0127C] bg-white text-[14.5px] font-extrabold text-[#E0127C] transition hover:bg-[#FFF1F8]"
                    style={{ fontFamily: "var(--font-poppins), sans-serif" }}
                  >
                    View Plan
                  </Link>
                  <Link
                    href="/esim"
                    className="inline-flex h-[48px] items-center justify-center rounded-full bg-[linear-gradient(90deg,#E0127C_0%,#7B3FE4_100%)] text-[14.5px] font-extrabold text-white shadow-[0_10px_22px_rgba(224,18,124,0.28)] transition hover:brightness-105"
                    style={{ fontFamily: "var(--font-poppins), sans-serif" }}
                  >
                    Buy Now
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
