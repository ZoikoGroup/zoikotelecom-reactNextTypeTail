import Image from "next/image";

const workflowSteps = [
  {
    title: "Draft",
    description: "A writer prepares the story.",
    icon: "/Images/footer-news-news/icons/flow-draft.svg",
  },
  {
    title: "Evidence",
    description: "Facts and sources attached.",
    icon: "/Images/footer-news-news/icons/flow-evidence.svg",
  },
  {
    title: "Review",
    description: "An editor checks it.",
    icon: "/Images/footer-news-news/icons/flow-review.svg",
  },
  {
    title: "Approval",
    description: "Comms and legal sign off where needed.",
    icon: "/Images/footer-news-news/icons/flow-approval.svg",
  },
  {
    title: "Publish",
    description: "Dated and labelled NEWS.",
    icon: "/Images/footer-news-news/icons/flow-publish.svg",
  },
] as const;

export default function PublishingProcessSection() {
  return (
    <section className="mx-auto flex w-full max-w-[1248px] flex-col items-center gap-[34px] px-6 py-[50px]">
      {/* Header */}
      <div className="flex max-w-[760px] flex-col items-center gap-[9px] text-center">
        <p className="flex items-center justify-center gap-3">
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
            Behind every story
          </span>
        </p>

        <h2
          className="pt-[3px] text-[32px] font-extrabold leading-[1.12] tracking-[-0.01em] text-[#0A1446] sm:text-[42px] sm:leading-[47px]"
          style={{ fontFamily: "var(--font-poppins), sans-serif" }}
        >
          How news <span className="text-[#A3237D]">gets published</span>
        </h2>

        <p className="text-[17px] leading-[27.2px] text-[#1E1B2E]">
          The process we’re putting in place — every step has an owner.
        </p>
      </div>

      {/* 5-Step Flow Grid */}
      <ol className="grid w-full grid-cols-1 gap-[14px] sm:grid-cols-2 lg:grid-cols-5">
        {workflowSteps.map((step, index) => {
          const isLast = index === workflowSteps.length - 1;

          return (
            <li
              key={step.title}
              className="relative flex flex-col items-center gap-1 rounded-[24px] border border-[#E6E1D6] bg-white px-[18px] pb-[26px] pt-[22px] text-center shadow-[0_10px_20px_rgba(0,0,0,0.1)]"
            >
              <Image
                src={step.icon}
                alt=""
                width={64}
                height={64}
                className="h-16 w-16"
              />

              <h3
                className="pt-[7px] text-[15px] font-semibold leading-[1.3] text-[#0A1446]"
                style={{ fontFamily: "var(--font-poppins), sans-serif" }}
              >
                {step.title}
              </h3>

              <p className="text-[12.5px] leading-[20px] text-[#1E1B2E]">
                {step.description}
              </p>

              {/* Connecting chevron on desktop between cards */}
              {!isLast && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-[14px] top-1/2 z-10 hidden h-[14px] w-[14px] -translate-y-1/2 rotate-45 border-r-[3px] border-t-[3px] border-[#E0127C] lg:block"
                />
              )}
            </li>
          );
        })}
      </ol>
    </section>
  );
}
