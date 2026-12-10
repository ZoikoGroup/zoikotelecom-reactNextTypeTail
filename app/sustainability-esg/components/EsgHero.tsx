import Image from "next/image";
import Link from "next/link";

const heroChips = [
  {
    label: "Policy approved 4 May 2024",
    icon: "/Images/sustainability-esg/icons/chip-policy-approved.svg",
  },
  {
    label: "No metrics published yet",
    icon: "/Images/sustainability-esg/icons/chip-no-metrics.svg",
  },
  {
    label: "No green buzzwords",
    icon: "/Images/sustainability-esg/icons/chip-no-buzzwords.svg",
  },
] as const;

export default function EsgHero() {
  return (
    <section
      aria-labelledby="esg-hero-heading"
      className="relative w-full overflow-hidden text-white lg:h-[760px]"
      style={{
        background:
          "linear-gradient(152deg, rgba(27, 42, 107, 1) 0%, rgba(91, 47, 184, 1) 57%, rgba(163, 35, 125, 1) 100%)",
      }}
    >
      {/* Forest background image + dark teal/emerald gradient scrims */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(4, 26, 24, 0.97) 0%, rgba(4, 26, 24, 0.9) 38%, rgba(31, 181, 143, 0.22) 68%, rgba(61, 123, 255, 0.18) 100%)",
          }}
        />
        <Image
          src="/Images/sustainability-esg/hero-forest-bg.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-[0.65] mix-blend-soft-light"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(0deg, rgba(4, 26, 24, 0.75) 0%, rgba(4, 26, 24, 0) 45%)",
          }}
        />
      </div>

      {/* Desktop 1440px coordinate container */}
      <div className="relative mx-auto w-full max-w-[1440px] lg:h-[760px]">
        {/* Right-hand globe visual positioned per Figma 1440w spec */}
        <div className="pointer-events-none hidden lg:block lg:absolute lg:left-[640px] lg:top-[40px] lg:h-[660px] lg:w-[760px]">
          <div className="absolute left-[101px] top-[35px] h-[606px] w-[606px]">
            <Image
              src="/Images/sustainability-esg/hero-globe-visual-2ab2cb.png"
              alt="Glass globe resting on moss with a green sprout and wind turbines behind"
              width={606}
              height={606}
              priority
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        {/* Left column + responsive mobile layout */}
        <div className="relative z-10 grid grid-cols-1 items-center gap-10 px-6 py-14 sm:px-10 lg:h-[760px] lg:grid-cols-[540px_minmax(0,1fr)] lg:px-[112.5px] lg:pt-[60px] lg:pb-[90px]">
          <div className="flex w-full max-w-[540px] flex-col gap-[17.2px]">
            {/* Eyebrow */}
            <div className="flex items-center gap-[12px] pt-[22.8px] pb-[1px] opacity-[0.92]">
              <span
                aria-hidden="true"
                className="h-[2px] w-[40px] shrink-0 bg-[#8FF0CF]"
              />
              <span
                className="text-[12.5px] font-bold uppercase tracking-[0.24em] text-[#8FF0CF]"
                style={{ fontFamily: "var(--font-poppins), sans-serif" }}
              >
                About Zoiko
              </span>
            </div>

            {/* Heading */}
            <h1
              id="esg-hero-heading"
              className="pt-[0.8px] text-[48px] font-extrabold leading-[1.02] tracking-[-0.03em] text-white sm:text-[62px] lg:text-[72px]"
              style={{ fontFamily: "var(--font-poppins), sans-serif" }}
            >
              Sustainability
              <br />
              <span className="text-[#8FF0CF]">(ESG)</span>
            </h1>

            {/* Subtitle */}
            <p className="max-w-[520px] pb-[0.585px] text-[19px] font-normal leading-[1.6] text-white/90">
              What we’ve committed to, what we haven’t measured yet,
              <br className="hidden sm:inline" /> and the claims we won’t make
              until we can prove them.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-stretch gap-[12px] pt-[8.81px]">
              <a
                href="#where-we-are"
                className="inline-flex h-[48px] items-center justify-center gap-[8px] rounded-[12px] border-2 border-transparent px-[24px] text-[16px] font-semibold text-white shadow-[0px_10px_26px_0px_rgba(224,18,124,0.4)] transition hover:brightness-110"
                style={{
                  fontFamily: "var(--font-poppins), sans-serif",
                  background:
                    "linear-gradient(90deg, rgba(240, 22, 138, 1) 0%, rgba(224, 18, 124, 1) 50%, rgba(200, 16, 110, 1) 100%)",
                }}
              >
                <span>Explore ESG</span>
                <Image
                  src="/Images/sustainability-esg/icons/icon-btn-arrow.svg"
                  alt=""
                  width={16}
                  height={16}
                  className="h-[16px] w-[16px] shrink-0"
                />
              </a>

              <Link
                href="/legal-esg-policy"
                className="inline-flex h-[48px] items-center justify-center rounded-[12px] border border-white/60 bg-white/[0.06] px-[24px] text-[16px] font-semibold text-white transition hover:bg-white/[0.12]"
                style={{ fontFamily: "var(--font-poppins), sans-serif" }}
              >
                Read the ESG Policy
              </Link>
            </div>

            {/* Status Chips */}
            <div className="flex max-w-[540px] flex-wrap gap-x-[12px] gap-y-[8px] pt-[4.8px]">
              {heroChips.map((chip) => (
                <span
                  key={chip.label}
                  className="inline-flex h-[34px] items-center gap-[7px] rounded-full border border-white/25 bg-white/[0.12] px-[13px] pt-[7px] pb-[8px] text-[12.5px] font-semibold text-white"
                  style={{ fontFamily: "var(--font-poppins), sans-serif" }}
                >
                  <Image
                    src={chip.icon}
                    alt=""
                    width={15}
                    height={15}
                    className="h-[15px] w-[15px] shrink-0"
                  />
                  <span>{chip.label}</span>
                </span>
              ))}
            </div>
          </div>

          {/* Mobile/Tablet hero image */}
          <div className="mx-auto w-full max-w-[480px] lg:hidden">
            <Image
              src="/Images/sustainability-esg/hero-globe-visual-2ab2cb.png"
              alt="Glass globe resting on moss with a green sprout and wind turbines behind"
              width={606}
              height={606}
              className="h-auto w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
