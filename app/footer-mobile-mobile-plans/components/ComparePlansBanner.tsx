import Image from "next/image";
import Link from "next/link";

export default function ComparePlansBanner() {
  return (
    <section className="overflow-hidden bg-[linear-gradient(142deg,#E0127C_0%,#7B3FE4_56%,#3D7BFF_100%)]">
      <div className="mx-auto grid min-h-[340px] max-w-[1200px] grid-cols-1 items-center lg:grid-cols-[1.2fr_1fr]">
        <div className="px-4 py-12 sm:px-8 lg:px-11 lg:py-12">
          <p className="text-[11px] font-extrabold tracking-[0.16em] text-[#FFD58A] uppercase">
            OUR PLANS
          </p>
          <h2
            className="mt-2.5 text-[30px] leading-[1.15] font-extrabold tracking-[-0.01em] text-white sm:text-[34px]"
            style={{ fontFamily: "var(--font-poppins), sans-serif" }}
          >
            Ready to compare plans?
          </h2>
          <p className="mt-3 max-w-[520px] text-[15px] leading-[1.6] text-white/90">
            Our SIM-only plans page shows current plans, prices and terms. Prices
            aren’t repeated here, so you always see the latest.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-4">
            <Link
              href="/ee-mobile-plans"
              className="inline-flex h-[52px] items-center gap-2 rounded-full bg-white px-6 text-[16px] font-extrabold text-[#0A1446] shadow-[0_8px_22px_rgba(10,20,70,0.14)] transition hover:bg-[#F5F7FC]"
            >
              <span>See SIM-only plans</span>
              <Image
                src="/Images/footer-mobile-mobile-plans/icons/btn-arrow-dark.svg"
                alt=""
                width={16}
                height={16}
              />
            </Link>

            <Link
              href="/sim-only-plans"
              className="inline-flex h-[52px] items-center justify-center rounded-[12px] border-2 border-white/85 bg-white/[0.04] px-7 text-[16px] font-semibold text-white transition hover:bg-white/15"
            >
              Need a phone too?
            </Link>
          </div>
        </div>

        <div className="relative h-[260px] w-full sm:h-[320px] lg:h-[340px] lg:[mask-image:linear-gradient(90deg,transparent_0%,black_35%)] lg:[-webkit-mask-image:linear-gradient(90deg,transparent_0%,black_35%)]">
          <Image
            src="/Images/footer-mobile-mobile-plans/compare-phone-hand.webp"
            alt="Hand holding a smartphone comparing mobile plans"
            fill
            sizes="(min-width: 1024px) 520px, 100vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
