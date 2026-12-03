import Link from "next/link";
import {
  Headphones,
  Users,
  FileText,
  Phone,
  MessageSquare,
  AlertTriangle,
  ChevronRight,
  Check,
  Info,
} from "lucide-react";

const FONT_POPPINS = "font-[family-name:var(--font-hp-poppins)]";
const FONT_INTER = "font-[family-name:var(--font-hp-inter)]";

const FOCUS_RING =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

const pills = [
  { label: "Never share passwords", icon: Check },
  { label: "Hours confirmed before launch", icon: Info },
] as const;

const channels = [
  {
    title: "Support case",
    sub: "Tracked reference",
    icon: FileText,
    iconBg: "bg-[#e8197d]",
    line: "#e8197d",
  },
  {
    title: "Phone",
    sub: "Hours to be confirmed",
    icon: Phone,
    iconBg: "bg-[#7c3aed]",
    line: "#a855f7",
  },
  {
    title: "Email",
    sub: "Non-urgent questions",
    icon: MessageSquare,
    iconBg: "bg-[#3b6cf0]",
    line: "#6366f1",
  },
  {
    title: "Urgent route",
    sub: "Impact first",
    icon: AlertTriangle,
    iconBg: "bg-[#e8197d]",
    line: "#f472b6",
  },
] as const;

