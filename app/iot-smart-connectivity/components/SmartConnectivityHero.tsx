import Image from "next/image";
import { ChevronRight, Cpu, Layers, Search, Server, Wifi } from "lucide-react";

const layers = [
  {
    title: "Devices",
    sub: "Sensors · Machines",
    Icon: Cpu,
    iconBg: "bg-[#E5197E]",
  },
  {
    title: "Gateway",
    sub: "Optional edge",
    Icon: Server,
    iconBg: "bg-[#7C3AED]",
  },
  {
    title: "Transport",
    sub: "4G/5G · LPWAN · Wired",
    Icon: Wifi,
    iconBg: "bg-[#3B82F6]",
  },
  {
    title: "Data platform",
    sub: "Your applications",
    Icon: Layers,
    iconBg: "bg-[#A3267A]",
  },
] as const;

export default function SmartConnectivityHero() {
  return (
    <section
      className="relative w-full overflow-hidden bg-gradient-to-br from-[#FBF9FF] via-[#F5EFFF] to-[#FCEBF8]"
      style={{ fontFamily: "Poppins, ui-sans-serif, system-ui, sans-serif" }}
    >
      {/* Subtle geometric node/network background */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-45"
        viewBox="0 0 1440 560"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        <g stroke="#C7B8EA" strokeWidth="1">
          <line x1="40" y1="60" x2="180" y2="120" />
          <line x1="180" y1="120" x2="120" y2="230" />
          <line x1="180" y1="120" x2="290" y2="75" />
          <line x1="120" y1="230" x2="230" y2="310" />
          <line x1="230" y1="310" x2="135" y2="440" />
          <line x1="230" y1="310" x2="360" y2="395" />
          <line x1="135" y1="440" x2="255" y2="520" />
          <line x1="520" y1="485" x2="640" y2="430" />
          <line x1="640" y1="430" x2="735" y2="515" />
          <line x1="640" y1="430" x2="585" y2="335" />
        </g>
        <g fill="#B5A3E2">
          <circle cx="40" cy="60" r="2.5" />
          <circle cx="180" cy="120" r="3" />
          <circle cx="120" cy="230" r="2.5" />
          <circle cx="290" cy="75" r="2" />
          <circle cx="230" cy="310" r="3" />
          <circle cx="135" cy="440" r="2.5" />
          <circle cx="360" cy="395" r="2" />
          <circle cx="255" cy="520" r="2.5" />
          <circle cx="520" cy="485" r="2.5" />
          <circle cx="640" cy="430" r="3" />
          <circle cx="735" cy="515" r="2" />
          <circle cx="585" cy="335" r="2" />
        </g>
      </svg>

      <div className="relative mx-auto grid max-w-[1240px] grid-cols-1 items-center gap-12 px-6 py-14 sm:px-10 lg:min-h-[540px] lg:grid-cols-[1fr_430px] lg:gap-8 lg:px-[72px] lg:py-12">
        {/* Left content */}
        <div className="flex flex-col lg:pr-4">
          {/* Eyebrow */}
          <div className="flex items-center gap-2.5">
            <span
              className="h-[1.5px] w-8 bg-[#7C3AED]/60"
              aria-hidden="true"
            />
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#7C3AED]">
              IoT &amp; Connectivity
            </span>
          </div>

          <h1 className="mt-4 text-[48px] font-bold leading-[1.06] tracking-tight text-[#14143A] sm:text-[58px] lg:text-[64px]">
            Smart
            <br />
            <span className="bg-gradient-to-r from-[#7C3AED] via-[#A62BE0] to-[#E81CD8] bg-clip-text text-transparent">
              Connectivity
            </span>
          </h1>

          <p className="mt-4 max-w-[440px] text-[14px] leading-[1.65] text-[#454558] sm:text-[15px]">
            Linking sensors, machines and facilities to the right networks and
            data systems. Options depend on a technical assessment — no specific
            service is confirmed here.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3.5">
            <a
              href="#"
              className="inline-flex h-[42px] items-center gap-3 rounded-[7px] bg-gradient-to-r from-[#E5197E] to-[#C8106B] px-5 text-[13px] font-medium text-white shadow-[0_10px_24px_rgba(229,25,126,0.3)] transition hover:opacity-95"
            >
              Discuss connected-device needs
              <ChevronRight
                className="h-4 w-4"
                strokeWidth={2.5}
                aria-hidden="true"
              />
            </a>
            <a
              href="#"
              className="inline-flex h-[42px] items-center rounded-[7px] border border-[#14143A]/85 bg-white/90 px-5 text-[13px] font-medium text-[#14143A] transition hover:bg-white"
            >
              Explore requirements
            </a>
          </div>
        </div>

        {/* Right visual */}
        <div className="relative mx-auto w-full max-w-[430px] lg:mx-0 lg:max-w-none">
          <div className="relative aspect-[370/440] w-full overflow-hidden rounded-[28px] shadow-[0_22px_54px_rgba(60,30,120,0.18)] lg:ml-auto lg:w-[370px]">
            <Image
              src="/Images/smart/1.png"
              alt="Connected vehicles"
              fill
              priority
              sizes="(min-width: 1024px) 370px, 100vw"
              className="object-cover object-center"
            />
          </div>

          {/* How it fits together card */}
          <div className="relative z-10 mx-auto mt-6 w-full max-w-[252px] rounded-[18px] bg-white px-5 py-5 shadow-[0_14px_36px_rgba(20,20,58,0.14)] lg:absolute lg:left-[-135px] lg:top-[44px] lg:mx-0 lg:mt-0 lg:w-[252px]">
            <p className="text-[9.5px] font-bold uppercase tracking-[0.14em] text-[#7C3AED]">
              How it fits together
            </p>

            <ul className="relative mt-4 flex flex-col gap-3.5">
              <span
                className="absolute bottom-4 left-[16px] top-4 w-[1.5px] bg-[#E2DDF5]"
                aria-hidden="true"
              />
              {layers.map(({ title, sub, Icon, iconBg }) => (
                <li key={title}>
                  <a
                    href="#"
                    className="group relative flex items-center gap-3 rounded-lg transition hover:translate-x-0.5"
                  >
                    <span
                      className={`${iconBg} relative flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-[10px] text-white shadow-sm`}
                    >
                      <Icon
                        className="h-4 w-4"
                        strokeWidth={2}
                        aria-hidden="true"
                      />
                    </span>
                    <span className="flex flex-col leading-tight">
                      <span className="text-[12.5px] font-semibold text-[#14143A]">
                        {title}
                      </span>
                      <span className="mt-0.5 text-[8.5px] font-semibold uppercase tracking-[0.08em] text-[#7C3AED]">
                        {sub}
                      </span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Bottom pill */}
          <a
            href="#"
            className="relative z-10 mx-auto mt-4 flex w-fit items-center gap-2.5 rounded-[10px] bg-[#14143A] px-4 py-3 text-white shadow-[0_10px_24px_rgba(20,20,58,0.3)] transition hover:bg-[#1E1E4F] lg:absolute lg:bottom-[18px] lg:right-[-24px] lg:mx-0 lg:mt-0"
          >
            <Search
              className="h-3.5 w-3.5 shrink-0 text-[#E5197E]"
              strokeWidth={2.5}
              aria-hidden="true"
            />
            <span className="text-[11px] font-medium tracking-[0.01em]">
              Every layer assessed — none assumed
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
