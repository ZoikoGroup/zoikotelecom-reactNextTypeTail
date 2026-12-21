"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";

const POPPINS = { fontFamily: "var(--font-poppins), sans-serif" } as const;

const OFFER_POINTS = [
  "Business broadband or hosted voice",
  "Written quote from our sales team first",
  "Standard price from month 7",
] as const;

/**
 * Holiday Sale popup for the homepage.
 *
 * Deliberately stores nothing (no localStorage / sessionStorage / cookie):
 * it opens on every homepage visit, every refresh, every client-side
 * navigation back to "/", and when the page is restored from the browser's
 * back/forward cache.
 */
export default function HolidaySalePopup() {
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(false); // drives the fade/scale
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  const open = useCallback(() => {
    setIsOpen(true);
    // next frame so the transition runs from the hidden state
    requestAnimationFrame(() => setIsVisible(true));
  }, []);

  const close = useCallback(() => {
    setIsVisible(false);
    window.setTimeout(() => setIsOpen(false), 200);
  }, []);

  // Open on every mount (refresh, first load, navigating back to the homepage)
  useEffect(() => {
    const t = window.setTimeout(open, 400);

    // Back/forward cache restores keep the old (closed) state, so reopen.
    const onPageShow = (e: PageTransitionEvent) => {
      if (e.persisted) open();
    };
    window.addEventListener("pageshow", onPageShow);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("pageshow", onPageShow);
    };
  }, [open]);

  // Esc to close, lock background scroll, move focus into the dialog
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    closeBtnRef.current?.focus({ preventScroll: true });
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen, close]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="holiday-popup-title"
      onClick={close}
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-[#0E0628]/70 p-3 backdrop-blur-[2px] transition-opacity duration-200 motion-reduce:transition-none sm:p-6 ${
        isVisible ? "opacity-100" : "opacity-0"
      }`}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`relative flex max-h-[calc(100dvh-1.5rem)] w-full max-w-[400px] flex-col overflow-hidden rounded-[24px] bg-[#0E0628] shadow-[0_40px_80px_rgba(14,6,40,0.5)] transition-transform duration-200 motion-reduce:transition-none sm:max-h-[calc(100dvh-3rem)] md:max-w-[860px] md:flex-row md:rounded-[32px] ${
          isVisible ? "scale-100" : "scale-95"
        }`}
      >
        {/* Close */}
        <button
          ref={closeBtnRef}
          type="button"
          onClick={close}
          aria-label="Close holiday sale popup"
          className="absolute top-3 right-3 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-[#0E0628] shadow-md transition hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFD58A]"
        >
          <svg
            viewBox="0 0 24 24"
            className="h-4 w-4"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="M5 5l14 14M19 5L5 19" />
          </svg>
        </button>

        {/* ===== Visual panel: 25% ===== */}
        <div className="relative flex min-h-[170px] shrink-0 flex-col justify-end overflow-hidden bg-[linear-gradient(141deg,#E0127C_0%,#7B3FE4_100%)] p-6 sm:min-h-[200px] md:min-h-[480px] md:w-[46%] md:p-9">
          <Image
            src="/Images/holiday-sales-promotions/offer-wrapped-gifts.webp"
            alt=""
            fill
            priority
            sizes="(min-width: 768px) 400px, 400px"
            className="object-cover opacity-55"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[linear-gradient(180deg,rgba(14,6,40,0)_35%,#0E0628_100%)] md:bg-[linear-gradient(90deg,rgba(14,6,40,0)_45%,#0E0628_100%)]"
          />

          <div className="relative z-10">
            <span className="inline-flex items-center rounded-full bg-[#FFD58A] px-3 py-1 text-[11px] font-extrabold tracking-[0.14em] text-[#3A2200] uppercase" style={POPPINS}>
              Holiday sale
            </span>
            <div className="mt-2 flex items-baseline text-[#FFD58A] drop-shadow-[0_12px_30px_rgba(0,0,0,0.4)]">
              <span className="text-[76px] leading-[0.85] font-extrabold sm:text-[88px] md:text-[128px]" style={POPPINS}>
                25
              </span>
              <span className="text-[38px] leading-none font-extrabold sm:text-[44px] md:text-[60px]" style={POPPINS}>
                %
              </span>
              <span className="ml-2 text-[22px] font-extrabold text-white md:hidden" style={POPPINS}>
                off for 6 months
              </span>
            </div>
            <p className="mt-2 hidden text-[24px] font-extrabold text-white md:block" style={POPPINS}>
              off for 6 months
            </p>
          </div>
        </div>

        {/* ===== Content panel ===== */}
        <div className="flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto overscroll-contain p-6 sm:p-8 md:justify-center md:py-10 md:pr-10 md:pl-4">
          <p className="flex items-center gap-2 text-[11px] font-extrabold tracking-[0.16em] text-[#FFD58A] uppercase" style={POPPINS}>
            <span aria-hidden="true" className="h-[2px] w-6 bg-[#FFD58A]" />
            Start 2027 connected
          </p>

          <h2
            id="holiday-popup-title"
            className="text-[22px] leading-[1.2] font-extrabold tracking-[-0.01em] text-white sm:text-[26px] md:text-[30px]"
            style={POPPINS}
          >
            Business broadband &amp; hosted voice, for less in the new year
          </h2>

          <p className="text-[14px] leading-[1.6] text-white/80 md:text-[15px]">
            25% off the first 6 months of eligible recurring charges on a new
            approved contract. Standard price after that.
          </p>

          <ul className="mt-1 flex flex-col gap-2">
            {OFFER_POINTS.map((point) => (
              <li key={point} className="flex items-center gap-2.5">
                <span className="flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-full bg-[#E0127C]">
                  <Image
                    src="/Images/holiday-sales-promotions/icons/offer-check-pink.svg"
                    alt=""
                    width={12}
                    height={12}
                  />
                </span>
                <span className="text-[13.5px] leading-[1.5] text-white md:text-[14.5px]">
                  {point}
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-1 inline-flex w-fit items-center gap-2 rounded-full border border-[#FFD58A]/50 bg-[#FFD58A]/[0.14] py-1.5 pr-3.5 pl-2">
            <span
              aria-hidden="true"
              className="h-2 w-2 shrink-0 rounded-full bg-[#FFD58A] shadow-[0_0_0_4px_rgba(255,213,138,0.25)]"
            />
            <span className="text-[12.5px] font-bold text-[#FFE7B8]">
              Request quotes 4–31 January 2027
            </span>
          </div>

          <div className="mt-3 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
            <Link
              href="/holiday-sales-promotions#request-quote"
              onClick={close}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-[12px] bg-[linear-gradient(90deg,#F0168A_0%,#E0127C_50%,#C8106E_100%)] px-6 text-[15px] font-semibold text-white shadow-[0_10px_26px_rgba(224,18,124,0.4)] transition hover:brightness-105"
              style={POPPINS}
            >
              Request a quote
              <Image
                src="/Images/holiday-sales-promotions/icons/btn-arrow-right.svg"
                alt=""
                width={16}
                height={16}
              />
            </Link>
            <Link
              href="/holiday-sales-promotions"
              onClick={close}
              className="inline-flex h-12 items-center justify-center rounded-[12px] border-2 border-white/80 bg-white/[0.04] px-6 text-[15px] font-semibold text-white transition hover:bg-white/15"
              style={POPPINS}
            >
              View the offer
            </Link>
          </div>

          <p className="mt-1 text-[11.5px] leading-[1.5] text-white/55">
            Eligible UK businesses only. Terms and conditions apply.
          </p>
        </div>
      </div>
    </div>
  );
}
