import Image from "next/image";

const serviceTopics = [
  {
    title: "Mobile",
    description: "Plans, eSIM, roaming and your phone.",
    iconBg: "#E0127C",
    icon: "/Images/footer-news-insights-guides/icons/topic-mobile.svg",
    image: "/Images/footer-news-insights-guides/topic-mobile.webp",
    imageAlt: "A smartphone",
  },
  {
    title: "Broadband",
    description: "Fibre, speeds and Wi-Fi at home.",
    iconBg: "#1FB58F",
    icon: "/Images/footer-news-insights-guides/icons/topic-broadband.svg",
    image: "/Images/footer-news-insights-guides/topic-broadband.webp",
    imageAlt: "A router",
  },
  {
    title: "Voice",
    description: "Landlines and digital voice.",
    iconBg: "#7B3FE4",
    icon: "/Images/footer-news-insights-guides/icons/topic-voice.svg",
    image: "/Images/footer-news-insights-guides/topic-voice.webp",
    imageAlt: "A phone call",
  },
  {
    title: "Business",
    description: "Connectivity for teams and sites.",
    iconBg: "#3D7BFF",
    icon: "/Images/footer-news-insights-guides/icons/topic-business.svg",
    image: "/Images/footer-news-insights-guides/topic-business.webp",
    imageAlt: "A business meeting",
  },
  {
    title: "IoT",
    description: "Connected devices and SIMs.",
    iconBg: "#B07A00",
    icon: "/Images/footer-news-insights-guides/icons/topic-iot.svg",
    image: "/Images/footer-news-insights-guides/topic-iot.webp",
    imageAlt: "A circuit board",
  },
] as const;

export default function TopicsByServiceSection() {
  return (
    <section className="mx-auto flex w-full max-w-[1248px] flex-col items-center gap-[34px] px-6 py-[50px]">
      {/* Header */}
      <div className="flex max-w-[760px] flex-col items-center gap-[9px] text-center">
        <p className="flex items-center justify-center gap-3">
          <span
            className="text-[28px] font-medium italic uppercase leading-none text-[#E8C9D8]"
            style={{ fontFamily: "var(--font-poppins), sans-serif" }}
          >
            03
          </span>
          <span
            className="text-[12.5px] font-bold uppercase tracking-[0.22em] text-[#A3237D]"
            style={{ fontFamily: "var(--font-poppins), sans-serif" }}
          >
            By service
          </span>
        </p>

        <h2
          className="pt-[3px] text-[32px] font-extrabold leading-[1.12] tracking-[-0.01em] text-[#0A1446] sm:text-[42px] sm:leading-[47px]"
          style={{ fontFamily: "var(--font-poppins), sans-serif" }}
        >
          Topics the library <span className="text-[#A3237D]">will cover</span>
        </h2>

        <p className="text-[17px] leading-[27.2px] text-[#1E1B2E]">
          No guides are listed here until they’ve been reviewed — we won’t show
          placeholders.
        </p>
      </div>

      {/* 5 Service Topic Cards */}
      <div className="grid w-full grid-cols-1 gap-[14px] sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
        {serviceTopics.map((topic) => (
          <article
            key={topic.title}
            className="relative flex min-h-[283px] items-end overflow-hidden rounded-[24px] bg-[#0A1446]"
          >
            <Image
              src={topic.image}
              alt={topic.imageAlt}
              fill
              sizes="(min-width: 1024px) 229px, (min-width: 640px) 50vw, 100vw"
              className="object-cover"
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "linear-gradient(0deg, rgba(8, 18, 30, 0.95) 0%, rgba(8, 18, 30, 0.1) 70%)",
              }}
            />

            <div className="relative z-10 flex flex-col items-start gap-1 p-5 text-white">
              <span
                className="flex h-[46px] w-[46px] items-center justify-center rounded-[14px]"
                style={{ backgroundColor: topic.iconBg }}
              >
                <Image
                  src={topic.icon}
                  alt=""
                  width={22}
                  height={22}
                  className="h-[22px] w-[22px]"
                />
              </span>

              <h3
                className="pt-2 text-[18px] font-extrabold leading-[1.2] text-white"
                style={{ fontFamily: "var(--font-poppins), sans-serif" }}
              >
                {topic.title}
              </h3>

              <p className="pb-1.5 text-[12.5px] leading-[20px] text-white/82">
                {topic.description}
              </p>

              <span
                className="inline-flex rounded-full border border-dashed border-white/45 bg-white/14 px-[11px] pb-[6px] pt-[5px] text-[11px] font-extrabold text-white"
                style={{ fontFamily: "var(--font-poppins), sans-serif" }}
              >
                Guides coming
              </span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
