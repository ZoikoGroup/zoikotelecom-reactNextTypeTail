import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowUp,
  ChevronRight,
  Timer,
  type LucideIcon,
} from "lucide-react";

interface MetricChipItem {
  id: "download" | "upload" | "latency";
  label: string;
  href: string;
  Icon: LucideIcon;
  iconBg: string;
  pos: string;
}

const chips: readonly MetricChipItem[] = [
  {
    id: "download",
    label: "Download",
    href: "#speed-words",
    Icon: ArrowDown,
    iconBg: "bg-[#2563EB]",
    pos: "left-[-4%] top-[19%] sm:left-[-6%] sm:top-[20%] lg:left-[-8%] lg:top-[20.5%]",
  },
  {
    id: "upload",
    label: "Upload",
    href: "#speed-words",
    Icon: ArrowUp,
    iconBg: "bg-[#8B5CF6]",
    pos: "right-[-3%] top-[27.5%] sm:right-[-5%] sm:top-[28%] lg:right-[-8%] lg:top-[28.5%]",
  },
  {
    id: "latency",
    label: "Latency",
    href: "#speed-words",
    Icon: Timer,
    iconBg: "bg-[#E5197E]",
    pos: "right-[2%] bottom-[13.5%] sm:right-[1%] sm:bottom-[14%] lg:right-[-2%] lg:bottom-[14%]",
  },
] as const;

const heroContent = {
  eyebrow: "BROADBAND & FIBRE",
  headingTop: "Ultrafast",
  headingBottom: "broadband",
  description:
    "Explore whether higher download speeds could suit your household.",
  primaryCta: {
    label: "Ask our team",
    href: "/contact?topic=ultrafast-broadband",
  },
  secondaryCta: {
    label: "Could it help you?",
    href: "#household-guide",
  },
  gaugeTitle: "Ultrafast",
  gaugeSubtitleLine1: "a speed category —",
  gaugeSubtitleLine2: "commonly 300 Mbit/s or more",
  backgroundImage: "/Images/bb/4.png",
  backgroundAlt:
    "Esports player with a headset at a gaming setup in a dark arena",
} as const;

