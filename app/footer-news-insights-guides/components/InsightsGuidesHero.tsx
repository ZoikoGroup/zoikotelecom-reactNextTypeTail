import Image from "next/image";

const heroChips = [
  {
    label: "Guidance, not a quote",
    icon: "/Images/footer-news-insights-guides/icons/chip-guidance-info.svg",
  },
  {
    label: "Sources and review dates shown",
    icon: "/Images/footer-news-insights-guides/icons/chip-sources-dates.svg",
  },
] as const;

export default function InsightsGuidesHero() {
  return (
    <>
      <section className="relative w-full overflow-hidden bg-[#0A1446]">
        {/* Base gradient + Background image */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(152deg, #1B2A6B 0%, #5B2FB8 57%, #A3237D 100%)",
          }}
        >
          <Image
            src="/Images/footer-news-insights-guides/hero-learning-laptop.webp"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </div>

        {/* Contrast and tonal overlays */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(8, 18, 30, 0.97) 0%, rgba(8, 18, 30, 0.88) 38%, rgba(61, 123, 255, 0.26) 68%, rgba(31, 181, 143, 0.18) 100%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(0deg, rgba(8, 18, 30, 0.72) 0%, rgba(8, 18, 30, 0) 45%)",
          }}
        />

        {/* Hero Container */}
        <div className="relative mx-auto flex min-h-[620px] w-full max-w-[1440px] flex-col items-center justify-between gap-10 px-6 pb-16 pt-14 sm:px-10 lg:h-[703px] lg:flex-row lg:items-center lg:gap-0 lg:px-[112.5px] lg:pb-[90px] lg:pt-[60px]">
          {/* Left Content */}
          <div className="relative z-20 flex w-full max-w-[540px] flex-col gap-[17.2px]">
            <p className="flex items-center gap-3 pt-4 opacity-[0.92]">
              <span className="h-[2px] w-10 bg-[#9FF0D8]" aria-hidden="true" />
              <span
                className="text-[12.5px] font-bold uppercase tracking-[0.24em] text-[#9FF0D8]"
                style={{ fontFamily: "var(--font-poppins), sans-serif" }}
              >
                News &amp; Resources
              </span>
            </p>

            <h1
              className="text-[46px] font-extrabold leading-[1.02] tracking-[-0.03em] text-white sm:text-[60px] lg:text-[72px] lg:leading-[73.44px]"
              style={{ fontFamily: "var(--font-poppins), sans-serif" }}
            >
              Insights &amp;
              <br />
              <span className="text-[#9FF0D8]">Guides</span>
            </h1>

            <p className="max-w-[520px] text-[16px] leading-[1.6] text-white/90 sm:text-[19px] sm:leading-[30.4px]">
              Plain-English explainers and step-by-step help for your mobile,
              broadband, voice and business services.
            </p>

            <div className="flex flex-wrap items-stretch gap-3 pt-[8.8px]">
              <a
                href="#start"
                className="inline-flex h-[48px] items-center justify-center gap-2 rounded-[12px] px-6 text-[16px] font-semibold text-white shadow-[0_10px_26px_rgba(224,18,124,0.4)] transition hover:brightness-110"
                style={{
                  fontFamily: "var(--font-poppins), sans-serif",
                  background:
                    "linear-gradient(90deg, #F0168A 0%, #E0127C 50%, #C8106E 100%)",
                }}
              >
                <span>Start here</span>
                <Image
                  src="/Images/footer-news-insights-guides/icons/btn-arrow-right.svg"
                  alt=""
                  width={16}
                  height={16}
                  className="h-4 w-4 shrink-0"
                />
              </a>

              <a
                href="#finder"
                className="inline-flex h-[48px] items-center justify-center rounded-[12px] border border-white/60 bg-white/[0.06] px-6 text-[16px] font-semibold text-white transition hover:bg-white/15"
                style={{ fontFamily: "var(--font-poppins), sans-serif" }}
              >
                Find the right help
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-[4.8px]">
              {heroChips.map((chip) => (
                <span
                  key={chip.label}
                  className="inline-flex items-center gap-[7px] rounded-full border border-white/25 bg-white/12 px-[13px] pb-2 pt-[7px] text-[12.5px] font-semibold text-white"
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

          {/* Right Guides Illustration */}
          <div className="relative z-10 w-full max-w-[680px] lg:absolute lg:left-[633px] lg:top-[117px] lg:w-[776px] lg:max-w-none">
            <Image
              src="/Images/footer-news-insights-guides/hero-guides-illustration.webp"
              alt="Open guidebook surrounded by mobile, broadband, voice, and business icons, lightbulb, and calendar"
              width={776}
              height={496}
              priority
              className="h-auto w-full object-contain"
            />
          </div>
        </div>
      </section>

      {/* Notice Banner (p.nzbar) */}
      <div className="mx-auto mt-6 w-full max-w-[1248px] px-6">
        <div className="flex items-start gap-[14px] rounded-[20px] border border-[#E6E1D6] border-l-[5px] border-l-[#1FB58F] bg-white px-5 py-4 sm:items-center">
          <Image
            src="/Images/footer-news-insights-guides/icons/notice-info.svg"
            alt=""
            width={22}
            height={22}
            className="mt-0.5 h-[22px] w-[22px] shrink-0 sm:mt-0"
          />
          <p className="text-[14.5px] leading-[23.2px] text-[#2B3157]">
            <strong className="font-bold text-[#0A1446]">
              Our Insights &amp; Guides library isn’t live yet.
            </strong>{" "}
            Some helpful guidance already lives on our product pages — we’ve
            gathered it below. Guides are general information, not a quote or a
            live availability check.
          </p>
        </div>
      </div>
    </>
  );
}
