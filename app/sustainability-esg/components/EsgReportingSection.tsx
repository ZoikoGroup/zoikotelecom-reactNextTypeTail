import Image from "next/image";
import SectionHeader from "./SectionHeader";

const reportingSteps = [
  {
    title: "Set the boundary",
    description: "Decide exactly what we measure —\nincluding partner networks.",
    status: "Date being confirmed",
    icon: "/Images/sustainability-esg/icons/step-boundary.svg",
  },
  {
    title: "Measure",
    description: "Collect energy, travel and supplier data.",
    status: "Date being confirmed",
    icon: "/Images/sustainability-esg/icons/step-measure.svg",
  },
  {
    title: "Check",
    description: "Review the method and the numbers before\npublishing.",
    status: "Date being confirmed",
    icon: "/Images/sustainability-esg/icons/step-check.svg",
  },
  {
    title: "Publish",
    description: "Share results with the period, method and\nlimits.",
    status: "Date being confirmed",
    icon: "/Images/sustainability-esg/icons/step-publish.svg",
  },
] as const;

export default function EsgReportingSection() {
  return (
    <section
      aria-labelledby="esg-section-07"
      className="relative w-full overflow-hidden bg-[#12081F] px-6 py-[50px] text-white sm:px-10 lg:px-[120px]"
    >
      {/* Radial gradient glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 90% 0%, rgba(224, 18, 124, 0.35) 0%, rgba(224, 18, 124, 0) 45%), radial-gradient(circle at 0% 100%, rgba(123, 63, 228, 0.35) 0%, rgba(123, 63, 228, 0) 45%)",
        }}
      />

      <div className="relative mx-auto flex w-full max-w-[1200px] flex-col items-center gap-[34px]">
        <SectionHeader
          number="07"
          eyebrow="Reporting"
          dark
          headingId="esg-section-07"
          title={
            <>
              How we’ll get to{" "}
              <span className="text-[#FF8FC4]">real numbers</span>
            </>
          }
          subtitle="The steps before any result is published. Dates are still being confirmed."
        />

        <div className="relative grid w-full grid-cols-1 items-start gap-[20px] sm:grid-cols-2 lg:grid-cols-4">
          {/* Mint dashed connector line on desktop */}
          <div
            aria-hidden="true"
            className="pointer-events-none hidden lg:block lg:absolute lg:left-[98px] lg:right-[98px] lg:top-[44px] lg:h-[4px]"
            style={{
              backgroundImage:
                "repeating-linear-gradient(90deg, #8FF0CF 0px, #8FF0CF 10px, transparent 10px, transparent 20px)",
            }}
          />

          {reportingSteps.map((step) => (
            <div
              key={step.title}
              className="relative z-10 flex flex-col items-center gap-[5px] text-center"
            >
              <div className="flex h-[92px] w-[92px] items-center justify-center rounded-[46px] border-4 border-[#C6006F] bg-white shadow-[0px_14px_30px_0px_rgba(10,20,70,0.12)]">
                <Image
                  src={step.icon}
                  alt=""
                  width={36}
                  height={36}
                  className="h-[36px] w-[36px]"
                />
              </div>

              <h3
                className="pt-[12px] pb-[1px] text-[18px] font-extrabold leading-[1.3] text-white"
                style={{ fontFamily: "var(--font-poppins), sans-serif" }}
              >
                {step.title}
              </h3>

              <p className="pb-[7.2px] text-[13.5px] font-normal leading-[21.6px] text-white/80">
                {step.description.split("\n").map((line, index) => (
                  <span key={line}>
                    {index > 0 && <br className="hidden xl:inline" />}
                    {index > 0 ? ` ${line}` : line}
                  </span>
                ))}
              </p>

              <span
                className="inline-flex items-center justify-center rounded-full border border-dashed border-[rgba(255,213,138,0.5)] bg-white/[0.12] px-[12px] pt-[5px] pb-[6px] text-[11px] font-extrabold text-[#FFD58A]"
                style={{ fontFamily: "var(--font-poppins), sans-serif" }}
              >
                {step.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
