import Image from "next/image";
import SectionHeader from "./SectionHeader";

const metricCards = [
  {
    eyebrow: "SCOPE 1",
    title: "Direct emissions",
    status: "Not published",
    note: "Not measured publicly yet",
    accent: "#1FB58F",
    icon: "/Images/sustainability-esg/icons/metric-scope-1.svg",
  },
  {
    eyebrow: "SCOPE 2",
    title: "Purchased energy",
    status: "Not published",
    note: "Not measured publicly yet",
    accent: "#3D7BFF",
    icon: "/Images/sustainability-esg/icons/metric-scope-2.svg",
  },
  {
    eyebrow: "SCOPE 3",
    title: "Supply chain & network",
    status: "Not published",
    note: "Largely partner-operated — needs supplier data",
    accent: "#7B3FE4",
    icon: "/Images/sustainability-esg/icons/metric-scope-3.svg",
  },
  {
    eyebrow: "ENERGY",
    title: "Total energy use",
    status: "Not published",
    note: "No approved figure",
    accent: "#FFB84D",
    icon: "/Images/sustainability-esg/icons/metric-energy.svg",
  },
  {
    eyebrow: "RENEWABLES",
    title: "Share of renewable energy",
    status: "Not published",
    note: "Objective only — not a result",
    accent: "#E0127C",
    icon: "/Images/sustainability-esg/icons/metric-renewables.svg",
  },
  {
    eyebrow: "DEVICES",
    title: "Devices reused or recycled",
    status: "Not published",
    note: "No approved figure",
    accent: "#0E8A5F",
    icon: "/Images/sustainability-esg/icons/metric-devices.svg",
  },
] as const;

export default function EsgMetricsSection() {
  return (
    <section
      aria-labelledby="esg-section-03"
      className="w-full bg-white px-6 py-[50px] sm:px-10 lg:px-[120px]"
    >
      <div className="mx-auto flex w-full max-w-[1200px] flex-col items-center gap-[20px]">
        <SectionHeader
          number="03"
          eyebrow="Metrics"
          headingId="esg-section-03"
          title={
            <>
              Our numbers — <span className="text-[#A3237D]">honestly</span>
            </>
          }
          subtitle={
            <>
              These are the measures we expect to report. None has been
              published yet, so we show that
              <br className="hidden lg:inline" /> rather than a zero.
            </>
          }
        />

        <div className="grid w-full grid-cols-1 gap-[18px] pt-[14px] md:grid-cols-2 lg:grid-cols-3">
          {metricCards.map((card) => (
            <article
              key={card.eyebrow}
              className="relative h-[281px] overflow-hidden rounded-[26px] bg-[#0B1F2A]"
            >
              {/* Decorative top-right glow circle */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-[288px] -top-[40px] h-[140px] w-[140px] rounded-[70px] opacity-[0.18]"
                style={{ backgroundColor: card.accent }}
              />

              {/* Icon badge */}
              <div
                className="absolute left-[24px] top-[24px] flex h-[46px] w-[46px] items-center justify-center rounded-[14px]"
                style={{ backgroundColor: card.accent }}
              >
                <Image
                  src={card.icon}
                  alt=""
                  width={22}
                  height={22}
                  className="h-[22px] w-[22px]"
                />
              </div>

              {/* Eyebrow */}
              <div className="absolute left-[24px] top-[74px] w-[calc(100%-48px)] pt-[12px] pb-[1px]">
                <p
                  className="text-[10.5px] font-extrabold uppercase tracking-[0.14em] text-white/65"
                  style={{ fontFamily: "var(--font-poppins), sans-serif" }}
                >
                  {card.eyebrow}
                </p>
              </div>

              {/* Title */}
              <div className="absolute left-[24px] top-[106px] w-[calc(100%-48px)] pt-[1px] pb-[13px]">
                <h3
                  className="text-[19px] font-extrabold leading-[1.3] text-white"
                  style={{ fontFamily: "var(--font-poppins), sans-serif" }}
                >
                  {card.title}
                </h3>
              </div>

              {/* Dashed status pill */}
              <div className="absolute left-[24px] top-[151px] inline-flex items-center rounded-[12px] border border-dashed border-[rgba(255,213,138,0.5)] bg-[rgba(255,213,138,0.1)] px-[14px] py-[11px]">
                <span
                  className="text-[20px] font-extrabold leading-[1.2] text-[#FFD58A]"
                  style={{ fontFamily: "var(--font-poppins), sans-serif" }}
                >
                  {card.status}
                </span>
              </div>

              {/* Progress track bar */}
              <div
                aria-hidden="true"
                className="absolute left-[24px] right-[24px] top-[217px] h-[10px] rounded-full bg-white"
              />

              {/* Footer note */}
              <p className="absolute left-[24px] right-[24px] top-[237px] text-[12.5px] font-normal leading-[20px] text-white/70">
                {card.note}
              </p>
            </article>
          ))}
        </div>

        {/* Clarifying note */}
        <div className="flex items-center justify-center gap-[14px] pt-[2px]">
          <span className="flex h-[20px] w-[26px] shrink-0 items-center pr-[6px]">
            <Image
              src="/Images/sustainability-esg/icons/icon-metrics-note.svg"
              alt=""
              width={20}
              height={20}
              className="h-[20px] w-[20px]"
            />
          </span>
          <p className="text-[13.5px] leading-[1.6]">
            <strong className="font-bold text-[#0A1446]">
              “Not published” doesn’t mean zero.
            </strong>
            <span className="font-normal text-[#4A5372]">
              {" "}
              It means there’s no checked figure to show yet.
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
