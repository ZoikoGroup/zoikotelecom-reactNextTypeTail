import Image from "next/image";
import SectionHeader from "./SectionHeader";

export default function EsgEmissionsSection() {
  return (
    <section
      aria-labelledby="esg-section-04"
      className="w-full px-6 py-[50px] sm:px-10 lg:px-[120px]"
      style={{
        background:
          "linear-gradient(180deg, rgba(245, 243, 255, 1) 0%, rgba(255, 255, 255, 1) 100%)",
      }}
    >
      <div className="mx-auto flex w-full max-w-[1200px] flex-col items-center gap-[34px]">
        <SectionHeader
          number="04"
          eyebrow="Emissions explained"
          headingId="esg-section-04"
          title={
            <>
              Scope 1, 2 and 3 in{" "}
              <span className="text-[#A3237D]">plain English</span>
            </>
          }
          subtitle="How companies group their emissions. We haven’t completed an inventory yet."
        />

        <div className="grid w-full grid-cols-1 overflow-hidden rounded-[32px] border border-[#E3E8F4] bg-white lg:grid-cols-3">
          {/* Scope 1 */}
          <article className="flex flex-col gap-[7px] border-b border-[#E3E8F4] p-[30px] lg:border-r lg:border-b-0 lg:pb-[104.39px]">
            <div className="flex h-[150px] w-full items-center justify-center">
              <Image
                src="/Images/sustainability-esg/icons/scope-1-illustration.svg"
                alt="Illustration of a company van emitting exhaust"
                width={339}
                height={150}
                className="h-[150px] w-full object-contain"
              />
            </div>

            <p
              className="text-[10.5px] font-extrabold uppercase tracking-[0.14em] text-[#1FB58F]"
              style={{ fontFamily: "var(--font-poppins), sans-serif" }}
            >
              SCOPE 1
            </p>

            <h3
              className="py-[1px] text-[22px] font-extrabold leading-[1.25] tracking-[-0.01em] text-[#0A1446]"
              style={{ fontFamily: "var(--font-poppins), sans-serif" }}
            >
              What we burn
            </h3>

            <p className="text-[14px] font-normal leading-[22.4px] text-[#1E1B2E]">
              Emissions from sources we own or control directly
              <br className="hidden xl:inline" /> — for example fuel used in
              company vehicles.
            </p>
          </article>

          {/* Scope 2 */}
          <article className="flex flex-col gap-[7px] border-b border-[#E3E8F4] p-[30px] lg:border-r lg:border-b-0 lg:pb-[104.39px]">
            <div className="flex h-[150px] w-full items-center justify-center">
              <Image
                src="/Images/sustainability-esg/icons/scope-2-illustration.svg"
                alt="Illustration of electricity powering an office"
                width={339}
                height={150}
                className="h-[150px] w-full object-contain"
              />
            </div>

            <p
              className="text-[10.5px] font-extrabold uppercase tracking-[0.14em] text-[#3D7BFF]"
              style={{ fontFamily: "var(--font-poppins), sans-serif" }}
            >
              SCOPE 2
            </p>

            <h3
              className="py-[1px] text-[22px] font-extrabold leading-[1.25] tracking-[-0.01em] text-[#0A1446]"
              style={{ fontFamily: "var(--font-poppins), sans-serif" }}
            >
              What we buy to power things
            </h3>

            <p className="text-[14px] font-normal leading-[22.4px] text-[#1E1B2E]">
              Emissions from producing the electricity and heat
              <br className="hidden xl:inline" /> we buy for offices and
              equipment.
            </p>
          </article>

          {/* Scope 3 */}
          <article
            className="flex flex-col gap-[6.9px] p-[30px]"
            style={{
              background:
                "linear-gradient(180deg, rgba(243, 238, 255, 1) 0%, rgba(255, 255, 255, 1) 100%)",
            }}
          >
            <div className="flex h-[150px] w-full items-center justify-center">
              <Image
                src="/Images/sustainability-esg/icons/scope-3-illustration.svg"
                alt="Illustration of suppliers, devices, and partner networks"
                width={339}
                height={150}
                className="h-[150px] w-full object-contain"
              />
            </div>

            <p
              className="text-[10.5px] font-extrabold uppercase tracking-[0.14em] text-[#7B3FE4]"
              style={{ fontFamily: "var(--font-poppins), sans-serif" }}
            >
              SCOPE 3
            </p>

            <h3
              className="py-[1px] text-[22px] font-extrabold leading-[1.25] tracking-[-0.01em] text-[#0A1446]"
              style={{ fontFamily: "var(--font-poppins), sans-serif" }}
            >
              Everything else in our chain
            </h3>

            <p className="text-[14px] font-normal leading-[22.4px] text-[#1E1B2E]">
              Suppliers, devices, partner networks and how
              <br className="hidden xl:inline" /> customers use our services.
              Usually the biggest —
              <br className="hidden xl:inline" /> and hardest to measure.
            </p>

            <p className="pt-[5.11px] text-[12.5px] font-bold leading-[1.6] text-[#7B3FE4]">
              Much of our network is run by partners, so we can’t
              <br className="hidden xl:inline" /> claim their reductions as
              ours.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
