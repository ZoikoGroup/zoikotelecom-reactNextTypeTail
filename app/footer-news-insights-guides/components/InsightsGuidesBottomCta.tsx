import Image from "next/image";
import Link from "next/link";

export default function InsightsGuidesBottomCta() {
  return (
    <section className="relative w-full overflow-hidden bg-[#12081F] px-6 py-14 text-white sm:px-10 lg:px-14">
      {/* Radial glow accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 90% 10%, rgba(224, 18, 124, 0.4) 0%, rgba(224, 18, 124, 0) 45%), radial-gradient(circle at 0% 100%, rgba(123, 63, 228, 0.4) 0%, rgba(123, 63, 228, 0) 50%)",
        }}
      />

      <div className="relative mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-[30px] lg:flex-row lg:items-center">
        {/* Left Copy */}
        <div className="flex max-w-[749px] flex-col gap-[10px]">
          <h2
            className="text-[32px] font-bold leading-[1.12] tracking-[-0.01em] text-white sm:text-[44px] sm:leading-[48.4px]"
            style={{ fontFamily: "var(--font-poppins), sans-serif" }}
          >
            Need help <span className="text-[#F7B9D9]">right now?</span>
          </h2>

          <p className="text-[16.5px] leading-[26.4px] text-white/80">
            Our troubleshooter walks you through safe checks, one step at a
            time.
          </p>
        </div>

        {/* Right Side-by-Side Actions */}
        <div className="flex w-full shrink-0 flex-col gap-3 sm:w-auto sm:flex-row">
          <Link
            href="/support-troubleshoot-a-service"
            className="inline-flex items-center justify-center gap-2 rounded-[12px] px-7 py-[13.5px] text-[16px] font-semibold text-white shadow-[0_10px_26px_rgba(224,18,124,0.4)] transition hover:brightness-110"
            style={{
              fontFamily: "var(--font-poppins), sans-serif",
              background:
                "linear-gradient(90deg, #F0168A 0%, #E0127C 50%, #C8106E 100%)",
            }}
          >
            <span>Technical Support</span>
            <Image
              src="/Images/footer-news-insights-guides/icons/btn-arrow-right.svg"
              alt=""
              width={16}
              height={16}
              className="h-4 w-4 shrink-0"
            />
          </Link>

          <a
            href="#start"
            className="inline-flex items-center justify-center rounded-[12px] border-2 border-white/50 px-7 py-[13.5px] text-[16px] font-semibold text-white transition hover:bg-white/10"
            style={{ fontFamily: "var(--font-poppins), sans-serif" }}
          >
            Start here
          </a>
        </div>
      </div>
    </section>
  );
}