export default function ChannelSupportHero() {
  return (
    <section
      aria-labelledby="cs-hero-heading"
      className={`${FONT_INTER} relative w-full overflow-hidden bg-[#161542] bg-cover bg-center text-white`}
      style={{ backgroundImage: "url('/Images/channel/1.jpg')" }}
    >
      {/* Brand gradient & legibility overlays */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0e1033]/95 via-[#2a1c63]/65 to-[#5b2378]/45"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#120e36]/60 via-transparent to-[#120e36]/30"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-[1300px] flex-col gap-12 px-5 py-14 sm:px-8 lg:min-h-[520px] lg:flex-row lg:items-center lg:justify-between lg:gap-6 lg:px-10 lg:py-0">
        {/* Left content */}
        <div className="w-full lg:max-w-[460px]">
          <div className="mb-4 flex items-center gap-3">
            <span aria-hidden="true" className="h-[1.5px] w-8 bg-sky-300/85" />
            <span
              className={`${FONT_POPPINS} text-[10.5px] font-bold uppercase tracking-[0.26em] text-sky-200/95`}
            >
              Partners
            </span>
          </div>

          <h1
            id="cs-hero-heading"
            className={`${FONT_POPPINS} text-[44px] font-extrabold leading-[1.06] tracking-[-0.03em] text-white sm:text-[54px] lg:text-[58px]`}
          >
            Channel
            <br />
            <span className="bg-gradient-to-r from-[#7dd3fc] via-[#c084fc] to-[#f472b6] bg-clip-text pr-[0.06em] text-transparent">
              Support
            </span>
          </h1>

          <p className="mt-5 max-w-[420px] text-[15px] font-normal leading-[1.6] text-slate-100/90">
            Help for approved Zoiko partners &mdash; find the right topic, the
            right channel and what to include, without sharing anything
            sensitive.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link
              href="#topics"
              className={`${FONT_POPPINS} inline-flex h-[42px] items-center gap-2 rounded-[10px] bg-gradient-to-r from-[#f0168a] via-[#e0127c] to-[#cc1070] px-5 text-[13.5px] font-semibold text-white shadow-[0_10px_24px_rgba(232,25,125,0.4)] transition hover:brightness-110 ${FOCUS_RING}`}
            >
              <span>Find your topic</span>
              <ChevronRight className="h-4 w-4 shrink-0" />
            </Link>
            <Link
              href="#partner-sign-in"
              className={`${FONT_POPPINS} inline-flex h-[42px] items-center rounded-[10px] border border-white/35 bg-white/[0.06] px-5 text-[13.5px] font-semibold text-white backdrop-blur-sm transition hover:border-white/60 hover:bg-white/15 ${FOCUS_RING}`}
            >
              Partner sign-in
            </Link>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-2.5">
            {pills.map((pill) => {
              const Icon = pill.icon;
              return (
                <span
                  key={pill.label}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#1b1744]/75 px-3.5 py-1.5 text-[11px] font-medium text-white/85 backdrop-blur-md"
                >
                  <Icon className="h-3.5 w-3.5 shrink-0 text-pink-300" />
                  <span>{pill.label}</span>
                </span>
              );
            })}
          </div>
        </div>

        {/* Right visual workflow */}
        <div className="flex w-full flex-col items-center gap-4 lg:w-auto lg:flex-row lg:items-center lg:justify-end lg:gap-0">
          {/* Approved partner card */}
          <Link
            href="#topics"
            className={`relative z-10 flex w-[176px] flex-col items-center rounded-[18px] border border-white/25 bg-white/[0.13] px-4 py-5 text-center backdrop-blur-md transition hover:bg-white/[0.18] lg:mr-[-12px] ${FOCUS_RING}`}
          >
            <span className="flex h-[34px] w-[34px] items-center justify-center rounded-[10px] bg-[#e8197d] shadow-[0_6px_16px_rgba(232,25,125,0.4)]">
              <Users className="h-[17px] w-[17px] text-white" />
            </span>
            <span
              className={`${FONT_POPPINS} mt-3 text-[13px] font-bold leading-snug text-white`}
            >
              Approved partner
            </span>
            <span className="mt-1 text-[10.5px] leading-snug text-white/75">
              Starts with a topic
            </span>
          </Link>

          {/* Partner support hub */}
          <Link
            href="#support-hub"
            className={`relative z-20 flex h-[168px] w-[196px] flex-col items-center justify-center rounded-[22px] bg-gradient-to-br from-[#4e6bf2] via-[#5e56eb] to-[#7244e3] px-4 py-6 text-center shadow-[0_20px_50px_rgba(68,58,219,0.5)] ring-1 ring-white/30 transition hover:brightness-105 ${FOCUS_RING}`}
          >
            <Headphones className="h-8 w-8 text-white" />
            <span
              className={`${FONT_POPPINS} mt-3 text-[14px] font-bold leading-snug text-white`}
            >
              Partner support
            </span>
            <span className="mt-1 text-[11px] leading-snug text-white/85">
              A person sets priority
            </span>
          </Link>

          {/* Curved branch connectors */}
          <svg
            className="hidden h-[324px] w-[72px] shrink-0 lg:block"
            viewBox="0 0 72 324"
            fill="none"
            aria-hidden="true"
          >
            {channels.map((channel, index) => {
              const targetY = [36, 118, 206, 288][index];
              return (
                <path
                  key={channel.title}
                  d={`M0 162 C 36 162, 36 ${targetY}, 72 ${targetY}`}
                  stroke={channel.line}
                  strokeWidth="2"
                />
              );
            })}
          </svg>

          {/* Channel cards */}
          <ul className="flex w-full max-w-[260px] flex-col gap-3 lg:w-[216px] lg:gap-4">
            {channels.map((channel) => {
              const Icon = channel.icon;
              return (
                <li key={channel.title}>
                  <Link
                    href={`#channel-${channel.title.toLowerCase().replace(/\s+/g, "-")}`}
                    className={`flex items-center gap-3 rounded-[14px] border border-white/25 bg-white/[0.13] px-3.5 py-2.5 backdrop-blur-md transition hover:border-white/40 hover:bg-white/[0.2] ${FOCUS_RING}`}
                  >
                    <span
                      className={`flex h-[32px] w-[32px] shrink-0 items-center justify-center rounded-[9px] ${channel.iconBg}`}
                    >
                      <Icon className="h-4 w-4 text-white" />
                    </span>
                    <span className="flex min-w-0 flex-col">
                      <span
                        className={`${FONT_POPPINS} truncate text-[12.5px] font-bold leading-tight text-white`}
                      >
                        {channel.title}
                      </span>
                      <span className="mt-0.5 truncate text-[10px] leading-tight text-white/75">
                        {channel.sub}
                      </span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
