import Image from "next/image";

export default function HolidayBottomCta() {
  return (
    <section className="bg-white px-4 pt-4 pb-16 sm:px-8 lg:px-[120px] lg:pb-24">
      <div className="relative mx-auto flex max-w-[1200px] flex-col justify-between gap-[30px] overflow-hidden rounded-[36px] bg-[#12081F] px-7 py-12 sm:p-14 lg:flex-row lg:items-center">
        {/* Ambient glows */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(circle at 90% 10%, rgba(224, 18, 124, 0.4) 0%, rgba(224, 18, 124, 0) 45%), radial-gradient(circle at 0% 100%, rgba(123, 63, 228, 0.4) 0%, rgba(123, 63, 228, 0) 50%)",
          }}
        />

        <div className="relative z-10 max-w-[615px] text-left">
          <h2
            className="text-[32px] leading-[1.1] font-bold tracking-[-0.01em] text-white sm:text-[40px] lg:text-[44px]"
            style={{ fontFamily: "var(--font-poppins), sans-serif" }}
          >
            Start 2027 connected
          </h2>
          <p className="mt-2.5 text-[16.5px] leading-[1.6] text-white/80">
            Request a written quote by 31 January 2027 — and take your time to
            decide.
          </p>
        </div>

        <div className="relative z-10 flex w-full shrink-0 flex-col gap-3 sm:w-auto sm:flex-row">
          <a
            href="#request-quote"
            className="inline-flex h-[52px] items-center justify-center gap-2 rounded-[12px] bg-[linear-gradient(90deg,#F0168A_0%,#E0127C_50%,#C8106E_100%)] px-7 text-[16px] font-semibold text-white shadow-[0_10px_26px_rgba(224,18,124,0.4)] transition hover:brightness-105"
            style={{ fontFamily: "var(--font-poppins), sans-serif" }}
          >
            <span>Request a quote</span>
            <Image
              src="/Images/holiday-sales-promotions/icons/btn-arrow-right.svg"
              alt=""
              width={16}
              height={16}
            />
          </a>

          <a
            href="#offer-terms"
            className="inline-flex h-[52px] items-center justify-center rounded-[12px] border-2 border-white/50 px-7 text-[16px] font-semibold text-white transition hover:bg-white/10"
            style={{ fontFamily: "var(--font-poppins), sans-serif" }}
          >
            Offer terms
          </a>
        </div>
      </div>
    </section>
  );
}
