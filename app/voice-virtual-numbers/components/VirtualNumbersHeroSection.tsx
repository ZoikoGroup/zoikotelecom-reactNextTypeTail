import Image from "next/image";
import { Briefcase, ChevronRight, Mic, Smartphone } from "lucide-react";

const pills = [
  { code: "01/02", label: "Geographic", badge: "bg-[#3B82F6]" },
  { code: "03", label: "Non-geographic", badge: "bg-[#8B3FE0]" },
  { code: "080", label: "Freephone", badge: "bg-[#E5197E]" },
] as const;

const routes = [
  {
    title: "Office phone",
    sub: "Priority route",
    Icon: Briefcase,
    iconBg: "bg-[#5B6CF0]",
    top: "top-[2%]",
  },
  {
    title: "Mobile",
    sub: "If no answer",
    Icon: Smartphone,
    iconBg: "bg-[#7C3AED]",
    top: "top-[40%]",
  },
  {
    title: "Voicemail",
    sub: "If unavailable",
    Icon: Mic,
    iconBg: "bg-[#E5197E]",
    top: "top-[79%]",
  },
] as const;

export default function VirtualNumbersHeroSection() {
  return (
    <section
      className="relative w-full overflow-hidden bg-[#FFF5F9] bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: "url('/Images/cloud/1.png')",
        fontFamily: "Poppins, ui-sans-serif, system-ui, sans-serif",
      }}
    >
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-12 px-6 py-12 sm:px-10 lg:grid-cols-2 lg:gap-8 lg:px-[85px] lg:py-[47px]">
        {/* Left content */}
        <div className="flex flex-col">
          <h1 className="text-[44px] font-semibold leading-[1.1] tracking-tight text-[#0B0B14] sm:text-[52px] lg:text-[56px]">
            Virtual
            <br />
            <span className="text-[#E5197E]">Numbers</span>
          </h1>

          <p className="mt-5 max-w-[400px] text-[14px] leading-[1.55] text-[#3F3F4E] sm:text-[15px]">
            Choose the right business number. A virtual number can route calls
            to supported destinations — here’s what to know first.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href="#"
              className="inline-flex h-[44px] items-center gap-3 rounded-[8px] bg-gradient-to-r from-[#E5197E] to-[#C8106B] px-5 text-[13px] font-medium text-white shadow-[0_8px_20px_rgba(229,25,126,0.3)] transition hover:opacity-95"
            >
              Discuss your number needs
              <ChevronRight className="h-4 w-4" strokeWidth={2.25} />
            </a>
            <a
              href="#"
              className="inline-flex h-[44px] items-center rounded-[8px] border border-[#1A1A2E] bg-white px-5 text-[13px] font-medium text-[#0B0B14] transition hover:bg-[#FAFAFA]"
            >
              Learn about porting
            </a>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-2.5">
            {pills.map((pill) => (
              <a
                key={pill.code}
                href="#"
                className="inline-flex items-center gap-2 rounded-full bg-white py-1.5 pl-1.5 pr-3 shadow-[0_2px_8px_rgba(17,17,40,0.08)]"
              >
                <span
                  className={`${pill.badge} rounded-full px-2 py-[3px] text-[9px] font-semibold leading-none text-white`}
                >
                  {pill.code}
                </span>
                <span className="text-[10px] font-medium text-[#1F1F2E]">
                  {pill.label}
                </span>
              </a>
            ))}
          </div>
        </div>

        {/* Right visual */}
        <div className="relative mx-auto w-full max-w-[420px] lg:max-w-[440px] lg:justify-self-end">
          <div className="relative aspect-[320/266] w-full">
            <div className="relative h-full w-full overflow-hidden rounded-[22px] shadow-[0_20px_50px_rgba(120,40,100,0.18)]">
              <Image
                src="/Images/virtual/1.png"
                alt="Woman on a business call"
                fill
                priority
                sizes="(min-width: 1024px) 440px, 100vw"
                className="object-cover"
              />
            </div>

            {/* Dotted connectors */}
            <svg
              className="pointer-events-none absolute inset-0 hidden h-full w-full overflow-visible sm:block"
              viewBox="0 0 320 266"
              fill="none"
              aria-hidden="true"
            >
              <g
                stroke="#E5197E"
                strokeWidth="1.5"
                strokeDasharray="2 3"
                strokeLinecap="round"
              >
                <path d="M150 123 L254 25" />
                <path d="M150 123 L254 123" />
                <path d="M150 123 L254 225" />
              </g>
              <circle cx="150" cy="123" r="2.5" fill="#E5197E" />
            </svg>

            {/* Route cards */}
            {routes.map(({ title, sub, Icon, iconBg, top }) => (
              <a
                key={title}
                href="#"
                className={`absolute ${top} right-[-4%] flex w-[36%] min-w-[132px] items-center gap-2 rounded-[10px] bg-white px-2.5 py-2 shadow-[0_8px_22px_rgba(17,17,40,0.12)] sm:right-[-15%]`}
              >
                <span
                  className={`${iconBg} flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-[6px] text-white`}
                >
                  <Icon className="h-3 w-3" strokeWidth={2.25} />
                </span>
                <span className="flex flex-col leading-tight">
                  <span className="text-[9px] font-semibold text-[#0B0B14]">
                    {title}
                  </span>
                  <span className="text-[7px] text-[#6B6B7B]">{sub}</span>
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
