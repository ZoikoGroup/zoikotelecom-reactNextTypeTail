import Image from "next/image";
import Link from "next/link";

const SWITCH_CODES = [
  {
    subtitle: "Keep your number",
    code: "PAC",
    instruction: "Text PAC to 65075",
  },
  {
    subtitle: "Get a new number",
    code: "STAC",
    instruction: "Text STAC to 75075",
  },
] as const;

const SWITCH_STEPS = [
  "Text your current provider for a code — the reply also tells you about any charges to leave.",
  "Choose your new plan and give us the code when asked.",
  "Your number moves over on the agreed day.",
] as const;

export default function SwitchingNumberSection() {
  return (
    <section
      id="switching"
      className="bg-white px-4 py-12 sm:px-8 lg:px-10 lg:py-14"
    >
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 overflow-hidden rounded-[34px] bg-[#060E30] lg:grid-cols-2">
        {/* Left column: SMS mockup */}
        <div className="relative flex min-h-[460px] items-center justify-center bg-[linear-gradient(133deg,#3D7BFF_0%,#7B3FE4_100%)] p-8 sm:p-10 lg:min-h-[650px]">
          <Image
            src="/Images/footer-mobile-mobile-plans/switching-text-bg.webp"
            alt=""
            fill
            sizes="(min-width: 1024px) 600px, 100vw"
            className="object-cover opacity-40"
          />

          <div className="relative z-10 flex w-full max-w-[290px] flex-col items-center rounded-[42px] border-[10px] border-white bg-[#0A1446] px-4 pt-[46px] pb-6 shadow-[0_40px_80px_rgba(0,0,0,0.5)]">
            {/* Top notch */}
            <div
              aria-hidden="true"
              className="absolute top-[12px] left-1/2 h-[20px] w-[80px] -translate-x-1/2 rounded-[12px] bg-black"
            />

            {/* Header */}
            <div className="flex w-full items-center gap-2.5 border-b border-white/[0.12] pb-2.5">
              <span className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-full bg-[#E0127C] text-[12px] font-extrabold text-white">
                65
              </span>
              <span className="text-[13px] font-extrabold text-white">
                65075
              </span>
            </div>

            <div className="mt-3 flex w-full flex-col gap-3 px-2.5">
              <div className="ml-auto rounded-t-[18px] rounded-bl-[18px] rounded-br-[6px] bg-[#3D7BFF] px-3.5 py-[11px] text-[16px] font-extrabold text-white">
                PAC
              </div>

              <div className="mr-auto max-w-[215px] rounded-t-[18px] rounded-br-[18px] rounded-bl-[6px] bg-white/[0.12] px-3.5 py-2.5 text-[13px] leading-[1.4] text-white">
                Your PAC is ABC123456.
                <br />
                It’s valid for 30 days.
              </div>

              <div className="mr-auto rounded-t-[18px] rounded-br-[18px] rounded-bl-[6px] bg-white/[0.12] px-3.5 py-2.5 text-[13px] leading-[1.4] text-white opacity-60">
                Example message
              </div>
            </div>
          </div>
        </div>

        {/* Right column: instructions & codes */}
        <div className="flex flex-col justify-center p-8 sm:p-11 lg:px-[44px] lg:py-[49px]">
          <p className="text-[11px] font-extrabold tracking-[0.16em] text-[#9EC0FF] uppercase">
            SWITCHING
          </p>
          <h2
            className="mt-2.5 text-[28px] leading-[1.2] font-extrabold tracking-[-0.01em] text-white sm:text-[32px]"
            style={{ fontFamily: "var(--font-poppins), sans-serif" }}
          >
            Keep your number when you switch
          </h2>
          <p className="mt-3 text-[15px] leading-[1.6] text-white/85">
            In the UK you can get a switching code from your current provider by
            text. It’s free.
          </p>

          <div className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            {SWITCH_CODES.map((item) => (
              <div
                key={item.code}
                className="rounded-[20px] border border-white/15 bg-white/[0.07] p-5"
              >
                <p className="text-[15px] font-extrabold text-white">
                  {item.subtitle}
                </p>
                <p
                  className="mt-1.5 text-[22px] leading-[1.2] font-extrabold tracking-[0.04em] text-[#FFD58A]"
                  style={{ fontFamily: "var(--font-poppins), sans-serif" }}
                >
                  {item.code}
                </p>
                <p className="mt-1.5 text-[13px] leading-[1.6] text-white/80">
                  {item.instruction}
                </p>
              </div>
            ))}
          </div>

          <ol className="mt-6 flex flex-col gap-3">
            {SWITCH_STEPS.map((step, index) => (
              <li key={step} className="flex items-start gap-3.5">
                <span className="mt-0.5 flex h-[30px] w-[30px] shrink-0 items-center justify-center rounded-full bg-[#E0127C] text-[13px] font-extrabold text-white">
                  {index + 1}
                </span>
                <span className="text-[14.5px] leading-[1.6] text-white/90">
                  {step}
                </span>
              </li>
            ))}
          </ol>

          <div className="mt-6">
            <Link
              href="/switch-and-save"
              className="inline-flex h-[50px] w-[196px] items-center justify-center gap-2 rounded-[12px] bg-[linear-gradient(90deg,#F0168A_0%,#E0127C_50%,#C8106E_100%)] text-[15px] font-semibold text-white shadow-[0_10px_26px_rgba(224,18,124,0.4)] transition hover:brightness-105"
            >
              <span>Switch &amp; save</span>
              <Image
                src="/Images/footer-mobile-mobile-plans/icons/btn-arrow-right.svg"
                alt=""
                width={16}
                height={16}
              />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
