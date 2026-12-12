import Image from "next/image";

const HERO_PILLS = [
  {
    icon: "/Images/holiday-sales-promotions/icons/pill-icon-calendar.svg",
    label: "No connection promised before Christmas",
  },
  {
    icon: "/Images/holiday-sales-promotions/icons/pill-icon-doc.svg",
    label: "Written quote first",
  },
  {
    icon: "/Images/holiday-sales-promotions/icons/pill-icon-uk.svg",
    label: "For UK businesses",
  },
] as const;

const OFFER_POINTS = [
  "Business broadband or hosted voice",
  "Arranged with our sales team, with a written quote",
  "Standard price from month 7",
] as const;

export default function HolidayHeroAndOffer() {
  return (
    <div className="relative bg-white pb-12">
      {/* Upper dark festive hero */}
      <div className="relative overflow-hidden bg-[linear-gradient(152deg,#1B2A6B_0%,#5B2FB8_57%,#A3237D_100%)] pb-32 lg:pb-40">
        {/* Background overlay texture */}
        <Image
          src="/Images/holiday-sales-promotions/hero-bg-overlay.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-80"
        />

        {/* Right festive scene photo */}
        <div className="pointer-events-none absolute top-[180px] right-0 hidden h-[567px] w-[851px] lg:block">
          <Image
            src="/Images/holiday-sales-promotions/hero-festive-scene.webp"
            alt="Festive connected business workspace scene"
            fill
            priority
            sizes="851px"
            className="object-cover"
          />
        </div>

        {/* Contrast gradient overlays */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(90deg, rgba(14,6,40,0.97) 0%, rgba(14,6,40,0.9) 38%, rgba(14,6,40,0) 66%), linear-gradient(0deg, #11194D 8%, rgba(14,6,40,0) 45%)",
          }}
        />

        <div className="relative mx-auto max-w-[1440px] px-4 pt-16 sm:px-8 lg:px-[120px] lg:pt-[144px]">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,704px)_1fr]">
            {/* Left Copy & Actions */}
            <div className="relative z-10 flex flex-col items-start gap-[17px]">
              <p className="flex items-center gap-3 opacity-90">
                <span
                  aria-hidden="true"
                  className="h-[2px] w-[40px] bg-[#FFD58A]"
                />
                <span
                  className="text-[12.5px] font-bold tracking-[0.24em] text-[#FFD58A] uppercase"
                  style={{ fontFamily: "var(--font-poppins), sans-serif" }}
                >
                  Holiday sales &amp; promotions
                </span>
              </p>

              <h1
                className="text-[44px] leading-[1.02] font-extrabold tracking-[-0.03em] text-white sm:text-[60px] lg:text-[72px]"
                style={{ fontFamily: "var(--font-poppins), sans-serif" }}
              >
                Start 2027
                <br />
                <span className="text-[#FFD58A]">connected</span>
              </h1>

              <p className="max-w-[520px] text-[17px] leading-[1.6] text-white/90 sm:text-[19px]">
                25% off the first 6 months of eligible recurring business
                broadband or hosted voice charges, on a new approved contract.
                Standard price after that.
              </p>

              {/* Status pill */}
              <div className="inline-flex items-center gap-2.5 rounded-full border border-[#FFD58A]/50 bg-[#FFD58A]/[0.14] py-[9px] pr-4 pl-2.5">
                <span
                  aria-hidden="true"
                  className="h-[10px] w-[10px] shrink-0 rounded-full bg-[#FFD58A] shadow-[0_0_0_5px_rgba(255,213,138,0.25)]"
                />
                <span className="text-[13.5px] font-bold text-[#FFE7B8] sm:text-[14px]">
                  Opens 4 January 2027 · request quotes 4–31 January
                </span>
              </div>

              {/* Action buttons */}
              <div className="mt-1 flex flex-wrap items-center gap-3">
                <a
                  href="#request-quote"
                  className="inline-flex h-[52px] items-center justify-center gap-2 rounded-[12px] bg-[linear-gradient(90deg,#F0168A_0%,#E0127C_50%,#C8106E_100%)] px-6 text-[16px] font-semibold text-white shadow-[0_10px_26px_rgba(224,18,124,0.4)] transition hover:brightness-105"
                  style={{ fontFamily: "var(--font-poppins), sans-serif" }}
                >
                  <span>Request a business quote</span>
                  <Image
                    src="/Images/holiday-sales-promotions/icons/btn-arrow-right.svg"
                    alt=""
                    width={16}
                    height={16}
                  />
                </a>
                <a
                  href="#offer-terms"
                  className="inline-flex h-[52px] items-center justify-center rounded-[12px] border border-white/60 bg-white/[0.06] px-6 text-[16px] font-semibold text-white transition hover:bg-white/15"
                  style={{ fontFamily: "var(--font-poppins), sans-serif" }}
                >
                  Read the terms
                </a>
              </div>

              {/* Trust pills */}
              <div className="flex max-w-[520px] flex-wrap items-center gap-3 pt-1">
                {HERO_PILLS.map((pill) => (
                  <span
                    key={pill.label}
                    className="inline-flex h-[34px] items-center gap-[7px] rounded-full border border-white/25 bg-white/[0.12] px-3.5 text-[12.5px] font-semibold text-white"
                    style={{ fontFamily: "var(--font-poppins), sans-serif" }}
                  >
                    <Image src={pill.icon} alt="" width={15} height={15} />
                    <span>{pill.label}</span>
                  </span>
                ))}
              </div>
            </div>

            {/* Right Visual Showcase (Festive ornament + Calendar & Hang Tag) */}
            <div className="relative mx-auto flex w-full max-w-[600px] flex-col items-center gap-5 lg:block lg:h-[560px]">
              {/* Decorative festive SVG frame */}
              <div
                aria-hidden="true"
                className="pointer-events-none hidden lg:block lg:absolute lg:-top-[114px] lg:-right-[90px] lg:h-[680px] lg:w-[760px]"
              >
                <Image
                  src="/Images/holiday-sales-promotions/icons/hero-festive-frame.svg"
                  alt=""
                  width={760}
                  height={680}
                  className="h-full w-full object-contain"
                />
              </div>

              {/* Calendar Date Tile + Gold 25% Tag row on mobile, positioned on desktop */}
              <div className="flex w-full flex-wrap items-start justify-center gap-4 lg:block">
                {/* New Year 2027 Date Tile */}
                <div className="relative z-10 w-[212px] overflow-hidden rounded-[22px] bg-white shadow-[0_26px_50px_rgba(0,0,0,0.45)] lg:absolute lg:-top-[52px] lg:left-[12px]">
                  <div className="bg-[#E0127C] px-4 py-2.5 text-left">
                    <span
                      className="text-[11px] font-extrabold tracking-[0.14em] text-white uppercase"
                      style={{ fontFamily: "var(--font-poppins), sans-serif" }}
                    >
                      NEW YEAR 2027
                    </span>
                  </div>
                  <div className="flex items-center justify-between px-4 pt-3.5 pb-3 text-[#0A1446]">
                    <div className="flex items-center gap-2">
                      <span
                        className="text-[30px] leading-none font-extrabold"
                        style={{
                          fontFamily: "var(--font-poppins), sans-serif",
                        }}
                      >
                        4
                      </span>
                      <span className="flex flex-col text-[12px] leading-[1.2] font-extrabold text-[#5B6480]">
                        <span>JAN</span>
                        <span>2027</span>
                      </span>
                    </div>
                    <span className="text-[12px] font-extrabold text-[#5B6480]">
                      To
                    </span>
                    <div className="flex items-center gap-2">
                      <span
                        className="text-[30px] leading-none font-extrabold"
                        style={{
                          fontFamily: "var(--font-poppins), sans-serif",
                        }}
                      >
                        31
                      </span>
                      <span className="flex flex-col text-[12px] leading-[1.2] font-extrabold text-[#5B6480]">
                        <span>JAN</span>
                        <span>2027</span>
                      </span>
                    </div>
                  </div>
                  <p className="px-4 pb-3.5 text-[12.5px] text-[#5B6480]">
                    Request your quote
                  </p>
                </div>

                {/* Hanging Gold Offer Tag */}
                <div className="relative z-10 w-[225px] lg:absolute lg:-top-[90px] lg:right-[10px]">
                  <div
                    aria-hidden="true"
                    className="mx-auto hidden h-[54px] w-[14px] bg-[#FFD58A]/80 lg:block"
                  />
                  <div className="relative rounded-t-[18px] rounded-b-[22px] bg-[linear-gradient(162deg,#FFD58A_0%,#FFB84D_100%)] px-[18px] pt-[30px] pb-[18px] text-center text-[#3A2200] shadow-[0_26px_44px_rgba(0,0,0,0.45)]">
                    <span
                      aria-hidden="true"
                      className="mx-auto mb-2 block h-4 w-4 rounded-[7px] bg-[#0E0628]"
                    />
                    <p
                      className="text-[12px] font-extrabold tracking-[0.12em] uppercase"
                      style={{ fontFamily: "var(--font-poppins), sans-serif" }}
                    >
                      BUSINESS OFFER
                    </p>
                    <p
                      className="mt-0.5 text-[54px] leading-none font-extrabold"
                      style={{ fontFamily: "var(--font-poppins), sans-serif" }}
                    >
                      25%
                    </p>
                    <p
                      className="text-[12px] font-extrabold tracking-[0.12em] uppercase"
                      style={{ fontFamily: "var(--font-poppins), sans-serif" }}
                    >
                      OFF
                    </p>
                    <p className="mt-2 text-[12.5px] leading-[1.35] font-bold">
                      first 6 months of eligible recurring charges
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Overlapping "THE OFFER" dark showcase card */}
      <div className="relative z-20 mx-auto -mt-20 max-w-[1200px] px-4 sm:px-8 lg:-mt-28 lg:px-0">
        <div className="grid grid-cols-1 overflow-hidden rounded-[36px] bg-[#0E0628] shadow-[0_40px_80px_rgba(14,6,40,0.25)] lg:grid-cols-[1.15fr_1fr]">
          {/* Left image & big 25% */}
          <div className="relative flex min-h-[340px] flex-col justify-end overflow-hidden bg-[linear-gradient(141deg,#E0127C_0%,#7B3FE4_100%)] p-8 sm:p-10 lg:min-h-[515px]">
            <Image
              src="/Images/holiday-sales-promotions/offer-wrapped-gifts.webp"
              alt="Wrapped holiday gifts highlighting the 25% seasonal offer"
              fill
              sizes="(min-width: 1024px) 642px, 100vw"
              className="object-cover opacity-55"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[linear-gradient(90deg,rgba(14,6,40,0)_40%,#0E0628_100%)]"
            />

            <div className="relative z-10 flex flex-col">
              <div className="flex items-baseline drop-shadow-[0_20px_50px_rgba(0,0,0,0.4)]">
                <span
                  className="text-[100px] leading-[0.85] font-extrabold text-[#FFD58A] sm:text-[130px] lg:text-[150px]"
                  style={{ fontFamily: "var(--font-poppins), sans-serif" }}
                >
                  25
                </span>
                <span
                  className="text-[50px] leading-[1.1] font-extrabold text-[#FFD58A] sm:text-[62px] lg:text-[70px]"
                  style={{ fontFamily: "var(--font-poppins), sans-serif" }}
                >
                  %
                </span>
              </div>
              <p
                className="mt-2 text-[22px] font-extrabold text-white sm:text-[26px]"
                style={{ fontFamily: "var(--font-poppins), sans-serif" }}
              >
                off for 6 months
              </p>
            </div>
          </div>

          {/* Right offer breakdown */}
          <div className="flex flex-col justify-center gap-3 p-8 sm:p-11 lg:py-[49px] lg:pr-[44px] lg:pl-5">
            <p className="text-[11px] font-extrabold tracking-[0.16em] text-[#FFD58A] uppercase">
              THE OFFER
            </p>
            <h2
              className="text-[28px] leading-[1.15] font-extrabold tracking-[-0.01em] text-white sm:text-[34px]"
              style={{ fontFamily: "var(--font-poppins), sans-serif" }}
            >
              Business broadband and hosted voice, for less in the new year
            </h2>
            <p className="text-[15px] leading-[1.6] text-white/85">
              When you take out a new approved contract, you’ll get 25% off the
              first 6 months of eligible recurring charges. After that, you pay
              the standard rate shown on your quote.
            </p>

            <ul className="mt-2 flex flex-col gap-2.5">
              {OFFER_POINTS.map((point) => (
                <li key={point} className="flex items-center gap-3">
                  <span className="flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-[13px] bg-[#E0127C]">
                    <Image
                      src="/Images/holiday-sales-promotions/icons/offer-check-pink.svg"
                      alt=""
                      width={14}
                      height={14}
                    />
                  </span>
                  <span className="text-[14.5px] leading-[1.6] text-white">
                    {point}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-4 flex flex-wrap items-center gap-4">
              <a
                href="#request-quote"
                className="inline-flex h-[50px] items-center justify-center gap-2 rounded-[12px] bg-[linear-gradient(90deg,#F0168A_0%,#E0127C_50%,#C8106E_100%)] px-7 text-[16px] font-semibold text-white shadow-[0_10px_26px_rgba(224,18,124,0.4)] transition hover:brightness-105"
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
                href="#saving-calculator"
                className="inline-flex h-[50px] items-center justify-center rounded-[12px] border-2 border-white/85 bg-white/[0.04] px-7 text-[16px] font-semibold text-white transition hover:bg-white/15"
                style={{ fontFamily: "var(--font-poppins), sans-serif" }}
              >
                Work out a saving
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
