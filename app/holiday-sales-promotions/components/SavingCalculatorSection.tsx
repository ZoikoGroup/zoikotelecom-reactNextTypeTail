"use client";

import { useState } from "react";
import Image from "next/image";

function formatGBP(amount: number): string {
  return `£${amount.toFixed(2).replace(/\.00$/, "")}`;
}

export default function SavingCalculatorSection() {
  const [monthlyInput, setMonthlyInput] = useState<string>("");
  const [monthsInput, setMonthsInput] = useState<string>("24");

  const parsedCharge = Number.parseFloat(monthlyInput);
  const hasCharge = Number.isFinite(parsedCharge) && parsedCharge > 0;

  const rawMonths = Number.parseInt(monthsInput, 10);
  const clampedMonths = Number.isFinite(rawMonths)
    ? Math.min(60, Math.max(6, rawMonths))
    : 24;

  const discountedMonthly = hasCharge ? parsedCharge * 0.75 : 0;
  const totalSaving = hasCharge ? parsedCharge * 0.25 * 6 : 0;

  const bars = Array.from({ length: clampedMonths }, (_, i) => {
    const monthNumber = i + 1;
    const isDiscounted = monthNumber <= 6;
    return {
      monthNumber,
      isDiscounted,
    };
  });

  return (
    <section
      id="saving-calculator"
      className="relative overflow-hidden bg-[#FFF1F8] px-4 py-14 sm:px-8 lg:px-10 lg:py-[56px]"
    >
      {/* Decorative left ribbons */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-12 hidden items-start gap-4 lg:flex"
      >
        <Image
          src="/Images/holiday-sales-promotions/icons/ribbon-calc-tall.svg"
          alt=""
          width={37}
          height={258}
        />
        <Image
          src="/Images/holiday-sales-promotions/icons/ribbon-calc-short.svg"
          alt=""
          width={37}
          height={124}
        />
      </div>

      <div className="relative mx-auto max-w-[1200px]">
        <div className="mx-auto flex max-w-[760px] flex-col items-center text-center">
          <p className="flex items-center justify-center gap-3 uppercase">
            <span
              className="text-[24px] leading-none font-medium italic text-[#E8C9D8] sm:text-[28px]"
              style={{ fontFamily: "var(--font-poppins), sans-serif" }}
            >
              03
            </span>
            <span
              className="text-[12.5px] font-bold tracking-[0.22em] text-[#A3237D]"
              style={{ fontFamily: "var(--font-poppins), sans-serif" }}
            >
              SAVING CALCULATOR
            </span>
          </p>
          <h2
            className="mt-2.5 text-[32px] leading-[1.12] font-extrabold tracking-[-0.01em] text-[#0A1446] sm:text-[38px] lg:text-[42px]"
            style={{ fontFamily: "var(--font-poppins), sans-serif" }}
          >
            See what 25% off{" "}
            <span className="text-[#A3237D]">could mean</span>
          </h2>
          <p className="mt-2.5 text-[16px] leading-[1.6] text-[#1E1B2E] sm:text-[17px]">
            Enter a monthly charge from a quote to see how the discount works.
            This is an example, not a quote.
          </p>
        </div>

        {/* Calculator Box */}
        <div className="mt-10 grid grid-cols-1 overflow-hidden rounded-[34px] border border-[#E3E8F4] bg-white shadow-[0_30px_60px_rgba(10,20,70,0.08)] lg:grid-cols-[420px_1fr]">
          {/* Left Inputs */}
          <div className="flex flex-col gap-1.5 bg-[linear-gradient(157deg,#FFF4FA_0%,#F3EEFF_100%)] px-6 py-9 sm:px-9 sm:py-10">
            <p
              className="text-[11px] font-extrabold tracking-[0.14em] text-[#E0127C] uppercase"
              style={{ fontFamily: "var(--font-poppins), sans-serif" }}
            >
              EXAMPLE ONLY
            </p>
            <h3
              className="mt-1 text-[26px] font-extrabold tracking-[-0.01em] text-[#0A1446]"
              style={{ fontFamily: "var(--font-poppins), sans-serif" }}
            >
              Your numbers
            </h3>
            <p className="text-[14px] leading-[1.6] text-[#1E1B2E]">
              Use the eligible recurring monthly charge from your written quote.
            </p>

            {/* Eligible monthly charge */}
            <label
              htmlFor="calc-monthly-charge"
              className="mt-4 text-[13px] font-extrabold text-[#0A1446]"
              style={{ fontFamily: "var(--font-poppins), sans-serif" }}
            >
              Eligible monthly charge
            </label>
            <div className="relative mt-1 flex h-[56px] items-center rounded-[16px] border-2 border-[#D6DDEE] bg-white px-4 focus-within:border-[#7B3FE4]">
              <span
                aria-hidden="true"
                className="mr-2 text-[18px] font-extrabold text-[#5B6480]"
                style={{ fontFamily: "var(--font-poppins), sans-serif" }}
              >
                £
              </span>
              <input
                id="calc-monthly-charge"
                type="number"
                min="0"
                step="0.01"
                placeholder="0.00"
                value={monthlyInput}
                onChange={(e) => setMonthlyInput(e.target.value)}
                className="w-full bg-transparent text-[18px] font-bold text-[#0A1446] placeholder-[#757575] focus:outline-none"
                style={{ fontFamily: "var(--font-poppins), sans-serif" }}
              />
            </div>
            <p className="text-[12.5px] leading-[1.5] text-[#5B6480]">
              Recurring charges only — not hardware or installation.
            </p>

            {/* Contract length */}
            <label
              htmlFor="calc-contract-length"
              className="mt-4 text-[13px] font-extrabold text-[#0A1446]"
              style={{ fontFamily: "var(--font-poppins), sans-serif" }}
            >
              Contract length (months)
            </label>
            <input
              id="calc-contract-length"
              type="number"
              min="6"
              max="60"
              value={monthsInput}
              onChange={(e) => setMonthsInput(e.target.value)}
              className="mt-1 h-[56px] w-full rounded-[16px] border-2 border-[#D6DDEE] bg-white px-4 text-[18px] font-bold text-[#0A1446] focus:border-[#7B3FE4] focus:outline-none"
              style={{ fontFamily: "var(--font-poppins), sans-serif" }}
            />
            <p className="text-[12.5px] leading-[1.5] text-[#5B6480]">
              As shown on your quote, between 6 and 60 months.
            </p>
          </div>

          {/* Right Results & Chart */}
          <div className="flex flex-col justify-between p-6 sm:p-9">
            {/* 3 KPI tiles */}
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3">
              <div className="rounded-[20px] bg-[#0E0628] p-[18px]">
                <p
                  className="text-[10.5px] font-extrabold tracking-[0.12em] text-white/75 uppercase"
                  style={{ fontFamily: "var(--font-poppins), sans-serif" }}
                >
                  YOU COULD SAVE
                </p>
                <p
                  className="mt-1.5 text-[28px] leading-none font-extrabold text-[#FFD58A]"
                  style={{ fontFamily: "var(--font-poppins), sans-serif" }}
                >
                  {hasCharge ? formatGBP(totalSaving) : "£–"}
                </p>
              </div>

              <div className="rounded-[20px] bg-[#F6F7FB] p-[18px]">
                <p
                  className="text-[10.5px] font-extrabold tracking-[0.12em] text-[#1E1B2E]/75 uppercase"
                  style={{ fontFamily: "var(--font-poppins), sans-serif" }}
                >
                  MONTHS 1–6
                </p>
                <p
                  className="mt-1.5 text-[28px] leading-none font-extrabold text-[#0A1446]"
                  style={{ fontFamily: "var(--font-poppins), sans-serif" }}
                >
                  {hasCharge ? formatGBP(discountedMonthly) : "£–"}
                </p>
              </div>

              <div className="rounded-[20px] bg-[#F6F7FB] p-[18px]">
                <p
                  className="text-[10.5px] font-extrabold tracking-[0.12em] text-[#1E1B2E]/75 uppercase"
                  style={{ fontFamily: "var(--font-poppins), sans-serif" }}
                >
                  FROM MONTH 7
                </p>
                <p
                  className="mt-1.5 text-[28px] leading-none font-extrabold text-[#0A1446]"
                  style={{ fontFamily: "var(--font-poppins), sans-serif" }}
                >
                  {hasCharge ? formatGBP(parsedCharge) : "£–"}
                </p>
              </div>
            </div>

            {/* Dynamic Bar Chart */}
            <div className="mt-6">
              <div
                aria-label={`Monthly payment comparison bar chart across ${clampedMonths} months`}
                className="flex h-[170px] items-end gap-1.5 border-b-2 border-[#E3E8F4] px-1 pb-1"
              >
                {bars.map((bar) => (
                  <div
                    key={bar.monthNumber}
                    title={`Month ${bar.monthNumber}: ${
                      bar.isDiscounted
                        ? hasCharge
                          ? `${formatGBP(discountedMonthly)} (25% off)`
                          : "Discounted month"
                        : hasCharge
                          ? `${formatGBP(parsedCharge)} (Standard)`
                          : "Standard price"
                    }`}
                    className={`min-w-0 flex-1 rounded-t-[4px] transition-all duration-300 ${
                      bar.isDiscounted
                        ? "h-[75%] bg-[linear-gradient(180deg,#E0127C_0%,#7B3FE4_100%)]"
                        : "h-full bg-[#C9D1E4]"
                    }`}
                  />
                ))}
              </div>

              <div className="mt-2 flex items-center justify-between text-[11.5px] font-bold text-[#5B6480]">
                <span>Month 1</span>
                <span>Month {clampedMonths}</span>
              </div>

              {/* Legend */}
              <div className="mt-3.5 flex flex-wrap items-center gap-5">
                <span className="flex items-center gap-2 text-[13px] text-[#4A5372]">
                  <span
                    aria-hidden="true"
                    className="h-[14px] w-[14px] rounded-[4px] bg-[linear-gradient(180deg,#E0127C_0%,#7B3FE4_100%)]"
                  />
                  <span>Discounted month</span>
                </span>
                <span className="flex items-center gap-2 text-[13px] text-[#4A5372]">
                  <span
                    aria-hidden="true"
                    className="h-[14px] w-[14px] rounded-[4px] bg-[#C9D1E4]"
                  />
                  <span>Standard price</span>
                </span>
              </div>
            </div>

            <p className="mt-4 text-[12.5px] leading-[1.6] text-[#5B6480]">
              The saving is 25% of the eligible monthly charge for 6 months. It
              doesn’t include scheduled price rises, VAT changes, usage or
              one-off charges. Your quote shows the actual amounts.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
