import Image from "next/image";

const newsDesks = [
  {
    badge: "COMPANY",
    badgeBg: "#E0127C",
    title: "Company news",
    description: "Announcements about Zoiko Telecom as a business.",
    image: "/Images/footer-news-news/desk-company-news.webp",
    imageAlt: "Office towers",
    featured: true,
  },
  {
    badge: "NETWORK",
    badgeBg: "#3D7BFF",
    title: "Network & service",
    description: "Changes to our network and services.",
    image: "/Images/footer-news-news/desk-network-service.webp",
    imageAlt: "Network lights at night",
    featured: false,
  },
  {
    badge: "PRODUCTS",
    badgeBg: "#7B3FE4",
    title: "Products",
    description: "New plans, devices and features.",
    image: "/Images/footer-news-news/desk-products.webp",
    imageAlt: "A smartphone",
    featured: false,
  },
  {
    badge: "COMMUNITY",
    badgeBg: "#A3237D",
    title: "Community",
    description: "Our people and the communities we serve.",
    image: "/Images/footer-news-news/desk-community.webp",
    imageAlt: "A team working together",
    featured: false,
  },
  {
    badge: "BUSINESS",
    badgeBg: "#B07A00",
    title: "Business",
    description: "News for business customers.",
    image: "/Images/footer-news-news/desk-business.webp",
    imageAlt: "A business meeting",
    featured: false,
  },
] as const;

export default function NewsDesksSection() {
  return (
    <section
      id="desks"
      className="w-full bg-[#F7F5F0] px-6 py-[50px] sm:px-10 lg:px-[120px]"
      style={{
        background:
          "linear-gradient(134deg, rgba(255, 239, 247, 1) 23%, rgba(147, 197, 253, 1) 100%)",
      }}
    >
      <div className="mx-auto flex max-w-[1200px] flex-col gap-7">
        {/* Header */}
        <div className="flex flex-col gap-[9px]">
          <p className="flex items-center gap-3">
            <span
              className="text-[28px] font-medium italic uppercase leading-none text-[#E8C9D8]"
              style={{ fontFamily: "var(--font-poppins), sans-serif" }}
            >
              02
            </span>
            <span
              className="text-[12.5px] font-bold uppercase tracking-[0.22em] text-[#A3237D]"
              style={{ fontFamily: "var(--font-poppins), sans-serif" }}
            >
              News desks
            </span>
          </p>

          <h2
            className="pt-[3px] text-[32px] font-extrabold leading-[1.12] tracking-[-0.01em] text-[#0A1446] sm:text-[42px] sm:leading-[47px]"
            style={{ fontFamily: "var(--font-poppins), sans-serif" }}
          >
            Where stories <span className="text-[#A3237D]">will appear</span>
          </h2>

          <p className="text-[17px] leading-[27.2px] text-[#1E1B2E]">
            Topics we’ll report on. No stories are published on any desk yet —
            we won’t fill them with placeholders.
          </p>
        </div>

        {/* 3-Column Bento Grid (1 featured tall left + 4 right) */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr] lg:grid-rows-[232px_232px]">
          {newsDesks.map((desk) => (
            <article
              key={desk.badge}
              className={`relative flex items-end overflow-hidden rounded-[26px] bg-[#0A1446] ${
                desk.featured
                  ? "min-h-[320px] md:col-span-2 lg:col-span-1 lg:row-span-2 lg:h-[480px]"
                  : "min-h-[232px]"
              }`}
            >
              <Image
                src={desk.image}
                alt={desk.imageAlt}
                fill
                sizes={
                  desk.featured
                    ? "(min-width: 1024px) 480px, 100vw"
                    : "(min-width: 1024px) 344px, (min-width: 768px) 50vw, 100vw"
                }
                className="object-cover"
              />

              {/* Dark bottom readability gradient */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(0deg, rgba(10, 10, 30, 0.92) 0%, rgba(10, 10, 30, 0.15) 65%)",
                }}
              />

              <div className="relative z-10 flex flex-col items-start gap-[5px] px-6 pb-6 pt-[25px] text-white">
                <span
                  className="inline-flex rounded-[6px] px-[10px] pb-[6px] pt-[5px] text-[10.5px] font-extrabold uppercase tracking-[0.12em] text-white"
                  style={{
                    backgroundColor: desk.badgeBg,
                    fontFamily: "var(--font-poppins), sans-serif",
                  }}
                >
                  {desk.badge}
                </span>

                <h3
                  className={`pt-1.5 font-extrabold leading-[1.15] text-white ${
                    desk.featured ? "text-[28px] sm:text-[32px]" : "text-[22px]"
                  }`}
                  style={{ fontFamily: "var(--font-poppins), sans-serif" }}
                >
                  {desk.title}
                </h3>

                <p className="pb-1.5 text-[13.5px] leading-[21.6px] text-white/85">
                  {desk.description}
                </p>

                <span
                  className="inline-flex items-center gap-2 rounded-full border border-dashed border-white/45 bg-white/14 px-3 pb-[7px] pt-[6px] text-[12px] font-extrabold text-white"
                  style={{ fontFamily: "var(--font-poppins), sans-serif" }}
                >
                  <Image
                    src="/Images/footer-news-news/icons/desk-pill-icon.svg"
                    alt=""
                    width={16}
                    height={16}
                    className="h-4 w-4 shrink-0"
                  />
                  <span>No stories yet</span>
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