export default function UltrafastBroadbandHero() {
  return (
    <section className="relative w-full overflow-hidden bg-[#0c071c] text-white">
      {/* Background gaming photography */}
      <Image
        src={heroContent.backgroundImage}
        alt={heroContent.backgroundAlt}
        fill
        priority
        sizes="100vw"
        className="object-cover object-[74%_25%]"
      />

      {/* Deep violet/magenta atmosphere & left legibility gradient */}
      <div
        className="absolute inset-0 bg-[radial-gradient(ellipse_60%_85%_at_86%_38%,rgba(165,24,108,0.46)_0%,rgba(34,12,64,0.34)_55%,rgba(12,7,28,0.88)_100%),linear-gradient(90deg,rgba(12,7,28,0.96)_0%,rgba(19,9,45,0.86)_45%,rgba(30,11,58,0.28)_100%)]"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-[1160px] grid-cols-1 items-center gap-12 px-4 py-12 sm:px-8 lg:min-h-[440px] lg:grid-cols-12 lg:gap-8 lg:px-12 lg:py-10">
        {/* Left editorial column */}
        <div className="flex flex-col items-start lg:col-span-6">
          <div className="flex items-center gap-2.5">
            <span className="h-px w-6 bg-white/45" aria-hidden="true" />
            <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-white/80">
              {heroContent.eyebrow}
            </span>
          </div>

          <h1 className="mt-3.5 text-4xl font-extrabold leading-[1.05] tracking-[-0.03em] text-white sm:text-5xl lg:text-[50px]">
            <span className="block">{heroContent.headingTop}</span>
            <span className="block text-[#CBB8FF]">
              {heroContent.headingBottom}
            </span>
          </h1>

          <p className="mt-3.5 max-w-[340px] text-[13.5px] leading-[1.55] text-white/80 sm:text-[14px]">
            {heroContent.description}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Link
              href={heroContent.primaryCta.href}
              className="inline-flex h-10 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-gradient-to-r from-[#E5197E] to-[#C8106B] px-4 text-[12px] font-semibold text-white shadow-[0_8px_22px_rgba(229,25,126,0.42)] transition hover:brightness-110"
            >
              <span>{heroContent.primaryCta.label}</span>
              <ChevronRight
                className="h-3.5 w-3.5 shrink-0 stroke-[2.5]"
                aria-hidden="true"
              />
            </Link>

            <Link
              href={heroContent.secondaryCta.href}
              className="inline-flex h-10 items-center justify-center whitespace-nowrap rounded-lg border border-white/30 bg-[#140a2e]/55 px-4 text-[12px] font-semibold text-white/95 backdrop-blur-sm transition hover:border-white/50 hover:bg-white/10"
            >
              {heroContent.secondaryCta.label}
            </Link>
          </div>
        </div>

        {/* Right circular speed gauge */}
        <div className="flex items-center justify-center lg:col-span-6 lg:justify-end">
          <div className="relative aspect-square w-full max-w-[320px] sm:max-w-[340px]">
            <svg
              className="h-full w-full overflow-visible"
              viewBox="0 0 320 320"
              fill="none"
              aria-hidden="true"
            >
              <defs>
                {/* Clockwise gradient around left/top/right arc from blue through violet to magenta */}
                <linearGradient
                  id="ultrafastGaugeGrad"
                  x1="46"
                  y1="252"
                  x2="294"
                  y2="146"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop offset="0%" stopColor="#3B82F6" />
                  <stop offset="30%" stopColor="#4F7DF9" />
                  <stop offset="56%" stopColor="#8B5CF6" />
                  <stop offset="82%" stopColor="#D946EF" />
                  <stop offset="100%" stopColor="#EC1A82" />
                </linearGradient>
              </defs>

              {/* Outer active ring (from lower-left around top to upper-right) */}
              <path
                d="M 82 276 A 144 144 0 1 1 294 146"
                stroke="url(#ultrafastGaugeGrad)"
                strokeWidth="12"
                strokeLinecap="round"
              />

              {/* Remaining light track segment on lower-right */}
              <path
                d="M 294 176 A 144 144 0 0 1 254 268"
                stroke="#F3EEFA"
                strokeWidth="12"
                strokeLinecap="round"
              />

              {/* Subtle inner scale ticks */}
              <g
                stroke="#FFFFFF"
                strokeOpacity="0.45"
                strokeWidth="1.2"
                strokeLinecap="round"
              >
                <line x1="160" y1="34" x2="160" y2="42" />
                <line x1="252" y1="68" x2="246" y2="74" />
                <line x1="286" y1="142" x2="278" y2="144" />
                <line x1="48" y1="112" x2="55" y2="116" />
                <line x1="42" y1="196" x2="50" y2="194" />
              </g>

              {/* Top vertical pointer needle & indicator dot */}
              <line
                x1="160"
                y1="16"
                x2="160"
                y2="92"
                stroke="#181238"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
              <circle cx="160" cy="16" r="5" fill="#EC1A82" />
            </svg>

            {/* Center frosted glass readout */}
            <div className="pointer-events-none absolute left-1/2 top-1/2 flex h-[64%] w-[64%] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-white/25 bg-[#76668F]/45 px-4 text-center shadow-[0_18px_42px_rgba(10,5,28,0.45)] backdrop-blur-xl">
              <span className="text-[22px] font-extrabold leading-tight tracking-[-0.02em] text-white sm:text-[24px]">
                {heroContent.gaugeTitle}
              </span>
              <span className="mt-1.5 text-[9.5px] font-medium leading-[1.35] text-white/85">
                {heroContent.gaugeSubtitleLine1}
                <br />
                {heroContent.gaugeSubtitleLine2}
              </span>
            </div>

            {/* Floating metric pills */}
            {chips.map(({ id, label, href, Icon, iconBg, pos }) => (
              <Link
                key={id}
                href={href}
                className={`absolute z-10 inline-flex items-center gap-2 rounded-full bg-white py-1.5 pl-1.5 pr-3.5 shadow-[0_8px_22px_rgba(10,5,28,0.38)] transition hover:scale-[1.03] ${pos}`}
              >
                <span
                  className={`${iconBg} flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-white`}
                >
                  <Icon
                    className="h-2.5 w-2.5 stroke-[2.6]"
                    aria-hidden="true"
                  />
                </span>
                <span className="text-[10px] font-bold leading-none text-[#160b2e]">
                  {label}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
