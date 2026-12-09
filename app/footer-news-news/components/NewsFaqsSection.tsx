import Image from "next/image";

const faqItems = [
  {
    question: "Why are there no news articles?",
    answer:
      "News and Blogs currently share one page — “Blogs & News”, where everything today is a blog. When we publish company news, it will be dated, labelled NEWS, and listed here rather than filled with placeholders.",
  },
  {
    question: "What’s the difference between news and a blog?",
    answer:
      "Company news covers factual updates about Zoiko Telecom, dated and attributed with linked sources. Blogs cover guides and commentary to help you get more from your services.",
  },
  {
    question: "Are offers ever shown as news?",
    answer:
      "No. Promotions and offers are always clearly labelled OFFER and kept separate from company news.",
  },
  {
    question: "How will I know if a story has changed?",
    answer:
      "Published stories that change include a clear correction note saying what changed and when, or an updated date when new information is added.",
  },
  {
    question: "Where are press releases?",
    answer:
      "Official company statements approved before release are labelled PRESS and can be browsed on our News & Media page.",
  },
  {
    question: "Can I subscribe to news updates?",
    answer:
      "There is no separate news subscription feed yet. You can check back here or visit our Blogs & News page for current articles.",
  },
] as const;

export default function NewsFaqsSection() {
  return (
    <section
      aria-labelledby="news-faq-heading"
      className="w-full bg-[#F7F5F0] px-6 py-[50px] sm:px-10 lg:px-[120px]"
    >
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-start gap-[34px] lg:grid-cols-[380px_1fr]">
        {/* Left Feature Photo */}
        <figure
          className="relative h-[320px] w-full overflow-hidden rounded-[30px] lg:h-[460px]"
          style={{
            background:
              "linear-gradient(130deg, #141E63 0%, #7B3FE4 61%, #E0127C 100%)",
          }}
        >
          <Image
            src="/Images/footer-news-news/faq-reading-news.webp"
            alt="Reading the news with coffee"
            fill
            sizes="(min-width: 1024px) 380px, 100vw"
            className="object-cover"
          />
        </figure>

        {/* Right FAQ Accordion */}
        <div className="flex flex-col gap-7">
          <div className="flex flex-col gap-3">
            <p className="flex items-center gap-3">
              <span
                className="text-[28px] font-medium italic uppercase leading-none text-[#E8C9D8]"
                style={{ fontFamily: "var(--font-poppins), sans-serif" }}
              >
                07
              </span>
              <span
                className="text-[12.5px] font-bold uppercase tracking-[0.22em] text-[#A3237D]"
                style={{ fontFamily: "var(--font-poppins), sans-serif" }}
              >
                Questions
              </span>
            </p>

            <h2
              id="news-faq-heading"
              className="text-[32px] font-extrabold leading-[1.12] tracking-[-0.01em] text-[#0A1446] sm:text-[42px] sm:leading-[47px]"
              style={{ fontFamily: "var(--font-poppins), sans-serif" }}
            >
              News <span className="text-[#A3237D]">FAQs</span>
            </h2>
          </div>

          <div className="flex flex-col gap-[14px]">
            {faqItems.map((item) => (
              <details
                key={item.question}
                className="group rounded-[16px] border border-[#E3E6F2] bg-white px-[22px] py-[18px] transition hover:border-[#CFD5EB]"
              >
                <summary
                  className="flex cursor-pointer list-none items-center justify-between gap-4 text-[16px] font-semibold leading-[25px] text-[#0A1446] [&::-webkit-details-marker]:hidden"
                  style={{ fontFamily: "var(--font-poppins), sans-serif" }}
                >
                  <span>{item.question}</span>
                  <span
                    aria-hidden="true"
                    className="shrink-0 text-[22px] font-semibold leading-[22px] text-[#E0127C] transition-transform duration-200 group-open:rotate-45"
                    style={{ fontFamily: "var(--font-poppins), sans-serif" }}
                  >
                    +
                  </span>
                </summary>

                <p className="mt-3 border-t border-[#EEF0F6] pt-3 text-[14px] leading-[22.4px] text-[#3A4268]">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
