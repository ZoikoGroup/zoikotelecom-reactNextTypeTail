import Image from "next/image";

const articleChecklist = [
  {
    title: "A clear NEWS label",
    description: "So you know it isn’t a blog or an offer.",
    icon: "/Images/footer-news-news/icons/article-news-label.svg",
  },
  {
    title: "A factual headline",
    description: "Describing what happened — no clickbait.",
    icon: "/Images/footer-news-news/icons/article-factual-headline.svg",
  },
  {
    title: "When it was published and updated",
    description: "With the time zone, so it’s never ambiguous.",
    icon: "/Images/footer-news-news/icons/article-published-time.svg",
  },
  {
    title: "Where facts come from",
    description: "Linked sources, dated where it matters.",
    icon: "/Images/footer-news-news/icons/article-linked-sources.svg",
  },
] as const;

export default function ArticleAnatomySection() {
  return (
    <section
      className="w-full bg-[#F7F5F0] px-6 py-[50px] sm:px-10 lg:px-[120px]"
      style={{
        background:
          "linear-gradient(134deg, rgba(255, 239, 247, 1) 23%, rgba(147, 197, 253, 1) 100%)",
      }}
    >
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-10 lg:grid-cols-[544px_1fr]">
        {/* Left Checklist */}
        <div className="flex flex-col gap-7">
          <div className="flex flex-col gap-3">
            <p className="flex items-center gap-3">
              <span
                className="text-[28px] font-medium italic uppercase leading-none text-[#E8C9D8]"
                style={{ fontFamily: "var(--font-poppins), sans-serif" }}
              >
                04
              </span>
              <span
                className="text-[12.5px] font-bold uppercase tracking-[0.22em] text-[#A3237D]"
                style={{ fontFamily: "var(--font-poppins), sans-serif" }}
              >
                Every story
              </span>
            </p>

            <h2
              className="text-[32px] font-extrabold leading-[1.12] tracking-[-0.01em] text-[#0A1446] sm:text-[42px] sm:leading-[47px]"
              style={{ fontFamily: "var(--font-poppins), sans-serif" }}
            >
              What a news article{" "}
              <span className="text-[#A3237D]">
                will
                <br className="hidden sm:inline" /> show
              </span>
            </h2>
          </div>

          <ol className="flex flex-col gap-3">
            {articleChecklist.map((item) => (
              <li
                key={item.title}
                className="flex items-start gap-[14px] rounded-[18px] border border-[#E6E1D6] bg-white p-4"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#E0127C]">
                  <Image
                    src={item.icon}
                    alt=""
                    width={20}
                    height={20}
                    className="h-5 w-5"
                  />
                </span>

                <div className="flex flex-col gap-px pb-px">
                  <h3
                    className="text-[15px] font-extrabold leading-[1.3] text-[#0A1446]"
                    style={{ fontFamily: "var(--font-poppins), sans-serif" }}
                  >
                    {item.title}
                  </h3>
                  <p className="text-[13.5px] leading-[21.6px] text-[#1E1B2E]">
                    {item.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        {/* Right Phone Anatomy Illustration */}
        <div className="flex items-center justify-center">
          <Image
            src="/Images/footer-news-news/article-structure-visual.webp"
            alt="Anatomy of a dated and attributed Zoiko News article showing label, headline, publication timezone, and linked sources"
            width={677}
            height={603}
            className="h-auto w-full max-w-[677px] object-contain"
          />
        </div>
      </div>
    </section>
  );
}
