import Image from "next/image";
import { COMPANIES_HOUSE_URL } from "./LeadershipBoardHero";

const wontPublishItems = [
  "Made-up job titles, biographies or headshots",
  "Board committees or charters that haven’t been confirmed",
  "Ownership percentages that aren’t on the public record",
  "Private details such as home addresses or identity verification codes",
  "Group leaders presented as running the UK company",
] as const;

const checkSteps = [
  {
    title: "Open Companies House",
    description: "Search for company number 15021457.",
  },
  {
    title: "Look at “People”",
    description: "See current and former officers, and the PSC register.",
  },
  {
    title: "Check the filing history",
    description: "See the latest documents and any notices on the company.",
  },
] as const;

export default function WontPublishAndCheckSection() {
  return (
    <section className="w-full bg-white px-6 py-[50px] sm:px-10 lg:px-[120px]">
      <div className="mx-auto grid w-full max-w-[1200px] grid-cols-1 gap-[24px] lg:grid-cols-2">
        {/* Left Dark Card */}
        <article className="relative flex flex-col gap-[14px] overflow-hidden rounded-[30px] bg-[#160B33] p-[36px] lg:pb-[89.13px]">
          <Image
            src="/Images/leadership-board/wont-publish-bg-70e07d.png"
            alt=""
            fill
            sizes="(max-width: 1024px) 100vw, 587px"
            className="object-cover opacity-[0.25]"
          />

          <h3
            className="relative z-10 pt-[1px] pb-[2px] text-[26px] font-extrabold leading-[1.2] tracking-[-0.01em] text-white"
            style={{ fontFamily: "var(--font-poppins), sans-serif" }}
          >
            What we won’t publish
          </h3>

          <ul className="relative z-10 flex flex-col gap-[12px]">
            {wontPublishItems.map((item) => (
              <li key={item} className="flex items-start gap-[12px]">
                <span className="flex h-[28px] w-[28px] shrink-0 items-center justify-center rounded-[14px] bg-[#E0127C]">
                  <Image
                    src="/Images/leadership-board/icons/icon-wont-publish.svg"
                    alt=""
                    width={14}
                    height={14}
                    className="h-[14px] w-[14px]"
                  />
                </span>
                <span className="text-[14.5px] font-normal leading-[23.2px] text-white/90">
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </article>

        {/* Right White Card */}
        <article className="flex flex-col gap-[16px] rounded-[30px] border border-[#E3E8F4] bg-white p-[36px]">
          <h3
            className="pt-[1px] pb-[2px] text-[26px] font-extrabold leading-[1.2] tracking-[-0.01em] text-[#0A1446]"
            style={{ fontFamily: "var(--font-poppins), sans-serif" }}
          >
            Check the record yourself
          </h3>

          <ol className="flex flex-col gap-[14px]">
            {checkSteps.map((step) => (
              <li key={step.title} className="flex items-start gap-[14px]">
                <span
                  aria-hidden="true"
                  className="h-[44px] w-[44px] shrink-0 rounded-[14px] bg-[#EEF3FF]"
                />
                <div className="flex flex-col">
                  <p className="text-[14.5px] font-bold leading-[1.6] text-[#0A1446]">
                    {step.title}
                  </p>
                  <p className="text-[14.5px] font-normal leading-[23.2px] text-[#1E1B2E]">
                    {step.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          <div className="pt-[4px]">
            <a
              href={COMPANIES_HOUSE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-[8px] rounded-[12px] border-2 border-transparent py-[12.5px] pl-[2px] pr-[2px] text-[15px] font-semibold text-white shadow-[0px_10px_26px_0px_rgba(224,18,124,0.4)] transition hover:brightness-110"
              style={{
                fontFamily: "var(--font-poppins), sans-serif",
                background:
                  "linear-gradient(90deg, rgba(240, 22, 138, 1) 0%, rgba(224, 18, 124, 1) 50%, rgba(200, 16, 110, 1) 100%)",
              }}
            >
              <span>Open the record</span>
              <Image
                src="/Images/leadership-board/icons/icon-btn-arrow.svg"
                alt=""
                width={16}
                height={16}
                className="h-[16px] w-[16px] shrink-0"
              />
            </a>
          </div>
        </article>
      </div>
    </section>
  );
}
