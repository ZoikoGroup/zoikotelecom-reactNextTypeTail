import Image from "next/image";

const faqItems = [
  {
    question: "Where are the guides?",
    answer:
      "Our dedicated Insights & Guides library isn’t live yet. Until it launches, you can find existing explainers and set-up help on our Full Fibre, Ultrafast broadband, eSIM, and Roaming product pages linked above.",
  },
  {
    question: "Can a guide tell me what’s available at my address?",
    answer:
      "No. Guides provide general information only and are not a quote or live availability check. What’s available at your address is confirmed when you run an availability check.",
  },
  {
    question: "What’s the difference between a guide and a blog?",
    answer:
      "Guides give step-by-step instructions with prerequisites, expected outcomes, and safety warnings before risky steps. Blogs provide commentary and broader tips.",
  },
  {
    question: "My device isn’t covered — what should I do?",
    answer:
      "We only list device steps for models we have tested. If yours isn’t listed, check your manufacturer’s documentation or visit our Technical Support page for safe troubleshooting steps.",
  },
  {
    question: "How do I know a guide is up to date?",
    answer:
      "Every published guide links to its sources, shows when it was last reviewed, and is checked by a second person before publication.",
  },
  {
    question: "Something in a guide is wrong",
    answer:
      "Use the Report a mistake button above or contact our team with the page details so we can check and correct it.",
  },
] as const;

export default function InsightsGuidesFaqsSection() {
  return (
    <section
      aria-labelledby="insights-guides-faq-heading"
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
            src="/Images/footer-news-insights-guides/faq-reading-tablet.webp"
            alt="Reading on a tablet"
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
              id="insights-guides-faq-heading"
              className="text-[32px] font-extrabold leading-[1.12] tracking-[-0.01em] text-[#0A1446] sm:text-[42px] sm:leading-[47px]"
              style={{ fontFamily: "var(--font-poppins), sans-serif" }}
            >
              Insights &amp; Guides{" "}
              <span className="text-[#A3237D]">FAQs</span>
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
