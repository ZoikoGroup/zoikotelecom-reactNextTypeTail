import Image from "next/image";
import Link from "next/link";
import SectionHeader from "./SectionHeader";

export default function EsgCommitmentsSection() {
  return (
    <section
      id="where-we-are"
      aria-labelledby="esg-section-01"
      className="w-full bg-white px-6 py-[50px] sm:px-10 lg:px-[120px]"
    >
      <div className="mx-auto flex w-full max-w-[1200px] flex-col items-center gap-[34px]">
        <SectionHeader
          number="01"
          eyebrow="Where we are"
          headingId="esg-section-01"
          title={
            <>
              Commitments <span className="text-[#A3237D]">vs</span> results
            </>
          }
          subtitle="Two different things. We’re clear about which is which."
        />

        <div className="grid w-full grid-cols-1 gap-[24px] md:grid-cols-2">
          {/* Left Card: What we've committed to */}
          <article
            className="relative flex min-h-[386.44px] items-end overflow-hidden rounded-[32px]"
            style={{
              background:
                "linear-gradient(147deg, rgba(31, 181, 143, 1) 0%, rgba(10, 20, 70, 1) 100%)",
            }}
          >
            <Image
              src="/Images/sustainability-esg/card-wind-turbines-2e28b2.png"
              alt="Wind turbines silhouetted against a sunset"
              fill
              sizes="(max-width: 768px) 100vw, 588px"
              className="object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(0deg, rgba(4, 20, 24, 0.96) 30%, rgba(4, 20, 24, 0.2) 100%)",
              }}
            />

            <div className="relative z-10 flex flex-col items-start gap-[8px] p-[32px]">
              <span
                className="inline-flex rounded-full border border-white/30 bg-white/[0.16] px-[12px] pt-[6px] pb-[7px] text-[11px] font-extrabold tracking-[0.1em] text-white"
                style={{ fontFamily: "var(--font-poppins), sans-serif" }}
              >
                WHAT WE’VE COMMITTED TO
              </span>

              <h3
                className="pt-[5px] pb-[2px] text-[28px] font-extrabold leading-[1.2] tracking-[-0.01em] text-white"
                style={{ fontFamily: "var(--font-poppins), sans-serif" }}
              >
                Our ESG Policy
              </h3>

              <p className="pb-[10px] text-[14.5px] font-normal leading-[23.2px] text-white/85">
                Our policy sets out what we intend to do on the environment,
                people
                <br className="hidden xl:inline" /> and governance. It was
                approved on 4 May 2024, as stated in the
                <br className="hidden xl:inline" /> policy.
              </p>

              <Link
                href="/legal-esg-policy"
                className="inline-flex items-center justify-center gap-[8px] rounded-[12px] border-2 border-transparent py-[12.5px] pl-[2px] pr-[2px] text-[15px] font-semibold text-white shadow-[0px_10px_26px_0px_rgba(224,18,124,0.4)] transition hover:brightness-110"
                style={{
                  fontFamily: "var(--font-poppins), sans-serif",
                  background:
                    "linear-gradient(90deg, rgba(240, 22, 138, 1) 0%, rgba(224, 18, 124, 1) 50%, rgba(200, 16, 110, 1) 100%)",
                }}
              >
                <span>Read the ESG Policy</span>
                <Image
                  src="/Images/sustainability-esg/icons/icon-btn-arrow.svg"
                  alt=""
                  width={16}
                  height={16}
                  className="h-[16px] w-[16px] shrink-0"
                />
              </Link>
            </div>
          </article>

          {/* Right Card: What we've measured */}
          <article
            className="relative flex min-h-[384.44px] items-end overflow-hidden rounded-[32px]"
            style={{
              background:
                "linear-gradient(147deg, rgba(61, 123, 255, 1) 0%, rgba(22, 11, 51, 1) 100%)",
            }}
          >
            <Image
              src="/Images/sustainability-esg/card-green-hills-1d7727.png"
              alt="Sunlit green hills and fields"
              fill
              sizes="(max-width: 768px) 100vw, 588px"
              className="object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(0deg, rgba(4, 20, 24, 0.96) 30%, rgba(4, 20, 24, 0.2) 100%)",
              }}
            />

            <div className="relative z-10 flex flex-col items-start gap-[6px] p-[32px]">
              <span
                className="inline-flex rounded-full border border-white/30 bg-white/[0.16] px-[12px] pt-[6px] pb-[7px] text-[11px] font-extrabold tracking-[0.1em] text-white"
                style={{ fontFamily: "var(--font-poppins), sans-serif" }}
              >
                WHAT WE’VE MEASURED
              </span>

              <p
                className="pt-[8px] text-[38px] font-extrabold leading-[1] text-[#FFD58A] sm:text-[46px]"
                style={{ fontFamily: "var(--font-poppins), sans-serif" }}
              >
                Not published
              </p>

              <h3
                className="pt-[1px] pb-[2px] text-[28px] font-extrabold leading-[1.2] tracking-[-0.01em] text-white"
                style={{ fontFamily: "var(--font-poppins), sans-serif" }}
              >
                No results yet
              </h3>

              <p className="pt-[2px] text-[14.5px] font-normal leading-[23.2px] text-white/85">
                We haven’t published any measured environmental or social
                results.
                <br className="hidden xl:inline" /> When we do, each one will
                show its period, method and what it
                <br className="hidden xl:inline" /> leaves out.
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
