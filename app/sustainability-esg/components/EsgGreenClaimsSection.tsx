import Image from "next/image";
import Link from "next/link";
import SectionHeader from "./SectionHeader";

const blockedClaims = [
  {
    claim: "Carbon neutral",
    description: "Needs a full measured\nfootprint and credible\noffsets.",
    isThreeLine: true,
  },
  {
    claim: "Net zero",
    description: "Needs a verified target and\npathway.",
    isThreeLine: false,
  },
  {
    claim: "100% renewable",
    description: "Needs contracts and\nmeasured energy use.",
    isThreeLine: false,
  },
  {
    claim: "Green network",
    description: "Our network relies on\npartners we don’t control.",
    isThreeLine: false,
  },
  {
    claim: "Eco-friendly",
    description: "Too vague to prove — so we\nwon’t use it.",
    isThreeLine: false,
  },
] as const;

export default function EsgGreenClaimsSection() {
  return (
    <section
      aria-labelledby="esg-section-05"
      className="w-full bg-white px-6 py-[50px] sm:px-10 lg:px-[120px]"
    >
      <div className="mx-auto flex w-full max-w-[1200px] flex-col items-center gap-[20px]">
        <SectionHeader
          number="05"
          eyebrow="Green claims"
          headingId="esg-section-05"
          title={
            <>
              Claims we <span className="text-[#A3237D]">won’t make</span>
            </>
          }
          subtitle="Not until we can prove them, in line with the CMA Green Claims Code."
        />

        {/* 5 Blocked Claim Cards */}
        <div className="grid w-full grid-cols-1 gap-[16px] pt-[14px] sm:grid-cols-2 lg:grid-cols-5">
          {blockedClaims.map((item) => (
            <article
              key={item.claim}
              className={`flex flex-col items-center gap-[9.4px] rounded-[24px] border border-[#E3E8F4] bg-white px-[22px] pt-[22px] text-center ${
                item.isThreeLine ? "pb-[22px]" : "pb-[42.8px]"
              }`}
            >
              <div className="flex h-[52px] w-[52px] items-center justify-center rounded-[26px] bg-[#FDE8E8]">
                <Image
                  src="/Images/sustainability-esg/icons/icon-claim-blocked.svg"
                  alt=""
                  width={24}
                  height={24}
                  className="h-[24px] w-[24px]"
                />
              </div>

              <h3
                className="pt-[3.7px] pb-[1px] text-[19px] font-extrabold leading-[1.3] text-[#B32C2C] line-through"
                style={{ fontFamily: "var(--font-poppins), sans-serif" }}
              >
                {item.claim}
              </h3>

              <p className="text-[13px] font-normal leading-[20.8px] text-[#4A5372]">
                {item.description.split("\n").map((line, index) => (
                  <span key={line}>
                    {index > 0 && <br />}
                    {line}
                  </span>
                ))}
              </p>
            </article>
          ))}
        </div>

        {/* Challenge Banner */}
        <div className="flex w-full flex-col items-start justify-between gap-4 rounded-[20px] bg-[#0B1F2A] px-[24px] py-[18px] sm:flex-row sm:items-center">
          <p className="text-[14px] font-normal leading-[22.4px] text-white">
            See a green claim from us that you don’t think we can back up? Tell
            us and we’ll review it.
          </p>

          <Link
            href="/contact"
            className="shrink-0 text-[14px] font-extrabold leading-[1.6] text-[#8FF0CF] underline underline-offset-4 transition hover:text-white"
          >
            Challenge a claim →
          </Link>
        </div>
      </div>
    </section>
  );
}
