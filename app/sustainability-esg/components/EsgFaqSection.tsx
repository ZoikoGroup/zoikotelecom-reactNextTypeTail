import Image from "next/image";
import SectionHeader from "./SectionHeader";

const faqItems = [
  {
    question: "Is Zoiko Telecom carbon neutral?",
    answer:
      "No. We do not claim to be carbon neutral because that requires a full measured emissions footprint and credible offsets. Neither has been published yet.",
  },
  {
    question: "Does Zoiko use renewable energy?",
    answer:
      "Preferring renewable energy and improving efficiency are stated objectives in our ESG Policy, not measured results. We will only publish a renewable share once we have verified contracts and kWh data.",
  },
  {
    question: "What’s the difference between this page and the ESG Policy?",
    answer:
      "Our ESG Policy sets out Zoiko Telecom’s formal commitments (approved 4 May 2024). This page separates those commitments from what we have actually measured so far — and lists claims we won’t make until we can prove them.",
  },
  {
    question: "Can I recycle my old phone with you?",
    answer:
      "We don’t run our own take-back or recycling scheme today. You can keep your phone longer, check our trade-in pages, or use an independent local electricals recycling point after removing your data and SIM.",
  },
  {
    question: "Why don’t you show any numbers?",
    answer:
      "We haven’t published checked Scope 1, 2 or 3 emissions or energy figures yet. Instead of showing zero or rough estimates, we label each metric as “Not published” until we can show the period, method and limits.",
  },
  {
    question: "How do I challenge a claim?",
    answer:
      "If you spot a sustainability or green claim from Zoiko Telecom that you think we can’t back up, get in touch through our Contact page and we’ll review it.",
  },
] as const;

export default function EsgFaqSection() {
  return (
    <section
      aria-labelledby="esg-section-09"
      className="w-full px-6 py-[50px] sm:px-10 lg:px-[120px]"
      style={{
        background:
          "linear-gradient(180deg, rgba(245, 243, 255, 1) 0%, rgba(255, 255, 255, 1) 100%)",
      }}
    >
      <div className="mx-auto flex w-full max-w-[1200px] flex-col items-start gap-[34px] lg:flex-row">
        {/* Left Image Column */}
        <div
          className="relative h-[320px] w-full shrink-0 overflow-hidden rounded-[30px] lg:h-[460px] lg:w-[380px]"
          style={{
            background:
              "linear-gradient(130deg, rgba(20, 30, 99, 1) 0%, rgba(123, 63, 228, 1) 61%, rgba(224, 18, 124, 1) 100%)",
          }}
        >
          <Image
            src="/Images/sustainability-esg/faq-solar-panels-6ce69a.png"
            alt="Solar panels under a bright cloudy sky"
            fill
            sizes="(max-width: 1024px) 100vw, 380px"
            className="object-cover"
          />
        </div>

        {/* Right FAQ Column */}
        <div className="flex w-full flex-1 flex-col gap-[28px]">
          <SectionHeader
            number="09"
            eyebrow="Questions"
            align="left"
            headingId="esg-section-09"
            title={
              <>
                Sustainability <span className="text-[#A3237D]">FAQs</span>
              </>
            }
          />

          <div className="flex w-full flex-col gap-[14px]">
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
                    className="flex h-[25px] w-[14.81px] shrink-0 items-center justify-center text-[22px] font-semibold leading-[22px] text-[#E0127C] transition-transform duration-200 group-open:rotate-45"
                    style={{ fontFamily: "var(--font-poppins), sans-serif" }}
                  >
                    +
                  </span>
                </summary>

                <p className="mt-3 border-t border-[#EEF0F6] pt-3 text-[14px] font-normal leading-[22.4px] text-[#3A4268]">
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
