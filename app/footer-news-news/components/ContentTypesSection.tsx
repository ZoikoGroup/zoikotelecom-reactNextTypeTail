import Image from "next/image";
import Link from "next/link";

const contentTypes = [
  {
    badge: "NEWS",
    badgeBg: "#E0127C",
    title: "Company news",
    description: "Factual updates about Zoiko Telecom, dated and attributed.",
    footerLabel: "You’re here",
    footerColor: "#E0127C",
    href: null,
    image: "/Images/footer-news-news/type-company-news.webp",
    imageAlt: "A newspaper",
  },
  {
    badge: "BLOG",
    badgeBg: "#7B3FE4",
    title: "Blogs",
    description:
      "Guides and commentary to help you get more from your services.",
    footerLabel: "Go to Blogs",
    footerColor: "#7B3FE4",
    href: "/blogs-news",
    image: "/Images/footer-news-news/type-blogs.webp",
    imageAlt: "Writing on a laptop",
  },
  {
    badge: "PRESS",
    badgeBg: "#1B2A6B",
    title: "Press releases",
    description: "Official company statements, approved before release.",
    footerLabel: "Go to Press Releases",
    footerColor: "#1B2A6B",
    href: "/about-news-media",
    image: "/Images/footer-news-news/type-press-releases.webp",
    imageAlt: "A press conference",
  },
  {
    badge: "OFFER",
    badgeBg: "#B07A00",
    title: "Offers",
    description: "Promotions are always labelled — never presented as news.",
    footerLabel: "Clearly labelled",
    footerColor: "#B07A00",
    href: null,
    image: "/Images/footer-news-news/type-offers.webp",
    imageAlt: "Shopping on a phone",
  },
] as const;

export default function ContentTypesSection() {
  return (
    <section className="mx-auto flex w-full max-w-[1248px] flex-col items-center gap-[34px] px-6 py-[50px]">
      {/* Header */}
      <div className="flex max-w-[760px] flex-col items-center gap-[9px] text-center">
        <p className="flex items-center justify-center gap-3">
          <span
            className="text-[28px] font-medium italic uppercase leading-none text-[#E8C9D8]"
            style={{ fontFamily: "var(--font-poppins), sans-serif" }}
          >
            01
          </span>
          <span
            className="text-[12.5px] font-bold uppercase tracking-[0.22em] text-[#A3237D]"
            style={{ fontFamily: "var(--font-poppins), sans-serif" }}
          >
            Know what you’re reading
          </span>
        </p>

        <h2
          className="pt-[3px] text-[32px] font-extrabold leading-[1.12] tracking-[-0.01em] text-[#0A1446] sm:text-[42px] sm:leading-[47px]"
          style={{ fontFamily: "var(--font-poppins), sans-serif" }}
        >
          Four kinds <span className="text-[#A3237D]">of content</span>
        </h2>

        <p className="text-[17px] leading-[27.2px] text-[#1E1B2E]">
          Each one is labelled, so news is never confused with commentary or
          advertising.
        </p>
      </div>

      {/* 4 Content Type Cards */}
      <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {contentTypes.map((item) => (
          <article
            key={item.badge}
            className="flex flex-col overflow-hidden rounded-[26px] border border-[#E6E1D6] bg-white shadow-[0_10px_20px_rgba(0,0,0,0.1)]"
          >
            <div
              className="relative h-[150px] w-full overflow-hidden"
              style={{
                background:
                  "linear-gradient(152deg, #141E63 0%, #7B3FE4 65%, #E0127C 100%)",
              }}
            >
              <Image
                src={item.image}
                alt={item.imageAlt}
                fill
                sizes="(min-width: 1024px) 288px, (min-width: 640px) 50vw, 100vw"
                className="object-cover"
              />
            </div>

            <div className="flex flex-1 flex-col p-5">
              <div className="flex items-start">
                <span
                  className="inline-flex rounded-[6px] px-[10px] pb-[6px] pt-[5px] text-[11px] font-extrabold uppercase tracking-[0.12em] text-white"
                  style={{
                    backgroundColor: item.badgeBg,
                    fontFamily: "var(--font-poppins), sans-serif",
                  }}
                >
                  {item.badge}
                </span>
              </div>

              <h3
                className="pt-3 pb-1.5 text-[18px] font-extrabold leading-[1.25] text-[#0A1446]"
                style={{ fontFamily: "var(--font-poppins), sans-serif" }}
              >
                {item.title}
              </h3>

              <p className="flex-1 text-[13.5px] leading-[21.6px] text-[#1E1B2E]">
                {item.description}
              </p>

              <div className="pt-3">
                {item.href ? (
                  <Link
                    href={item.href}
                    className="text-[12.5px] font-bold transition hover:underline"
                    style={{
                      color: item.footerColor,
                      fontFamily: "var(--font-poppins), sans-serif",
                    }}
                  >
                    {item.footerLabel}
                  </Link>
                ) : (
                  <span
                    className="text-[12.5px] font-bold"
                    style={{
                      color: item.footerColor,
                      fontFamily: "var(--font-poppins), sans-serif",
                    }}
                  >
                    {item.footerLabel}
                  </span>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
