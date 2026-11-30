import { ChevronRight, Globe, Layers, Phone, Server } from "lucide-react";

const flowNodes = [
  {
    id: 1,
    label: "Your phones",
    Icon: Phone,
    iconClass: "bg-[#3b6cf0]",
    className: "lg:left-[50.8%] lg:top-[18.5%]",
    size: "lg:h-[46px] lg:w-[46px]",
  },
  {
    id: 2,
    label: "PBX or hosted",
    Icon: Server,
    iconClass: "bg-[#14b8a6]",
    className: "lg:left-[69.8%] lg:top-[11%]",
    size: "lg:h-[46px] lg:w-[46px]",
  },
  {
    id: 3,
    label: "Phone network",
    Icon: Globe,
    iconClass: "bg-[#7c3aed]",
    className: "lg:left-[90.1%] lg:top-[20.5%]",
    size: "lg:h-[42px] lg:w-[42px]",
  },
] as const;

const options = [
  {
    id: 1,
    title: "SIP trunking",
    description: "Keep your compatible phone system and call over IP.",
    Icon: Server,
    iconClass: "bg-[#3b6cf0]",
    className: "lg:left-[54.6%] lg:w-[20.6%]",
  },
  {
    id: 2,
    title: "Hosted VoIP",
    description: "A provider runs the calling platform for you.",
    Icon: Layers,
    iconClass: "bg-[#7c3aed]",
    className: "lg:left-[76.8%] lg:w-[21.4%]",
  },
] as const;

export default function SipVoipHero() {
  return (
    <section className="relative w-full overflow-hidden bg-[#08102b] lg:h-[680px]">
      {/* Base blueish gradient (bottom layer) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 12% 88%, #0d3a4a 0%, transparent 45%), radial-gradient(ellipse at 22% 5%, #162678 0%, transparent 48%), linear-gradient(155deg, #070e26 0%, #0b163b 55%, #091332 100%)",
        }}
      />

      {/* Contour/cloud texture layered above the blueish background */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/Images/cloud/1.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-left opacity-30 mix-blend-screen"
      />

      {/* Right image flush to the right edge with zero gap */}
      <div
        className="pointer-events-none absolute inset-y-0 right-0 hidden w-[56%] lg:block"
        style={{
          WebkitMaskImage:
            "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.45) 14%, rgba(0,0,0,0.9) 32%, #000 48%)",
          maskImage:
            "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.45) 14%, rgba(0,0,0,0.9) 32%, #000 48%)",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/Images/sip/1.png"
          alt="Agent wearing a headset on a call"
          className="h-full w-full object-cover object-top"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-[#081232]/15" />
      </div>

      {/* Mobile background image */}
      <div className="pointer-events-none absolute inset-0 lg:hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/Images/sip/1.png"
          alt=""
          aria-hidden="true"
          className="h-full w-full object-cover opacity-20"
        />
      </div>

      <div className="relative mx-auto h-full w-full max-w-[1440px]">
        {/* Dotted flow curve */}
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute left-[42%] top-[16.5%] hidden h-[110px] w-[58%] lg:block"
          viewBox="0 0 800 110"
          preserveAspectRatio="none"
          fill="none"
        >
          <path
            d="M0 90 C 90 82, 145 52, 235 36 C 335 18, 425 46, 525 28 C 625 12, 705 18, 792 15"
            stroke="#2dd4bf"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeDasharray="4 6"
            vectorEffect="non-scaling-stroke"
          />
        </svg>

        {/* Left content */}
        <div className="relative z-10 flex w-full flex-col justify-center px-6 py-14 sm:px-10 lg:absolute lg:left-0 lg:top-0 lg:h-full lg:w-[46%] lg:px-0 lg:py-0 lg:pl-[7.2%] lg:pt-[1%]">
          <div className="flex items-center gap-3">
            <span className="h-[1.5px] w-[28px] bg-[#2dd4bf]" />
            <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#2dd4bf]">
              Landlines &amp; Voice
            </span>
          </div>

          <h1 className="mt-4 text-[44px] font-extrabold leading-[1.08] tracking-tight text-white sm:text-[54px] lg:text-[58px]">
            SIP{" "}
            <span className="font-extrabold italic text-[#4ade80]">
              &amp; VoIP
            </span>
          </h1>

          <p className="mt-4 max-w-[390px] text-[15px] leading-[1.6] text-white/80 sm:text-[16px]">
            Explore ways to connect business calling over IP networks.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3.5">
            <a
              href="#"
              className="inline-flex h-[42px] items-center gap-3 rounded-md bg-gradient-to-r from-[#ec1380] to-[#c91478] px-5 text-[13px] font-semibold text-white shadow-[0_10px_24px_rgba(236,19,128,0.35)] transition hover:brightness-110"
            >
              Discuss requirements
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#"
              className="inline-flex h-[42px] items-center rounded-md border border-white/35 bg-white/[0.03] px-5 text-[13px] font-semibold text-white transition hover:bg-white/10"
            >
              Compare options
            </a>
          </div>
        </div>

        {/* Flow nodes */}
        <ul className="relative z-20 flex flex-wrap gap-6 px-6 pb-6 sm:px-10 lg:static lg:block lg:p-0">
          {flowNodes.map(({ id, label, Icon, iconClass, className, size }) => (
            <li
              key={id}
              className={`flex flex-col items-center gap-2 lg:absolute ${className}`}
            >
              <a
                href="#"
                className={`flex h-[46px] w-[46px] items-center justify-center rounded-full border-[3px] border-white/55 text-white shadow-[0_8px_20px_rgba(0,0,0,0.4)] ring-4 ring-white/10 transition hover:scale-105 ${size} ${iconClass}`}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                <span className="sr-only">{label}</span>
              </a>
              <span className="whitespace-nowrap text-[11px] font-bold text-white drop-shadow">
                {label}
              </span>
            </li>
          ))}
        </ul>

        {/* Option cards */}
        <div className="relative z-20 flex w-full flex-col gap-4 px-6 pb-12 sm:px-10 lg:static lg:block lg:p-0">
          {options.map(
            ({ id, title, description, Icon, iconClass, className }) => (
              <a
                key={id}
                href="#"
                className={`flex w-full max-w-[340px] flex-col justify-between rounded-xl border border-white/25 bg-white/[0.14] px-5 py-4 shadow-[0_16px_34px_rgba(0,0,0,0.35)] backdrop-blur-md transition hover:bg-white/[0.2] lg:absolute lg:bottom-[6%] lg:h-auto lg:min-h-[142px] lg:max-w-none ${className}`}
              >
                <span
                  className={`flex h-[28px] w-[28px] items-center justify-center rounded-md text-white shadow-sm ${iconClass}`}
                >
                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <div className="mt-3">
                  <div className="text-[14px] font-bold leading-snug text-white">
                    {title}
                  </div>
                  <p className="mt-1 text-[12px] leading-[1.45] text-white/80">
                    {description}
                  </p>
                </div>
              </a>
            ),
          )}
        </div>
      </div>
    </section>
  );
}
