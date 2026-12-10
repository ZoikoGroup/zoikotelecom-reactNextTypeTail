import Image from "next/image";

export const COMPANIES_HOUSE_URL =
  "https://find-and-update.company-information.service.gov.uk/company/15021457";

const heroChips = [
  {
    label: "From the public register",
    icon: "/Images/leadership-board/icons/chip-public-register.svg",
  },
  {
    label: "Checked 26 Nov 2026",
    icon: "/Images/leadership-board/icons/chip-checked-date.svg",
  },
  {
    label: "No invented profiles",
    icon: "/Images/leadership-board/icons/chip-no-profiles.svg",
  },
] as const;

const keyFacts = [
  {
    eyebrow: "COMPANY NUMBER",
    value: "15021457",
    note: "Zoiko Telecom Ltd, registered in the UK",
    accent: "#3D7BFF",
    icon: "/Images/leadership-board/icons/fact-company-number.svg",
  },
  {
    eyebrow: "INCORPORATED",
    value: "23 July 2023",
    note: "As shown on the register",
    accent: "#7B3FE4",
    icon: "/Images/leadership-board/icons/fact-incorporated.svg",
  },
  {
    eyebrow: "CURRENT DIRECTORS",
    value: "2 listed",
    note: "One person, one corporate director",
    accent: "#E0127C",
    icon: "/Images/leadership-board/icons/fact-directors.svg",
  },
  {
    eyebrow: "PSC",
    value: "1 corporate",
    note: "Person with significant control",
    accent: "#1FB58F",
    icon: "/Images/leadership-board/icons/fact-psc.svg",
  },
] as const;

