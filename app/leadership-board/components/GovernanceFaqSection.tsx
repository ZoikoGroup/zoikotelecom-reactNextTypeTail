import Image from "next/image";
import SectionHeader from "./SectionHeader";

const faqItems = [
  {
    question: "Who runs Zoiko Telecom?",
    answer:
      "Zoiko Telecom Ltd (company number 15021457) lists two current directors on Companies House: Junior Taylor and ZOIKO GROUP INC. The public register does not describe day-to-day job titles or operational responsibilities.",
  },
  {
    question: "Who owns Zoiko Telecom?",
    answer:
      "Companies House lists Zoiko Communications Group Inc as the corporate person with significant control (PSC) of Zoiko Telecom Ltd. Check the live PSC register on Companies House for the latest official details.",
  },
  {
    question: "Why are there no photos or biographies?",
    answer:
      "We do not publish invented job titles, biographies, or headshots. Executive profiles and photos will only be added once each person has approved their profile.",
  },
  {
    question: "Is the Zoiko Group leadership team the same?",
    answer:
      "No. Zoiko Communications Group has its own websites describing its global leadership, which does not automatically describe who runs Zoiko Telecom Ltd in the UK — so we do not copy group profiles onto this page.",
  },
  {
    question: "Is the company in good standing?",
    answer:
      "You can check Zoiko Telecom Ltd’s current status, confirmation statements, accounts, and filing history directly on the live Companies House register using company number 15021457.",
  },
  {
    question: "Something here is wrong",
    answer:
      "The live Companies House register is always the source of truth. If anything on this page appears out of date against the public register, please let us know via our Contact page.",
  },
] as const;

export default function GovernanceFaqSection() {
  return (
    <section
      aria-labelledby="leadership-section-05"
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
            src="/Images/leadership-board/faq-office-30d136.png"
            alt="An office meeting room"
            fill
            sizes="(max-width: 1024px) 100vw, 380px"
            className="object-cover"
          />
        </div>

        {/* Right FAQ Column */}
        <div className="flex w-full flex-1 flex-col gap-[28px]">
          <SectionHeader
            number="05"
            eyebrow="Questions"
            align="left"
            headingId="leadership-section-05"
            title={
              <>
                Governance <span className="text-[#A3237D]">FAQs</span>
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
