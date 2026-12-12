import Image from "next/image";

const OFFER_FAQS = [
  {
    question: "What’s the offer?",
    answer:
      "25% off the first 6 months of eligible recurring business broadband or hosted voice charges on a new approved contract. Standard rate applies from month 7.",
  },
  {
    question: "When does it run?",
    answer:
      "You can request a written quote including the offer from 4 to 31 January 2027 (UK time), and accept your approved quote by 14 February 2027.",
  },
  {
    question: "Can I get connected before Christmas?",
    answer:
      "No connection date is promised before Christmas or until site availability is confirmed in writing on your approved order.",
  },
  {
    question: "Does it include routers or installation?",
    answer:
      "No. Hardware such as routers and phones, installation, set-up charges, leased lines, wholesale services, and third-party costs are excluded.",
  },
  {
    question: "I’m already a customer — can I get it?",
    answer:
      "This seasonal offer is for new eligible business customers unless we confirm otherwise in writing. Any existing contracted discounts remain honoured.",
  },
  {
    question: "Can I combine it with another offer?",
    answer:
      "No — only one offer applies per qualifying account, and it cannot be combined with other promotional offers or exchanged for cash.",
  },
  {
    question: "Is there a home broadband or mobile offer?",
    answer:
      "No. This New Year 2027 promotion covers business broadband and hosted voice only. You can view our standard home broadband and SIM-only mobile plans on their dedicated pages.",
  },
] as const;

export default function OfferFaqsSection() {
  return (
    <section className="bg-white px-4 py-14 sm:px-8 lg:px-[120px] lg:py-[50px]">
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-start gap-[34px] lg:grid-cols-[380px_1fr]">
        {/* Left tall seasonal city card */}
        <div className="relative h-[360px] w-full overflow-hidden rounded-[30px] bg-[linear-gradient(130deg,#141E63_0%,#7B3FE4_61%,#E0127C_100%)] shadow-[0_20px_48px_rgba(10,20,70,0.12)] sm:h-[460px] lg:h-[657px]">
          <Image
            src="/Images/holiday-sales-promotions/faq-winter-city.webp"
            alt="Snowy city street during winter season"
            fill
            sizes="(min-width: 1024px) 380px, 100vw"
            className="object-cover"
          />
        </div>

        {/* Right FAQs */}
        <div>
          <p className="flex items-center gap-3 uppercase">
            <span
              className="text-[24px] leading-none font-medium italic text-[#E8C9D8] sm:text-[28px]"
              style={{ fontFamily: "var(--font-poppins), sans-serif" }}
            >
              07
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
            Offer <span className="text-[#A3237D]">FAQs</span>
          </h2>

          <div className="mt-7 flex flex-col gap-[14px]">
            {OFFER_FAQS.map((item) => (
              <details
                key={item.question}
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
