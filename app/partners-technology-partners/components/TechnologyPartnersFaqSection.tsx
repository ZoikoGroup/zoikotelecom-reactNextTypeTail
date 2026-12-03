const faqItems = [
  {
    question:
      "What’s the difference between a technology partner and a reseller?",
    answer:
      "Technology partners explore building, integrating or collaborating with Zoiko Telecom across network, device, IoT, cloud, systems or security capabilities. Resellers and channel partners sell or refer Zoiko services through our Partner Programme.",
  },
  {
    question: "Do you have a public API or developer sandbox?",
    answer:
      "No public API or developer sandbox is listed or confirmed on this page. Technical interfaces and access are only discussed during owner review and due diligence where relevant to a specific collaboration.",
  },
  {
    question: "How long does a review take?",
    answer:
      "A person reviews every enquiry. Timelines vary depending on the track, scope, and which internal teams need to look at fit screening and due diligence.",
  },
  {
    question: "Does sending an enquiry mean we’re partners?",
    answer:
      "No. Submitting an enquiry brief or getting in touch is an initial conversation only. No step is automatic, and no partnership or commitment exists until both sides sign an agreement.",
  },
  {
    question: "Can I list Zoiko as a partner on my website?",
    answer:
      "No. You may not list Zoiko Telecom as a partner, display partner logos, or claim an integration without an executed written agreement and explicit brand approval.",
  },
  {
    question: "Where do I report a security vulnerability?",
    answer:
      "Please do not include exploit details or test against Zoiko systems through a partnership enquiry. Use our dedicated Vulnerability Policy and security reporting route so it reaches the right team quickly.",
  },
] as const;

export default function TechnologyPartnersFaqSection() {
  return (
    <section
      aria-labelledby="tech-partners-faq-heading"
      className="w-full px-6 py-[50px] sm:px-10 lg:px-[120px]"
      style={{
        background: "linear-gradient(180deg, #F6F4FF 0%, #FFFFFF 100%)",
      }}
    >
      <div className="mx-auto flex max-w-[1200px] flex-col gap-7">
        {/* Header */}
        <div className="flex flex-col gap-3">
          <p className="flex items-center gap-3">
            <span
              className="text-[28px] font-medium italic uppercase leading-none text-[#E8C9D8]"
              style={{ fontFamily: "var(--font-poppins), sans-serif" }}
            >
              06
            </span>
            <span
              className="text-[12.5px] font-bold uppercase tracking-[0.22em] text-[#A3237D]"
              style={{ fontFamily: "var(--font-poppins), sans-serif" }}
            >
              Questions
            </span>
          </p>

          <h2
            id="tech-partners-faq-heading"
            className="text-[32px] font-extrabold leading-[1.12] tracking-[-0.01em] text-[#0A1446] sm:text-[42px] sm:leading-[47px]"
            style={{ fontFamily: "var(--font-poppins), sans-serif" }}
          >
            Technology Partners <span className="text-[#A3237D]">FAQs</span>
          </h2>
        </div>

        {/* 2-Column Accordion Grid */}
        <div className="grid grid-cols-1 items-start gap-x-6 gap-y-[14px] md:grid-cols-2">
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
    </section>
  );
}
