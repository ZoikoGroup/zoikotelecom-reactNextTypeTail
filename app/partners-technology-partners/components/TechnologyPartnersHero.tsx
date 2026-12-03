import Image from "next/image";
import Link from "next/link";

const hexNodes = [
  {
    label: "Network & wholesale",
    x: 293.8,
    y: 22,
    fill: "rgba(61, 123, 255, 0.8)",
    icon: "/Images/partners-technology-partners/icons/hex-network-wholesale.svg",
    labelX: 305,
    labelY: 76,
  },
  {
    label: "Devices & CPE",
    x: 458.8,
    y: 117,
    fill: "rgba(123, 63, 228, 0.8)",
    icon: "/Images/partners-technology-partners/icons/hex-devices-cpe.svg",
    labelX: 470,
    labelY: 171,
  },
  {
    label: "IoT / M2M",
    x: 458.8,
    y: 307,
    fill: "rgba(163, 35, 125, 0.8)",
    icon: "/Images/partners-technology-partners/icons/hex-iot-m2m.svg",
    labelX: 470,
    labelY: 361,
  },
  {
    label: "Cloud & UCaaS",
    x: 293.8,
    y: 402,
    fill: "rgba(27, 42, 107, 0.8)",
    icon: "/Images/partners-technology-partners/icons/hex-cloud-ucaas.svg",
    labelX: 305,
    labelY: 456,
  },
  {
    label: "Systems &\nintegrations",
    x: 128.8,
    y: 307,
    fill: "rgba(61, 123, 255, 0.8)",
    icon: "/Images/partners-technology-partners/icons/hex-systems-integrations.svg",
    labelX: 140,
    labelY: 361,
  },
  {
    label: "Security &\nmonitoring",
    x: 128.8,
    y: 117,
    fill: "rgba(123, 63, 228, 0.8)",
    icon: "/Images/partners-technology-partners/icons/hex-security-monitoring.svg",
    labelX: 140,
    labelY: 171,
  },
] as const;

const connectorLines = [
  { x1: 370, y1: 300, x2: 370, y2: 110 },
  { x1: 370, y1: 300, x2: 535, y2: 205 },
  { x1: 370, y1: 300, x2: 535, y2: 395 },
  { x1: 370, y1: 300, x2: 370, y2: 490 },
  { x1: 370, y1: 300, x2: 205, y2: 395 },
  { x1: 370, y1: 300, x2: 205, y2: 205 },
] as const;

const heroChips = [
  {
    label: "No partner logos or claims",
    icon: "/Images/partners-technology-partners/icons/chip-no-logos.svg",
  },
  {
    label: "A person reviews every enquiry",
    icon: "/Images/partners-technology-partners/icons/chip-human-review.svg",
  },
] as const;

