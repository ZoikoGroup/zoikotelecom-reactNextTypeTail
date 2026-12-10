import Image from "next/image";
import Link from "next/link";

const HERO_CHIPS = [
  {
    icon: "/Images/footer-mobile-mobile-plans/icons/chip-sim-only.svg",
    label: "SIM-only",
  },
  {
    icon: "/Images/footer-mobile-mobile-plans/icons/chip-4g-5g.svg",
    label: "4G and 5G where available",
  },
  {
    icon: "/Images/footer-mobile-mobile-plans/icons/chip-prices.svg",
    label: "Prices on the plans page",
  },
] as const;

const PHONE_ROWS = [
  {
    icon: "/Images/footer-mobile-mobile-plans/icons/phone-data.svg",
    label: "Data",
    kind: "pill" as const,
  },
  {
    icon: "/Images/footer-mobile-mobile-plans/icons/phone-calls.svg",
    label: "Calls",
    kind: "pill" as const,
  },
  {
    icon: "/Images/footer-mobile-mobile-plans/icons/phone-texts.svg",
    label: "Texts",
    kind: "pill" as const,
  },
  {
    icon: "/Images/footer-mobile-mobile-plans/icons/phone-signal.svg",
    label: "Signal",
    kind: "bars" as const,
  },
] as const;

const FLOATING_BADGES = [
  {
    label: "Keep your number",
    icon: "/Images/footer-mobile-mobile-plans/icons/float-keep-number.svg",
    bg: "#E0127C",
    positionClass: "lg:top-[40px] lg:left-[70px]",
  },
  {
    label: "No new phone needed",
    icon: "/Images/footer-mobile-mobile-plans/icons/float-no-new-phone.svg",
    bg: "#1FB58F",
    positionClass: "lg:top-[20px] lg:left-[930px]",
  },
  {
    label: "eSIM on compatible phones",
    icon: "/Images/footer-mobile-mobile-plans/icons/float-esim.svg",
    bg: "#3D7BFF",
    positionClass: "lg:top-[400px] lg:left-[90px]",
  },
  {
    label: "30-day or longer plans",
    icon: "/Images/footer-mobile-mobile-plans/icons/float-plan-length.svg",
    bg: "#7B3FE4",
    positionClass: "lg:top-[410px] lg:left-[800px]",
  },
] as const;

