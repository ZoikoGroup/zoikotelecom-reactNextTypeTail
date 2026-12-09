import Image from "next/image";
import Link from "next/link";

const standardsList = [
  {
    title: "Sources linked",
    description: "Facts link to where they come from, with the date checked.",
    iconBg: "#1FB58F",
    icon: "/Images/footer-news-insights-guides/icons/standard-sources.svg",
  },
  {
    title: "Review dates shown",
    description: "Each guide shows when it was last reviewed.",
    iconBg: "#3D7BFF",
    icon: "/Images/footer-news-insights-guides/icons/standard-review-dates.svg",
  },
  {
    title: "Checked by a second person",
    description: "Nobody approves their own guide.",
    iconBg: "#7B3FE4",
    icon: "/Images/footer-news-insights-guides/icons/standard-second-person.svg",
  },
  {
    title: "Report a mistake",
    description: "Tell us if something’s wrong — we’ll fix it.",
    iconBg: "#E0127C",
    icon: "/Images/footer-news-insights-guides/icons/standard-report-mistake.svg",
  },
] as const;

export default function GuideStandardsSection() {
  return (
    <section className="w-full bg-[#0A1446] text-white">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 lg:grid-cols-[0.9fr_1.1fr]">
        {/* Left Feature Photo */}
        <figure
          className="relative min-h-[280px] w-full overflow-hidden lg:min-h-[443px]"
          style={{
            background:
              "linear-gradient(141deg, #141E63 0%, #7B3FE4 61%, #E0127C 100%)",
          }}
        >
          <Image
            src="/Images/footer-news-insights-guides/standards-researching.webp"
            alt="Researching with notes and a laptop"
            fill
            sizes="(min-width: 1024px) 648px, 100vw"
            className="object-cover"
          />
        </figure>

        {/* Right Standards Content */}
        <div className="flex flex-col items-start gap-[9px] px-7 py-9 sm:px-[34px] lg:py-10">
          <p
            className="text-[10.5px] font-extrabold uppercase tracking-[0.14em] text-[#9FF0D8]"
            style={{ fontFamily: "var(--font-poppins), sans-serif" }}
          >
            Our standards
          </p>

          <h2
            className="pb-0.5 text-[26px] font-extrabold leading-[1.2] tracking-[-0.01em] text-white"
            style={{ fontFamily: "var(--font-poppins), sans-serif" }}
          >
            How we keep guides accurate
          </h2>

          <ul className="flex flex-col gap-3 pt-1">
            {standardsList.map((item) => (
              <li key={item.title} className="flex items-start gap-[14px]">
                <span
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[13px]"
                  style={{ backgroundColor: item.iconBg }}
                >
                  <Image
                    src={item.icon}
                    alt=""
                    width={20}
                    height={20}
                    className="h-5 w-5"
                  />
                </span>
                <div className="flex flex-col gap-0.5">
                  <h3
                    className="text-[15px] font-extrabold leading-[1.3] text-white"
                    style={{ fontFamily: "var(--font-poppins), sans-serif" }}
                  >
                    {item.title}
                  </h3>
                  <p className="text-[13px] leading-[20.8px] text-white/80">
                    {item.description}
                  </p>
                </div>
              </li>
            ))}
          </ul>

          <div className="pt-2.5">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-[12px] px-6 py-[12.5px] text-[15px] font-semibold text-white shadow-[0_10px_26px_rgba(224,18,124,0.4)] transition hover:brightness-110"
              style={{
                fontFamily: "var(--font-poppins), sans-serif",
                background:
                  "linear-gradient(90deg, #F0168A 0%, #E0127C 50%, #C8106E 100%)",
              }}
            >
              <span>Report a mistake</span>
              <Image
                src="/Images/footer-news-insights-guides/icons/btn-arrow-right.svg"
                alt=""
                width={16}
                height={16}
                className="h-4 w-4 shrink-0"
              />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