function HexagonShape({
  width,
  height,
  fill,
  stroke = "#FFFFFF",
  strokeWidth = 3,
  strokeDasharray,
  gradientId,
}: {
  width: number;
  height: number;
  fill: string;
  stroke?: string;
  strokeWidth?: number;
  strokeDasharray?: string;
  gradientId?: string;
}) {
  const hw = width / 2;
  const qh = height * 0.25;
  const tqh = height * 0.75;
  const points = `${hw},0 ${width},${qh} ${width},${tqh} ${hw},${height} 0,${tqh} 0,${qh}`;

  return (
    <svg
      width={width}
      height={height}
      viewBox={`-3 -3 ${width + 6} ${height + 6}`}
      fill="none"
      aria-hidden="true"
      className="block overflow-visible"
    >
      {gradientId && (
        <defs>
          <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#E0127C" />
            <stop offset="100%" stopColor="#7B3FE4" />
          </linearGradient>
        </defs>
      )}
      <polygon
        points={points}
        fill={gradientId ? `url(#${gradientId})` : fill}
        stroke={stroke}
        strokeWidth={strokeWidth}
        strokeDasharray={strokeDasharray}
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function TechnologyPartnersHero() {
  return (
    <>
      <section className="relative w-full overflow-hidden bg-[#0A1446]">
        {/* Base gradient + Circuit board background */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(152deg, #1B2A6B 0%, #5B2FB8 57%, #A3237D 100%)",
          }}
        >
          <Image
            src="/Images/partners-technology-partners/hero-circuit-board.webp"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </div>

        {/* Contrast and tonal overlays */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(6, 16, 40, 0.97) 0%, rgba(6, 16, 40, 0.86) 38%, rgba(61, 123, 255, 0.3) 68%, rgba(123, 63, 228, 0.3) 100%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(0deg, rgba(6, 16, 40, 0.7) 0%, rgba(6, 16, 40, 0) 45%)",
          }}
        />

        {/* Hero Container */}
        <div className="relative mx-auto flex min-h-[620px] w-full max-w-[1440px] flex-col items-center justify-between gap-10 px-6 pb-16 pt-14 sm:px-10 lg:h-[700px] lg:flex-row lg:items-center lg:gap-0 lg:px-[112.5px] lg:pb-[90px] lg:pt-[60px]">
          {/* Left Content */}
          <div className="relative z-20 flex w-full max-w-[540px] flex-col gap-[16.9px]">
            <p className="flex items-center gap-3 pt-4 opacity-[0.92]">
              <span className="h-[2px] w-10 bg-[#8FE0FF]" aria-hidden="true" />
              <span
                className="text-[12.5px] font-bold uppercase tracking-[0.24em] text-[#8FE0FF]"
                style={{ fontFamily: "var(--font-poppins), sans-serif" }}
              >
                Partners
              </span>
            </p>

            <h1
              className="text-[44px] font-extrabold leading-[1.02] tracking-[-0.03em] text-white sm:text-[60px] lg:text-[72px] lg:leading-[73.44px]"
              style={{ fontFamily: "var(--font-poppins), sans-serif" }}
            >
              Technology
              <br />
              <span className="text-[#8FE0FF]">Partners</span>
            </h1>

            <p className="max-w-[520px] text-[16px] leading-[1.6] text-white/90 sm:text-[19px] sm:leading-[30.4px]">
              Explore building, integrating or collaborating with Zoiko Telecom.
              Technology partnerships are separate from selling as a reseller.
            </p>

            <div className="flex flex-wrap items-stretch gap-3 pt-[9px]">
              <a
                href="#tracks"
                className="inline-flex h-[48px] items-center justify-center gap-2 rounded-[12px] px-6 text-[16px] font-semibold text-white shadow-[0_10px_26px_rgba(224,18,124,0.4)] transition hover:brightness-110"
                style={{
                  fontFamily: "var(--font-poppins), sans-serif",
                  background:
                    "linear-gradient(90deg, #F0168A 0%, #E0127C 50%, #C8106E 100%)",
                }}
              >
                <span>Explore tracks</span>
                <Image
                  src="/Images/partners-technology-partners/icons/btn-arrow-right.svg"
                  alt=""
                  width={16}
                  height={16}
                  className="h-4 w-4 shrink-0"
                />
              </a>

              <a
                href="#brief"
                className="inline-flex h-[48px] items-center justify-center rounded-[12px] border-2 border-white/60 bg-white/[0.06] px-6 text-[16px] font-semibold text-white transition hover:bg-white/15"
                style={{ fontFamily: "var(--font-poppins), sans-serif" }}
              >
                Build your enquiry brief
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-[5px]">
              {heroChips.map((chip) => (
                <span
                  key={chip.label}
                  className="inline-flex items-center gap-[7px] rounded-full border border-white/25 bg-white/12 px-[13px] pb-2 pt-[7px] text-[12.5px] font-semibold text-white"
                  style={{ fontFamily: "var(--font-poppins), sans-serif" }}
                >
                  <Image
                    src={chip.icon}
                    alt=""
                    width={15}
                    height={15}
                    className="h-[15px] w-[15px] shrink-0"
                  />
                  <span>{chip.label}</span>
                </span>
              ))}
            </div>
          </div>

          {/* Right Honeycomb Diagram */}
          <div className="relative z-10 flex w-full items-center justify-center lg:absolute lg:left-[660px] lg:top-[40px] lg:block lg:h-[660px] lg:w-[740px]">
            <div className="relative h-[295px] w-[326px] sm:h-[476px] sm:w-[533px] lg:h-[660px] lg:w-[740px]">
              <div className="origin-top-left scale-[0.44] sm:scale-[0.72] lg:scale-100">
                <div className="relative h-[660px] w-[740px]">
                  {/* Dashed connector lines */}
                  <svg
                    width={740}
                    height={660}
                    viewBox="0 0 740 660"
                    fill="none"
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0"
                  >
                    {connectorLines.map((line, index) => (
                      <line
                        key={index}
                        x1={line.x1}
                        y1={line.y1}
                        x2={line.x2}
                        y2={line.y2}
                        stroke="rgba(143, 224, 255, 0.5)"
                        strokeWidth={2}
                        strokeDasharray="4 6"
                      />
                    ))}
                  </svg>

                  {/* Center Zoiko Hexagon */}
                  <div
                    className="absolute"
                    style={{ left: 285.1, top: 202, width: 169.8, height: 196 }}
                  >
                    <HexagonShape
                      width={169.8}
                      height={196}
                      fill="#E0127C"
                      gradientId="zoiko-center-hex-grad"
                    />
                  </div>
                  <div
                    className="pointer-events-none absolute flex flex-col items-center gap-[6px] pb-px text-center"
                    style={{ left: 305, top: 266, width: 130 }}
                  >
                    <span className="flex h-[38px] w-[38px] items-center justify-center rounded-[12px] bg-white/18">
                      <Image
                        src="/Images/partners-technology-partners/icons/hex-zoiko.svg"
                        alt=""
                        width={20}
                        height={20}
                        className="h-5 w-5"
                      />
                    </span>
                    <span
                      className="text-[12px] font-bold leading-tight text-white"
                      style={{ fontFamily: "var(--font-poppins), sans-serif" }}
                    >
                      Zoiko
                    </span>
                  </div>

                  {/* 6 Outer Hexagons */}
                  {hexNodes.map((node) => (
                    <div key={node.label}>
                      <div
                        className="absolute"
                        style={{
                          left: node.x,
                          top: node.y,
                          width: 152.4,
                          height: 176,
                        }}
                      >
                        <HexagonShape
                          width={152.4}
                          height={176}
                          fill={node.fill}
                        />
                      </div>
                      <div
                        className="pointer-events-none absolute flex flex-col items-center gap-[6px] pb-px text-center"
                        style={{
                          left: node.labelX,
                          top: node.labelY,
                          width: 130,
                        }}
                      >
                        <span className="flex h-[38px] w-[38px] items-center justify-center rounded-[12px] bg-white/18">
                          <Image
                            src={node.icon}
                            alt=""
                            width={20}
                            height={20}
                            className="h-5 w-5"
                          />
                        </span>
                        <span
                          className="whitespace-pre-line text-[12px] font-bold leading-[1.2] text-white"
                          style={{
                            fontFamily: "var(--font-poppins), sans-serif",
                          }}
                        >
                          {node.label}
                        </span>
                      </div>
                    </div>
                  ))}

                  {/* "+ more" dashed hexagon */}
                  <div
                    className="absolute flex items-center justify-center"
                    style={{ left: 560.2, top: 514, width: 79.6, height: 92 }}
                  >
                    <HexagonShape
                      width={79.6}
                      height={92}
                      fill="rgba(255, 255, 255, 0.12)"
                      stroke="rgba(255, 255, 255, 0.5)"
                      strokeWidth={2}
                      strokeDasharray="5 5"
                    />
                    <span
                      className="pointer-events-none absolute text-[12px] font-bold text-white"
                      style={{ fontFamily: "var(--font-poppins), sans-serif" }}
                    >
                      + more
                    </span>
                  </div>

                  {/* Floating Glass Tag 1 */}
                  <div
                    className="absolute rounded-[24px] border border-white/30 bg-white/12 px-[15px] py-[11px] shadow-[0_30px_60px_rgba(0,0,0,0.35)] backdrop-blur-[18px]"
                    style={{ left: -10, top: 20, minWidth: 184 }}
                  >
                    <div className="flex items-center gap-[6px]">
                      <span
                        className="h-2 w-2 shrink-0 rounded-[4px] bg-[#8FE0FF]"
                        aria-hidden="true"
                      />
                      <span
                        className="text-[12.5px] font-bold leading-[18px] text-white"
                        style={{
                          fontFamily: "var(--font-poppins), sans-serif",
                        }}
                      >
                        Explore collaboration
                      </span>
                    </div>
                    <p
                      className="mt-0.5 text-[10.5px] font-semibold leading-[15px] text-white/75"
                      style={{ fontFamily: "var(--font-poppins), sans-serif" }}
                    >
                      Not a list of certified partners
                    </p>
                  </div>

                  {/* Floating Glass Tag 2 */}
                  <div
                    className="absolute rounded-[24px] border border-white/30 bg-white/12 px-[15px] py-[11px] shadow-[0_30px_60px_rgba(0,0,0,0.35)] backdrop-blur-[18px]"
                    style={{ left: -10, top: 560, minWidth: 134 }}
                  >
                    <div className="flex items-center gap-[6px]">
                      <span
                        className="h-2 w-2 shrink-0 rounded-[4px] bg-[#FF8FC4]"
                        aria-hidden="true"
                      />
                      <span
                        className="text-[12.5px] font-bold leading-[18px] text-white"
                        style={{
                          fontFamily: "var(--font-poppins), sans-serif",
                        }}
                      >
                        Fit review first
                      </span>
                    </div>
                    <p
                      className="mt-0.5 text-[10.5px] font-semibold leading-[15px] text-white/75"
                      style={{ fontFamily: "var(--font-poppins), sans-serif" }}
                    >
                      Then due diligence
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Notice Banner (p.pzn) */}
      <div className="mx-auto mt-6 w-full max-w-[1248px] px-6">
        <div className="flex items-start gap-3 rounded-[18px] border border-[#C9D8FF] bg-[#EEF3FF] px-[18px] py-[14px] sm:items-center">
          <Image
            src="/Images/partners-technology-partners/icons/notice-info.svg"
            alt=""
            width={20}
            height={20}
            className="mt-0.5 h-5 w-5 shrink-0 sm:mt-0"
          />
          <p className="text-[14px] leading-[22.4px] text-[#1B2A6B]">
            This page describes areas where we may collaborate. It doesn’t list
            active partners or confirm any integration, API or sandbox. Want to
            sell Zoiko services instead? See the{" "}
            <Link
              href="/become-a-reseller"
              className="font-medium underline underline-offset-2 transition hover:text-[#E0127C]"
            >
              Partner Programme
            </Link>
            .
          </p>
        </div>
      </div>
    </>
  );
}
