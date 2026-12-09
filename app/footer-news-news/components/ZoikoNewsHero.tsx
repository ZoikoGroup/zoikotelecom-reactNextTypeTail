import Image from "next/image";
import Link from "next/link";

const heroChips = [
  {
    label: "Dated stories only",
    icon: "/Images/footer-news-news/icons/chip-dated-stories.svg",
  },
  {
    label: "No news articles published yet",
    icon: "/Images/footer-news-news/icons/chip-no-articles.svg",
  },
] as const;

const bottomColumns = [0, 1, 2] as const;

export default function ZoikoNewsHero() {
  return (
    <>
      <section className="relative w-full overflow-hidden bg-[#0A1446]">
        {/* Base gradient + Newspaper background */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(152deg, #1B2A6B 0%, #5B2FB8 57%, #A3237D 100%)",
          }}
        >
          <Image
            src="/Images/footer-news-news/hero-newspaper-bg.webp"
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
              "linear-gradient(90deg, rgba(10, 10, 20, 0.97) 0%, rgba(10, 10, 20, 0.88) 38%, rgba(224, 18, 124, 0.22) 68%, rgba(61, 123, 255, 0.22) 100%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(0deg, rgba(10, 10, 20, 0.72) 0%, rgba(10, 10, 20, 0) 45%)",
          }}
        />

        {/* Hero Container */}
        <div className="relative mx-auto flex min-h-[640px] w-full max-w-[1440px] flex-col items-center justify-between gap-10 px-6 pb-16 pt-14 sm:px-10 lg:h-[722px] lg:flex-row lg:items-center lg:gap-0 lg:px-[112.5px] lg:pb-[90px] lg:pt-[60px]">
          {/* Left Content */}
          <div className="relative z-20 flex w-full max-w-[540px] flex-col gap-[16.9px]">
            <p className="flex items-center gap-3 pt-4 opacity-[0.92]">
              <span className="h-[2px] w-10 bg-[#FF9CCB]" aria-hidden="true" />
              <span
                className="text-[12.5px] font-bold uppercase tracking-[0.24em] text-[#FF9CCB]"
                style={{ fontFamily: "var(--font-poppins), sans-serif" }}
              >
                News &amp; Resources
              </span>
            </p>

            <h1
              className="text-[46px] font-extrabold leading-[1.02] tracking-[-0.03em] text-white sm:text-[60px] lg:text-[72px] lg:leading-[73.44px]"
              style={{ fontFamily: "var(--font-poppins), sans-serif" }}
            >
              Zoiko <span className="text-[#FF9CCB]">News</span>
            </h1>

            <p className="max-w-[520px] text-[16px] leading-[1.6] text-white/90 sm:text-[19px] sm:leading-[30.4px]">
              Dated, attributed company news from Zoiko Telecom — kept clearly
              separate from blogs, press releases and offers.
            </p>

            <div className="flex flex-wrap items-stretch gap-3 pt-[9px]">
              <a
                href="#desks"
                className="inline-flex h-[48px] items-center justify-center gap-2 rounded-[12px] px-6 text-[16px] font-semibold text-white shadow-[0_10px_26px_rgba(224,18,124,0.4)] transition hover:brightness-110"
                style={{
                  fontFamily: "var(--font-poppins), sans-serif",
                  background:
                    "linear-gradient(90deg, #F0168A 0%, #E0127C 50%, #C8106E 100%)",
                }}
              >
                <span>Browse news desks</span>
                <Image
                  src="/Images/footer-news-news/icons/btn-arrow-right.svg"
                  alt=""
                  width={16}
                  height={16}
                  className="h-4 w-4 shrink-0"
                />
              </a>

              <Link
                href="/blogs-news"
                className="inline-flex h-[48px] items-center justify-center rounded-[12px] border border-white/60 bg-white/[0.06] px-6 text-[16px] font-semibold text-white transition hover:bg-white/15"
                style={{ fontFamily: "var(--font-poppins), sans-serif" }}
              >
                Blogs &amp; News
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-[5px]">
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

          {/* Right Newspaper Mockup & Badges */}
          <div className="relative z-10 flex w-full items-center justify-center lg:absolute lg:left-[640px] lg:top-[40px] lg:block lg:h-[660px] lg:w-[760px]">
            <div className="relative h-[300px] w-[328px] sm:h-[462px] sm:w-[532px] lg:h-[660px] lg:w-[760px]">
              <div className="origin-top-left scale-[0.43] sm:scale-[0.7] lg:scale-100">
                <div className="relative h-[660px] w-[760px]">
                  {/* Newspaper Card */}
                  <div
                    className="absolute flex flex-col gap-[10px] rounded-[10px] bg-[#FBFAF6] px-[26px] py-[24px] shadow-[0_50px_90px_rgba(0,0,0,0.55)]"
                    style={{
                      left: 64.58,
                      top: -8.06,
                      width: 579.49,
                      height: 633.28,
                    }}
                  >
                    {/* Masthead */}
                    <div className="flex items-end justify-between border-b-4 border-[#111111] pb-3">
                      <span
                        className="py-0.5 text-[38px] font-extrabold leading-none tracking-[-0.02em] text-[#111111]"
                        style={{ fontFamily: "var(--font-poppins), sans-serif" }}
                      >
                        NEWS
                      </span>
                      <span
                        className="pb-px text-[10px] font-bold uppercase tracking-[0.14em] text-[#555555]"
                        style={{ fontFamily: "var(--font-poppins), sans-serif" }}
                      >
                        ZOIKO TELECOM
                      </span>
                    </div>

                    {/* Headline skeleton bars */}
                    <div className="h-[91.98px] w-[347.08px] rounded-[3px] bg-[#111111]" />
                    <div className="h-[68.85px] w-[246.76px] rounded-[3px] bg-[#111111]" />

                    {/* Mid 2-col body */}
                    <div className="grid grid-cols-[1.2fr_1fr] gap-[14px] pt-0.5">
                      <div className="relative z-10">
                        <Image
                          src="/Images/footer-news-news/icons/hero-newspaper-illustration.svg"
                          alt=""
                          width={249}
                          height={196}
                          className="h-[195.59px] w-full rounded-[6px] object-contain"
                        />
                      </div>

                      <div className="flex flex-col gap-2 pb-[38px]">
                        <div className="h-[48px] w-full rounded-[3px] bg-[#CFCAC0]" />
                        <div className="h-[48px] w-full rounded-[3px] bg-[#CFCAC0]" />
                        <div className="h-[35.64px] w-[126.83px] rounded-[3px] bg-[#CFCAC0]" />
                      </div>
                    </div>

                    {/* Bottom 3-column rule */}
                    <div className="grid grid-cols-3 gap-3 border-t border-[#CFCAC0] pt-4">
                      {bottomColumns.map((col) => (
                        <div key={col} className="flex flex-col gap-2 pb-2">
                          <div className="h-[36.27px] w-full rounded-[3px] bg-[#CFCAC0]" />
                          <div className="h-[36.27px] w-full rounded-[3px] bg-[#CFCAC0]" />
                          <div className="h-[27.43px] w-[91.15px] rounded-[3px] bg-[#CFCAC0]" />
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Circular Stamp */}
                  <div
                    className="absolute flex flex-col items-center justify-center rounded-[65px] border-[5px] border-[#E0127C] bg-white/92 text-center shadow-[0_20px_40px_rgba(0,0,0,0.35)]"
                    style={{
                      left: 189,
                      top: 460.93,
                      width: 136.38,
                      height: 136.38,
                    }}
                  >
                    <span
                      className="text-[30px] font-extrabold leading-[30px] tracking-[0.026em] text-[#E0127C]"
                      style={{ fontFamily: "var(--font-poppins), sans-serif" }}
                    >
                      NEWS
                    </span>
                    <span
                      className="text-[13px] font-extrabold leading-tight tracking-[0.06em] text-[#E0127C]"
                      style={{ fontFamily: "var(--font-poppins), sans-serif" }}
                    >
                      DATED &amp;
                    </span>
                    <span
                      className="text-[13px] font-extrabold leading-tight tracking-[0.06em] text-[#E0127C]"
                      style={{ fontFamily: "var(--font-poppins), sans-serif" }}
                    >
                      LABELLED
                    </span>
                  </div>

                  {/* Floating DATED Card */}
                  <div
                    className="absolute overflow-hidden rounded-[20px] bg-white text-center shadow-[0_30px_50px_rgba(0,0,0,0.4)]"
                    style={{
                      left: 324.26,
                      top: 393,
                      width: 294.65,
                    }}
                  >
                    <div
                      className="bg-[#E0127C] px-2 py-2 text-[11px] font-extrabold uppercase tracking-[0.14em] text-white"
                      style={{ fontFamily: "var(--font-poppins), sans-serif" }}
                    >
                      DATED
                    </div>
                    <p
                      className="px-2 pb-1 pt-[15px] text-[22px] font-extrabold leading-tight text-[#0A1446]"
                      style={{ fontFamily: "var(--font-poppins), sans-serif" }}
                    >
                      Every story
                    </p>
                    <p
                      className="px-2.5 pb-[15px] text-[11px] font-semibold text-[#5A6283]"
                      style={{ fontFamily: "var(--font-poppins), sans-serif" }}
                    >
                      Published &amp; updated dates shown
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Notice Banner (p.nzbar) */}
      <div className="mx-auto mt-6 w-full max-w-[1248px] px-6">
        <div className="flex items-start gap-[14px] rounded-[20px] border border-[#E6E1D6] border-l-[5px] border-l-[#E0127C] bg-white px-5 py-4 sm:items-center">
          <Image
            src="/Images/footer-news-news/icons/notice-info.svg"
            alt=""
            width={22}
            height={22}
            className="mt-0.5 h-[22px] w-[22px] shrink-0 sm:mt-0"
          />
          <p className="text-[14.5px] leading-[23.2px] text-[#2B3157]">
            <strong className="font-bold text-[#0A1446]">
              News and Blogs currently share one page — “Blogs &amp; News”.
            </strong>{" "}
            Everything there today is a blog. When we publish company news, it’ll
            be labelled NEWS, dated and listed here.{" "}
            <Link
              href="/blogs-news"
              className="text-[#A3237D] underline underline-offset-2 transition hover:text-[#E0127C]"
            >
              Visit Blogs &amp; News
            </Link>
          </p>
        </div>
      </div>
    </>
  );
}