export default function LeadershipBoardHero() {
  return (
    <section
      aria-labelledby="leadership-hero-heading"
      className="relative flex w-full flex-col items-center overflow-hidden bg-white lg:min-h-[984px]"
    >
      {/* 711px Dark Gradient + Boardroom Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-full lg:h-[711px]"
        style={{
          background:
            "linear-gradient(152deg, rgba(27, 42, 107, 1) 0%, rgba(91, 47, 184, 1) 57%, rgba(163, 35, 125, 1) 100%)",
        }}
      >
        <Image
          src="/Images/leadership-board/hero-boardroom-bg-5aca84.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(8, 12, 40, 0.97) 0%, rgba(8, 12, 40, 0.9) 38%, rgba(61, 123, 255, 0.22) 70%, rgba(123, 63, 228, 0.2) 100%)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(0deg, rgba(8, 12, 40, 0.75) 0%, rgba(8, 12, 40, 0) 45%)",
          }}
        />
      </div>

      {/* 1440px Coordinate Hero Wrapper */}
      <div className="relative z-10 w-full max-w-[1440px]">
        {/* Right Org Chart Diagram (Desktop) */}
        <div
          aria-hidden="true"
          className="pointer-events-none hidden lg:block lg:absolute lg:left-[640px] lg:top-[40px] lg:h-[660px] lg:w-[760px]"
        >
          <Image
            src="/Images/leadership-board/icons/hero-org-lines.svg"
            alt=""
            width={760}
            height={660}
            priority
            className="absolute left-0 top-0 h-[660px] w-[760px]"
          />

          <Image
            src="/Images/leadership-board/icons/hero-seal-badge.svg"
            alt=""
            width={110}
            height={110}
            priority
            className="absolute left-[46px] top-[70px] h-[110px] w-[110px]"
          />

          {/* Tilted Public Record Document Card */}
          <div className="absolute left-[588px] top-[167px] flex h-[202.89px] w-[171.55px] rotate-[6deg] flex-col gap-[9px] rounded-[14px] bg-white px-[16px] pt-[25px] pb-[49px] shadow-[0px_26px_44px_0px_rgba(0,0,0,0.45)]">
            <div className="h-[19.99px] w-[83.2px] rounded-[4px] bg-[#0A1446]" />
            <div className="h-[22.33px] w-full rounded-[4px] bg-[#DCE3F3]" />
            <div className="h-[19.44px] w-[94.66px] rounded-[4px] bg-[#DCE3F3]" />
            <div className="h-[22.32px] w-full rounded-[4px] bg-[#DCE3F3]" />
            <div className="h-[16.58px] w-[71.25px] rounded-[4px] bg-[#DCE3F3]" />
            <div className="h-[22.32px] w-full rounded-[4px] bg-[#DCE3F3]" />
            <div className="h-[18.72px] w-[88.82px] rounded-[4px] bg-[#DCE3F3]" />
            <div className="absolute left-[16px] top-[147px] rounded-[10px] border-[3px] border-[#E0127C] bg-white px-[9px] pt-[5px] pb-[6px]">
              <span
                className="block text-[11px] font-extrabold leading-none tracking-[0.1em] text-[#E0127C]"
                style={{ fontFamily: "var(--font-poppins), sans-serif" }}
              >
                PUBLIC RECORD
              </span>
            </div>
          </div>

          {/* Card: Zoiko Communications Group Inc (Corporate PSC) */}
          <div className="absolute left-[189px] top-[113px] flex w-[330px] items-center gap-[14px] rounded-[22px] bg-white/[0.96] px-[18px] py-[16px] shadow-[0px_26px_50px_0px_rgba(0,0,0,0.45)]">
            <div className="flex h-[54px] w-[54px] shrink-0 items-center justify-center rounded-[27px] bg-[#7B3FE4]">
              <span
                className="text-[18px] font-extrabold text-white"
                style={{ fontFamily: "var(--font-poppins), sans-serif" }}
              >
                PSC
              </span>
            </div>
            <div className="flex flex-col gap-[3px]">
              <p
                className="text-[15px] font-extrabold leading-[1.2] text-[#0A1446]"
                style={{ fontFamily: "var(--font-poppins), sans-serif" }}
              >
                Zoiko Communications
                <br />
                Group Inc
              </p>
              <p
                className="pb-[1px] text-[11px] font-bold tracking-[0.08em] text-[#5B6480]"
                style={{ fontFamily: "var(--font-poppins), sans-serif" }}
              >
                CORPORATE PSC
              </p>
            </div>
          </div>

          {/* CONTROL pill */}
          <div className="absolute left-[418px] top-[159px] rounded-full bg-[rgba(8,12,40,0.8)] px-[10px] pt-[5px] pb-[6px]">
            <span
              className="block text-[10.5px] font-extrabold leading-none tracking-[0.14em] text-[#9EC0FF]"
              style={{ fontFamily: "var(--font-poppins), sans-serif" }}
            >
              CONTROL
            </span>
          </div>

          {/* Card: Zoiko Telecom Ltd */}
          <div
            className="absolute left-[190px] top-[222px] flex w-[380px] items-center gap-[14px] rounded-[22px] px-[24px] py-[22px] shadow-[0px_26px_50px_0px_rgba(0,0,0,0.45)]"
            style={{
              background:
                "linear-gradient(166deg, rgba(224, 18, 124, 1) 0%, rgba(123, 63, 228, 1) 100%)",
            }}
          >
            <div className="flex h-[54px] w-[54px] shrink-0 items-center justify-center rounded-[27px] bg-white">
              <span
                className="text-[18px] font-extrabold text-[#E0127C]"
                style={{ fontFamily: "var(--font-poppins), sans-serif" }}
              >
                ZT
              </span>
            </div>
            <div className="flex flex-col gap-[2px]">
              <p
                className="text-[19px] font-extrabold leading-[1.2] text-white"
                style={{ fontFamily: "var(--font-poppins), sans-serif" }}
              >
                Zoiko Telecom Ltd
              </p>
              <p
                className="text-[11px] font-bold tracking-[0.08em] text-white/85"
                style={{ fontFamily: "var(--font-poppins), sans-serif" }}
              >
                UK COMPANY 15021457
              </p>
            </div>
          </div>

          {/* Card: Junior Taylor */}
          <div className="absolute left-[30px] top-[388px] flex w-[320px] items-center gap-[14px] rounded-[22px] bg-white/[0.96] px-[18px] py-[16px] shadow-[0px_26px_50px_0px_rgba(0,0,0,0.45)]">
            <div className="flex h-[54px] w-[54px] shrink-0 items-center justify-center rounded-[27px] bg-[#3D7BFF]">
              <span
                className="text-[18px] font-extrabold text-white"
                style={{ fontFamily: "var(--font-poppins), sans-serif" }}
              >
                JT
              </span>
            </div>
            <div className="flex flex-col gap-[3px]">
              <p
                className="text-[15px] font-extrabold leading-[1.2] text-[#0A1446]"
                style={{ fontFamily: "var(--font-poppins), sans-serif" }}
              >
                Junior Taylor
              </p>
              <p
                className="pb-[1px] text-[11px] font-bold tracking-[0.08em] text-[#5B6480]"
                style={{ fontFamily: "var(--font-poppins), sans-serif" }}
              >
                DIRECTOR
              </p>
            </div>
          </div>

          {/* Card: ZOIKO GROUP INC */}
          <div className="absolute left-[410px] top-[388px] flex w-[320px] items-center gap-[14px] rounded-[22px] bg-white/[0.96] px-[18px] py-[16px] shadow-[0px_26px_50px_0px_rgba(0,0,0,0.45)]">
            <div className="flex h-[54px] w-[54px] shrink-0 items-center justify-center rounded-[27px] bg-[#E0127C]">
              <span
                className="text-[18px] font-extrabold text-white"
                style={{ fontFamily: "var(--font-poppins), sans-serif" }}
              >
                ZG
              </span>
            </div>
            <div className="flex flex-col gap-[3px]">
              <p
                className="text-[15px] font-extrabold leading-[1.2] text-[#0A1446]"
                style={{ fontFamily: "var(--font-poppins), sans-serif" }}
              >
                ZOIKO GROUP INC
              </p>
              <p
                className="pb-[1px] text-[11px] font-bold tracking-[0.08em] text-[#5B6480]"
                style={{ fontFamily: "var(--font-poppins), sans-serif" }}
              >
                CORPORATE DIRECTOR
              </p>
            </div>
          </div>

          {/* Card: Mandeep Goma (Former Director) */}
          <div className="absolute left-[215px] top-[516px] flex w-[330px] items-center gap-[14px] rounded-[22px] border-2 border-dashed border-white/[0.45] bg-white/[0.14] px-[18px] py-[16px]">
            <div className="flex h-[54px] w-[54px] shrink-0 items-center justify-center rounded-[27px] bg-white/20">
              <span
                className="text-[18px] font-extrabold text-white"
                style={{ fontFamily: "var(--font-poppins), sans-serif" }}
              >
                MG
              </span>
            </div>
            <div className="flex flex-col gap-[3px]">
              <p
                className="text-[15px] font-extrabold leading-[1.2] text-white"
                style={{ fontFamily: "var(--font-poppins), sans-serif" }}
              >
                Mandeep Goma
              </p>
              <p
                className="pb-[1px] text-[11px] font-bold tracking-[0.08em] text-white/70"
                style={{ fontFamily: "var(--font-poppins), sans-serif" }}
              >
                FORMER DIRECTOR
              </p>
            </div>
          </div>
        </div>

        {/* Left Text Column */}
        <div className="relative z-10 grid grid-cols-1 items-center px-6 py-12 sm:px-10 lg:h-[658px] lg:grid-cols-[540px_minmax(0,1fr)] lg:px-[112.5px] lg:pt-[60px] lg:pb-[90px]">
          <div className="flex w-full max-w-[540px] flex-col gap-[16.9px]">
            {/* Eyebrow */}
            <div className="flex items-center gap-[12px] pt-[23.11px] pb-[1px] opacity-[0.92]">
              <span
                aria-hidden="true"
                className="h-[2px] w-[40px] shrink-0 bg-[#9EC0FF]"
              />
              <span
                className="text-[12.5px] font-bold uppercase tracking-[0.24em] text-[#9EC0FF]"
                style={{ fontFamily: "var(--font-poppins), sans-serif" }}
              >
                About Zoiko
              </span>
            </div>

            {/* H1 */}
            <h1
              id="leadership-hero-heading"
              className="pt-[1.1px] text-[46px] font-extrabold leading-[1.02] tracking-[-0.03em] text-white sm:text-[60px] lg:text-[72px]"
              style={{ fontFamily: "var(--font-poppins), sans-serif" }}
            >
              Leadership &amp;
              <br />
              <span className="text-[#9EC0FF]">Governance</span>
            </h1>

            {/* Description */}
            <p className="max-w-[520px] text-[19px] font-normal leading-[1.6] text-white/90">
              Who is legally responsible for Zoiko Telecom Ltd, who
              <br className="hidden sm:inline" /> controls it, and where you can
              check the public record for
              <br className="hidden sm:inline" /> yourself.
            </p>

            {/* Buttons */}
            <div className="flex flex-wrap items-stretch gap-[12px] pt-[9.1px]">
              <a
                href="#officers"
                className="inline-flex h-[48px] items-center justify-center gap-[8px] rounded-[12px] border-2 border-transparent px-[24px] text-[16px] font-semibold text-white shadow-[0px_10px_26px_0px_rgba(224,18,124,0.4)] transition hover:brightness-110"
                style={{
                  fontFamily: "var(--font-poppins), sans-serif",
                  background:
                    "linear-gradient(90deg, rgba(240, 22, 138, 1) 0%, rgba(224, 18, 124, 1) 50%, rgba(200, 16, 110, 1) 100%)",
                }}
              >
                <span>See the officers</span>
                <Image
                  src="/Images/leadership-board/icons/icon-btn-arrow.svg"
                  alt=""
                  width={16}
                  height={16}
                  className="h-[16px] w-[16px] shrink-0"
                />
              </a>

              <a
                href={COMPANIES_HOUSE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-[48px] items-center justify-center rounded-[12px] border border-white/60 bg-white/[0.06] px-[24px] text-[16px] font-semibold text-white transition hover:bg-white/[0.12]"
                style={{ fontFamily: "var(--font-poppins), sans-serif" }}
              >
                Companies House record
              </a>
            </div>

            {/* Chips */}
            <div className="flex max-w-[540px] flex-wrap gap-x-[12px] gap-y-[8px] pt-[5.1px]">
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
        </div>
      </div>

      {/* Overlapping Key Facts Section (#2705:6730) */}
      <div className="relative z-20 mx-auto flex w-full max-w-[1200px] flex-col gap-[16px] px-6 pb-8 lg:px-0 lg:pb-0">
        <div className="grid w-full grid-cols-1 overflow-hidden rounded-[28px] border border-[#E3E8F4] bg-white shadow-[0px_24px_50px_0px_rgba(10,20,70,0.08)] sm:grid-cols-2 lg:grid-cols-4">
          {keyFacts.map((fact, index) => (
            <div
              key={fact.eyebrow}
              className={`flex flex-col gap-[4px] px-[26px] pt-[26px] pb-[22px] ${
                index < keyFacts.length - 1
                  ? "border-b border-[#E3E8F4] lg:border-r lg:border-b-0"
                  : ""
              }`}
            >
              <div
                className="flex h-[44px] w-[44px] items-center justify-center rounded-[14px]"
                style={{ backgroundColor: fact.accent }}
              >
                <Image
                  src={fact.icon}
                  alt=""
                  width={22}
                  height={22}
                  className="h-[22px] w-[22px]"
                />
              </div>

              <p
                className="pt-[10px] pb-[1px] text-[10.5px] font-extrabold uppercase tracking-[0.14em] text-[#5B6480]"
                style={{ fontFamily: "var(--font-poppins), sans-serif" }}
              >
                {fact.eyebrow}
              </p>

              <p
                className="py-[1px] text-[22px] font-extrabold leading-[1.25] text-[#0A1446]"
                style={{ fontFamily: "var(--font-poppins), sans-serif" }}
              >
                {fact.value}
              </p>

              <p className="pt-[2px] text-[12.5px] font-normal leading-[20px] text-[#5B6480]">
                {fact.note}
              </p>
            </div>
          ))}
        </div>

        {/* Source bar */}
        <div className="flex flex-wrap items-center justify-between gap-[12px] rounded-[16px] bg-[#EEF3FF] px-[20px] py-[14px]">
          <div className="flex items-center gap-[6px]">
            <Image
              src="/Images/leadership-board/icons/icon-source-info.svg"
              alt=""
              width={20}
              height={20}
              className="h-[20px] w-[20px] shrink-0"
            />
            <p className="text-[13.5px] font-normal leading-[21.6px] text-[#0A1446]">
              Source: Companies House, checked 26 November 2026. The register
              can change — always check the live record.
            </p>
          </div>

          <a
            href={COMPANIES_HOUSE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[13.5px] font-extrabold leading-[1.6] text-[#3D7BFF] underline underline-offset-2 transition hover:text-[#0A1446]"
          >
            Check the live record (opens in new tab) →
          </a>
        </div>
      </div>
    </section>
  );
}
