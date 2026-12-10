import Image from "next/image";
import SectionHeader from "./SectionHeader";

const sourceCards = [
  {
    title: "CMA Green Claims Code",
    description:
      "How environmental claims must be truthful and\nclear. Opens in a new tab.",
    href: "https://www.gov.uk/government/publications/green-claims-code-making-environmental-claims",
    icon: "/Images/sustainability-esg/icons/source-cma.svg",
  },
  {
    title: "ASA: environmental claims",
    description:
      "Advertising rules for green claims. Opens in a\nnew tab.",
    href: "https://www.asa.org.uk/topic/environmental_claims.html",
    icon: "/Images/sustainability-esg/icons/source-asa.svg",
  },
  {
    title: "GHG Protocol",
    description:
      "The standard for measuring Scope 1, 2 and 3\nemissions. Opens in a new tab.",
    href: "https://ghgprotocol.org/",
    icon: "/Images/sustainability-esg/icons/source-ghg.svg",
  },
] as const;

export default function EsgSourcesSection() {
  return (
    <section
      aria-labelledby="esg-section-08"
      className="w-full bg-white px-6 py-[50px] sm:px-10 lg:px-[120px]"
    >
      <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-[28px]">
        <SectionHeader
          number="08"
          eyebrow="Sources"
          align="left"
          headingId="esg-section-08"
          title={
            <>
              Rules we <span className="text-[#A3237D]">follow</span>
            </>
          }
        />

        <div className="grid w-full grid-cols-1 gap-[16px] md:grid-cols-3">
          {sourceCards.map((card) => (
            <a
              key={card.title}
              href={card.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-[14px] rounded-[20px] border border-[#E3E8F4] bg-white p-[20px] shadow-[0px_10px_20px_0px_rgba(0,0,0,0.1)] transition hover:-translate-y-0.5 hover:border-[#C9D1E4]"
            >
              <span className="flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-[14px] bg-[#E3F8EF]">
                <Image
                  src={card.icon}
                  alt=""
                  width={20}
                  height={20}
                  className="h-[20px] w-[20px]"
                />
              </span>

              <span className="flex flex-col gap-[4px]">
                <span
                  className="py-[1px] text-[15px] font-extrabold leading-[1.3] text-[#0A1446]"
                  style={{ fontFamily: "var(--font-poppins), sans-serif" }}
                >
                  {card.title}
                </span>
                <span className="text-[12.5px] font-normal leading-[20px] text-[#5B6480]">
                  {card.description.split("\n").map((line, index) => (
                    <span key={line}>
                      {index > 0 && <br className="hidden xl:inline" />}
                      {index > 0 ? ` ${line}` : line}
                    </span>
                  ))}
                </span>
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
