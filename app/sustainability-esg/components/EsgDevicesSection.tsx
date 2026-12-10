import Image from "next/image";
import Link from "next/link";
import SectionHeader from "./SectionHeader";

const lifecycleSteps = [
  {
    number: "1",
    color: "#3D7BFF",
    title: "Choose well",
    description: "Keep a phone you already love with a SIM-only plan.",
    linkLabel: "SIM-only plans →",
    href: "/sim-only-plans",
    external: false,
  },
  {
    number: "2",
    color: "#7B3FE4",
    title: "Use it longer",
    description: "Cases, screen protectors and updates help a phone\nlast.",
    linkLabel: "Accessories →",
    href: "/accessories",
    external: false,
  },
  {
    number: "3",
    color: "#E0127C",
    title: "Trade in or upgrade",
    description: "See how trade-in works on our devices pages.",
    linkLabel: "Trade-in →",
    href: "/trade-in-upgrade",
    external: false,
  },
  {
    number: "4",
    color: "#1FB58F",
    title: "Recycle safely",
    description: "Find a local electricals recycling point near\nyou.",
    linkLabel: "Find a recycling point →",
    href: "https://www.recycleyourelectricals.org.uk/",
    external: true,
  },
] as const;

export default function EsgDevicesSection() {
  return (
    <section
      aria-labelledby="esg-section-06"
      className="w-full px-6 py-[50px] sm:px-10 lg:px-[120px]"
      style={{
        background:
          "linear-gradient(180deg, rgba(245, 243, 255, 1) 0%, rgba(255, 255, 255, 1) 100%)",
      }}
    >
      <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-[28px]">
        <SectionHeader
          number="06"
          eyebrow="Devices"
          align="left"
          headingId="esg-section-06"
          title={
            <>
              Keep phones in use{" "}
              <span className="text-[#A3237D]">for longer</span>
            </>
          }
          subtitle="Practical things you can do today — with links to what’s actually available."
        />

        <div className="grid w-full grid-cols-1 items-center gap-[30px] lg:grid-cols-[minmax(0,585px)_minmax(0,1fr)]">
          {/* Left Device Lifecycle Visual */}
          <div
            className="relative h-[400px] w-full overflow-hidden rounded-[34px] sm:h-[520px]"
            style={{
              background:
                "linear-gradient(138deg, rgba(31, 181, 143, 1) 0%, rgba(10, 20, 70, 1) 100%)",
            }}
          >
            <Image
              src="/Images/sustainability-esg/devices-old-phones-1bea3b.png"
              alt="Recycling bins prepared for sorting materials"
              fill
              sizes="(max-width: 1024px) 100vw, 585px"
              className="object-cover opacity-[0.35]"
            />
            <Image
              src="/Images/sustainability-esg/icons/devices-lifecycle-diagram.svg"
              alt="Device lifecycle diagram showing stages 1 through 4"
              width={585}
              height={520}
              className="relative z-10 h-full w-full object-contain"
            />
          </div>

          {/* Right Steps + Disclaimer */}
          <div className="flex flex-col gap-[13.4px]">
            {lifecycleSteps.map((step) => (
              <div
                key={step.number}
                className="flex flex-wrap items-center gap-[16px] rounded-[20px] border border-[#E3E8F4] bg-white px-[20px] py-[16px] sm:flex-nowrap"
              >
                <span
                  className="flex h-[56px] w-[56px] shrink-0 items-center justify-center rounded-[18px] text-[18px] font-extrabold text-white"
                  style={{
                    fontFamily: "var(--font-poppins), sans-serif",
                    backgroundColor: step.color,
                  }}
                >
                  {step.number}
                </span>

                <div className="min-w-0 flex-1">
                  <h3
                    className="py-[1px] text-[16.5px] font-extrabold leading-[1.3] text-[#0A1446]"
                    style={{ fontFamily: "var(--font-poppins), sans-serif" }}
                  >
                    {step.title}
                  </h3>
                  <p className="text-[13.5px] font-normal leading-[21.6px] text-[#4A5372]">
                    {step.description.split("\n").map((line, index) => (
                      <span key={line}>
                        {index > 0 && <br className="hidden xl:inline" />}
                        {index > 0 ? ` ${line}` : line}
                      </span>
                    ))}
                  </p>
                </div>

                {step.external ? (
                  <a
                    href={step.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shrink-0 text-[13.5px] font-extrabold leading-[1.6] text-[#3D7BFF] underline underline-offset-2 transition hover:text-[#0A1446]"
                  >
                    {step.linkLabel}
                  </a>
                ) : (
                  <Link
                    href={step.href}
                    className="shrink-0 text-[13.5px] font-extrabold leading-[1.6] text-[#3D7BFF] underline underline-offset-2 transition hover:text-[#0A1446]"
                  >
                    {step.linkLabel}
                  </Link>
                )}
              </div>
            ))}

            <p className="text-[13px] font-normal leading-[20.8px] text-[#5B6480]">
              We don’t run our own take-back or recycling scheme today.
              Recycling points are run by others.
              <br className="hidden xl:inline" /> Remove your data and SIM
              before handing a device on.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
