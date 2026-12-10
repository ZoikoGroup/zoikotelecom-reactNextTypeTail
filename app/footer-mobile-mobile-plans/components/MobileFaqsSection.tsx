import Image from "next/image";

const MOBILE_FAQS = [
  {
    question: "What is a SIM-only plan?",
    answer:
      "A plan with data, calls and texts that you put into a phone you already own.",
  },
  {
    question: "Can I keep my number?",
    answer:
      "Yes. Text PAC to 65075 to get a switching code from your current provider, then enter it when you join.",
  },
  {
    question: "Will my phone work?",
    answer:
      "Your phone needs to be unlocked — most phones sold in the UK since December 2021 are.",
  },
  {
    question: "Is 5G included?",
    answer:
      "4G and 5G are available in selected areas and on compatible phones. Check coverage at your postcode before ordering.",
  },
  {
    question: "Where can I see prices?",
    answer:
      "Our current SIM-only plans page shows plan allowances, prices and terms.",
  },
  {
    question: "I’m already a customer",
    answer:
      "Sign in to your MyZoiko account to view, manage or upgrade your existing plan.",
  },
] as const;

export default function MobileFaqsSection() {
  return (
    <section
      id="faqs"
      className="bg-[linear-gradient(180deg,#F5F3FF_0%,#FFFFFF_100%)] px-4 py-14 sm:px-8 lg:px-10 lg:py-[56px]"
    >
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-start gap-[34px] lg:grid-cols-[380px_1fr]">
        {/* Left column: Photo */}
        <div className="relative h-[340px] w-full overflow-hidden rounded-[30px] shadow-[0_20px_48px_rgba(10,20,70,0.12)] sm:h-[420px] lg:h-[460px]">
          <Image
            src="/Images/footer-mobile-mobile-plans/faq-someone-on-phone.webp"
            alt="Person smiling while speaking on their mobile phone"
            fill
            sizes="(min-width: 1024px) 380px, 100vw"
            className="object-cover"
          />
        </div>

        {/* Right column: FAQs */}
        <div>
          <p className="flex items-center gap-3 uppercase">
            <span
              className="text-[24px] leading-none font-medium italic text-[#E8C9D8] sm:text-[28px]"
              style={{ fontFamily: "var(--font-poppins), sans-serif" }}
            >
              04
            </span>
            <span
              className="text-[12.5px] font-bold tracking-[0.22em] text-[#A3237D]"
              style={{ fontFamily: "var(--font-poppins), sans-serif" }}
            >
              QUESTIONS
            </span>
          </p>
          <h2
            className="mt-2.5 text-[32px] leading-[1.12] font-extrabold tracking-[-0.01em] text-[#0A1446] sm:text-[38px] lg:text-[42px]"
            style={{ fontFamily: "var(--font-poppins), sans-serif" }}
          >
            Mobile <span className="text-[#A3237D]">FAQs</span>
          </h2>

          <div className="mt-7 flex flex-col gap-[14px]">
            {MOBILE_FAQS.map((item, idx) => (
              <details
                key={item.question}
                open={idx === 0}
                className="group rounded-[16px] border border-[#E3E6F2] bg-white px-[22px] py-[18px]"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[16px] leading-[1.4] font-semibold text-[#0A1446] [&::-webkit-details-marker]:hidden">
                  <span style={{ fontFamily: "var(--font-poppins), sans-serif" }}>
                    {item.question}
                  </span>
                  <span
                    aria-hidden="true"
                    className="text-[22px] leading-none font-semibold text-[#E0127C] transition-transform duration-200 group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-3 text-[14.5px] leading-[1.6] text-[#3A4466]">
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