export default function MobilePlansHero() {
  return (
    <section
      className="relative overflow-hidden px-4 pt-12 pb-10 sm:px-8 lg:px-10 lg:pt-[46px] lg:pb-[32px]"
      style={{
        backgroundImage:
          "radial-gradient(circle at 15% 10%, #E9E1FF 0%, transparent 40%), radial-gradient(circle at 90% 30%, #FFE0EF 0%, transparent 38%), linear-gradient(180deg, #F6F3FF 0%, #FFFFFF 100%)",
      }}
    >
      {/* Subtle architectural background pattern */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          maskImage: "linear-gradient(180deg, black 0%, transparent 70%)",
          WebkitMaskImage:
            "linear-gradient(180deg, black 0%, transparent 70%)",
        }}
      >
        <Image
          src="/Images/footer-mobile-mobile-plans/hero-grid-pattern.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </div>

      <div className="relative mx-auto flex max-w-[1200px] flex-col items-center text-center">
        {/* Top Eyebrow Badge */}
        <div className="inline-flex items-center gap-2 rounded-full border border-[#E3E8F4] bg-white py-[7px] pr-3.5 pl-2 shadow-[0_2px_10px_rgba(10,20,70,0.04)]">
          <span className="flex h-[22px] w-[22px] items-center justify-center rounded-full bg-[#7B3FE4]">
            <Image
              src="/Images/footer-mobile-mobile-plans/icons/badge-sim-only.svg"
              alt=""
              width={13}
              height={13}
            />
          </span>
          <span className="text-[12px] font-extrabold tracking-[0.1em] text-[#7B3FE4] uppercase">
            MOBILE · SIM-ONLY
          </span>
        </div>

        {/* Display Heading */}
        <h1
          className="mt-4 max-w-[960px] text-[38px] leading-[1.06] font-extrabold tracking-[-0.02em] text-[#0A1446] sm:text-[56px] lg:text-[76px] lg:leading-[1.02]"
          style={{ fontFamily: "var(--font-poppins), sans-serif" }}
        >
          Mobile plans for the
          <br />
          <span className="bg-[linear-gradient(90deg,#3D7BFF_0%,#7B3FE4_50%,#E0127C_100%)] bg-clip-text text-transparent">
            phone you love
          </span>
        </h1>

        {/* Lead Paragraph */}
        <p className="mt-4 max-w-[640px] text-[16px] leading-[1.6] font-normal text-[#3A4466] sm:text-[18px]">
          Keep your phone and choose a SIM-only plan. See what a plan includes,
          check coverage, and compare our current plans.
        </p>

        {/* Action Buttons */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/ee-mobile-plans"
            className="inline-flex h-[52px] items-center gap-2 rounded-[12px] bg-[linear-gradient(90deg,#F0168A_0%,#E0127C_50%,#C8106E_100%)] px-6 text-[15px] font-semibold text-white shadow-[0_10px_26px_rgba(224,18,124,0.4)] transition hover:brightness-105"
          >
            <span>See SIM-only plans</span>
            <Image
              src="/Images/footer-mobile-mobile-plans/icons/btn-arrow-right.svg"
              alt=""
              width={16}
              height={16}
            />
          </Link>
          <a
            href="#start-here"
            className="inline-flex h-[52px] items-center justify-center rounded-[12px] border-2 border-[#0A1446] bg-white px-6 text-[15px] font-extrabold text-[#0A1446] transition hover:bg-[#F5F7FC]"
          >
            Help me choose
          </a>
        </div>

        {/* Highlight Chips */}
        <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
          {HERO_CHIPS.map((chip) => (
            <span
              key={chip.label}
              className="inline-flex items-center gap-2 rounded-full border border-[#E3E8F4] bg-white px-3.5 py-2 text-[13px] font-bold text-[#0A1446] shadow-[0_2px_8px_rgba(10,20,70,0.03)]"
            >
              <Image src={chip.icon} alt="" width={16} height={16} />
              <span>{chip.label}</span>
            </span>
          ))}
        </div>

        {/* Hero Visual Showcase */}
        <div className="relative mt-9 w-full max-w-[1200px] lg:h-[530px]">
          {/* Left lifestyle card */}
          <div className="hidden lg:block lg:absolute lg:top-[54px] lg:left-[94px] lg:h-[348px] lg:w-[348px] lg:-rotate-6 lg:overflow-hidden lg:rounded-[30px] lg:border-[8px] lg:border-white lg:bg-[linear-gradient(135deg,#7B3FE4_0%,#E0127C_100%)] lg:shadow-[0_30px_60px_rgba(10,20,70,0.22)]">
            <Image
              src="/Images/footer-mobile-mobile-plans/hero-phone-left.webp"
              alt="Person holding and using a smartphone outdoors"
              fill
              sizes="360px"
              className="object-cover"
            />
          </div>

          {/* Right lifestyle card */}
          <div className="hidden lg:block lg:absolute lg:top-[36px] lg:left-[746px] lg:h-[344px] lg:w-[344px] lg:rotate-[5deg] lg:overflow-hidden lg:rounded-[30px] lg:border-[8px] lg:border-white lg:bg-[linear-gradient(135deg,#7B3FE4_0%,#E0127C_100%)] lg:shadow-[0_30px_60px_rgba(10,20,70,0.22)]">
            <Image
              src="/Images/footer-mobile-mobile-plans/hero-phone-right.webp"
              alt="Person smiling while checking messages on their smartphone"
              fill
              sizes="360px"
              className="object-cover"
            />
          </div>

          {/* Center Phone Mockup */}
          <div className="relative z-10 mx-auto w-full max-w-[270px] rounded-[46px] bg-[#0A1446] p-[12px] shadow-[0_40px_80px_rgba(10,20,70,0.3)] lg:absolute lg:top-[10px] lg:left-[465px] lg:h-[520px]">
            <div className="relative flex h-full flex-col rounded-[36px] bg-[linear-gradient(180deg,#3D7BFF_0%,#7B3FE4_100%)] px-[18px] pt-[50px] pb-[24px] text-left">
              {/* Top Phone Notch */}
              <div
                aria-hidden="true"
                className="absolute top-[12px] left-1/2 h-[20px] w-[76px] -translate-x-1/2 rounded-[12px] bg-[#0A1446]"
              />

              <span className="text-[10px] font-extrabold tracking-[0.16em] text-white/80 uppercase">
                YOUR PLAN
              </span>
              <p
                className="mt-0.5 pb-2 text-[22px] leading-[1.25] font-extrabold text-white"
                style={{ fontFamily: "var(--font-poppins), sans-serif" }}
              >
                What’s included
              </p>

              <div className="mt-1 flex flex-col gap-[7px]">
                {PHONE_ROWS.map((row) => (
                  <div
                    key={row.label}
                    className="flex items-center justify-between gap-[10px] rounded-[16px] bg-white/[0.16] p-[12px]"
                  >
                    <div className="flex items-center gap-[10px]">
                      <span className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-[10px] bg-white">
                        <Image src={row.icon} alt="" width={18} height={18} />
                      </span>
                      <span className="text-[13px] font-bold text-white">
                        {row.label}
                      </span>
                    </div>

                    {row.kind === "pill" ? (
                      <span className="h-[8px] w-[58px] rounded-[4px] bg-white/[0.35]" />
                    ) : (
                      <span
                        aria-hidden="true"
                        className="flex h-[26px] items-end gap-[4px]"
                      >
                        <span className="h-[8px] w-[9px] rounded-[3px] bg-white" />
                        <span className="h-[13px] w-[9px] rounded-[3px] bg-white" />
                        <span className="h-[19px] w-[9px] rounded-[3px] bg-white" />
                        <span className="h-[26px] w-[9px] rounded-[3px] bg-white opacity-40" />
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Floating Feature Cards */}
          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:mt-0 lg:block">
            {FLOATING_BADGES.map((badge) => (
              <div
                key={badge.label}
                className={`z-20 flex items-center gap-[10px] rounded-[18px] bg-white py-[10px] pr-4 pl-2.5 text-left shadow-[0_18px_36px_rgba(10,20,70,0.18)] lg:absolute ${badge.positionClass}`}
              >
                <span
                  className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-[12px]"
                  style={{ backgroundColor: badge.bg }}
                >
                  <Image src={badge.icon} alt="" width={17} height={17} />
                </span>
                <span className="text-[13.5px] font-extrabold text-[#0A1446] whitespace-nowrap">
                  {badge.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
