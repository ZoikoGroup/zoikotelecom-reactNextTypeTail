import Image from "next/image";
import Link from "next/link";
import { COMPANIES_HOUSE_URL } from "./LeadershipBoardHero";

export default function GovernanceOutOfDateCta() {
  return (
    <div className="w-full px-6 sm:px-10 lg:px-[120px]">
      <section
        aria-labelledby="leadership-cta-heading"
        className="relative mx-auto flex w-full max-w-[1200px] flex-col items-start justify-center gap-[30px] overflow-hidden rounded-[36px] bg-[#12081F] p-8 sm:p-[56px] lg:flex-row lg:items-center"
      >
        {/* Radial glow accents */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 90% 10%, rgba(224, 18, 124, 0.4) 0%, rgba(224, 18, 124, 0) 45%), radial-gradient(circle at 0% 100%, rgba(123, 63, 228, 0.4) 0%, rgba(123, 63, 228, 0) 50%)",
          }}
        />

        {/* Left Copy */}
        <div className="relative z-10 flex w-full flex-col gap-[10px] lg:w-[848.77px]">
          <h2
            id="leadership-cta-heading"
            className="text-[32px] font-bold leading-[1.1] tracking-[-0.01em] text-white sm:text-[44px]"
            style={{ fontFamily: "var(--font-poppins), sans-serif" }}
          >
            Something out of date?
          </h2>

          <p className="text-[16.5px] font-normal leading-[1.6] text-white/80">
            The public register is the source of truth. If our page doesn’t
            match it, let us know.
          </p>
        </div>

        {/* Right Stacked Buttons */}
        <div className="relative z-10 w-full shrink-0 lg:w-[209.23px] lg:pt-[32px]">
          <div className="flex w-full flex-col gap-[12px]">
            <Link
              href="/contact"
              className="inline-flex w-full items-center justify-center gap-[8px] whitespace-nowrap rounded-[12px] border-2 border-transparent px-[28px] py-[13.5px] text-[16px] font-semibold text-white shadow-[0px_10px_26px_0px_rgba(224,18,124,0.4)] transition hover:brightness-110"
              style={{
                fontFamily: "var(--font-poppins), sans-serif",
                background:
                  "linear-gradient(90deg, rgba(240, 22, 138, 1) 0%, rgba(224, 18, 124, 1) 50%, rgba(200, 16, 110, 1) 100%)",
              }}
            >
              <span>Contact us</span>
              <Image
                src="/Images/leadership-board/icons/icon-btn-arrow.svg"
                alt=""
                width={16}
                height={16}
                className="h-[16px] w-[16px] shrink-0"
              />
            </Link>

            <a
              href={COMPANIES_HOUSE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center whitespace-nowrap rounded-[12px] border-2 border-white/50 px-[28px] py-[13.5px] text-[16px] font-semibold text-white transition hover:bg-white/10"
              style={{ fontFamily: "var(--font-poppins), sans-serif" }}
            >
              Companies House
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
