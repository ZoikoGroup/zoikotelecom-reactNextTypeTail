import { Check, Info, ChevronRight, Wifi, Globe } from "lucide-react";

const wifiItems = [
  "Home, school, office",
  "No mobile plan needed",
  "Hotspot from your phone",
] as const;

const cellularItems = [
  "Needs a data plan",
  "SIM or eSIM — exact model",
  "Coverage matters",
] as const;

const pills = [
  { label: "No brand or stock claims", icon: Check, color: "text-pink-400" },
  { label: "Online shop not live yet", icon: Info, color: "text-pink-400" },
] as const;

export default function TabletsHero() {
  return (
    <section
      className="relative w-full overflow-hidden bg-[#15182b] bg-cover bg-center font-sans text-white"
      style={{ backgroundImage: "url('/Images/tablets/1.png')" }}
    >
      {/* Left dark-indigo wash opening into the background tablet on the right */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, rgba(16,18,36,0.96) 0%, rgba(20,23,46,0.88) 38%, rgba(30,36,68,0.48) 68%, rgba(38,48,84,0.34) 100%)",
        }}
      />

      <div className="relative mx-auto flex w-full max-w-[1320px] flex-col gap-12 px-6 py-14 sm:px-10 lg:min-h-[520px] lg:flex-row lg:items-center lg:gap-8 lg:px-[72px] lg:py-12">
        {/* Left content */}
        <div className="relative z-10 w-full lg:w-[46%]">
          <div className="mb-4 flex items-center gap-3">
            <span className="h-[1.5px] w-7 bg-violet-300/70" />
            <span className="text-[10.5px] font-bold uppercase tracking-[0.22em] text-white/75">
              Devices
            </span>
          </div>

          <h1 className="text-[44px] font-extrabold leading-[1.06] tracking-tight text-white sm:text-[54px] lg:text-[58px]">
            Tablets, <span className="text-[#c4b0f5]">your</span>
            <br className="hidden lg:block" />
            <span className="text-[#c4b0f5]"> way</span>
          </h1>

          <p className="mt-4 max-w-[430px] text-[14.5px] leading-[1.6] text-slate-200/85 sm:text-[15px]">
            Explore Wi-Fi and cellular tablet considerations, compare your
            needs, and ask about current availability.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3.5">
            <a
              href="#"
              className="inline-flex h-[42px] items-center gap-2.5 rounded-lg bg-gradient-to-r from-[#e8197d] to-[#d4147a] px-5 text-[13px] font-semibold text-white shadow-[0_10px_24px_rgba(232,25,125,0.38)] transition hover:brightness-110"
            >
              Ask about availability
              <ChevronRight className="h-4 w-4" />
            </a>
            <a
              href="#"
              className="inline-flex h-[42px] items-center rounded-lg border border-white/40 bg-white/[0.05] px-5 text-[13px] font-semibold text-white backdrop-blur-sm transition hover:bg-white/10"
            >
              Wi-Fi or cellular?
            </a>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-2.5">
            {pills.map((p) => {
              const Icon = p.icon;
              return (
                <a
                  key={p.label}
                  href="#"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.08] px-3.5 py-1.5 text-[11px] font-medium text-white/85 backdrop-blur-md transition hover:bg-white/15"
                >
                  <Icon className={`h-3.5 w-3.5 ${p.color}`} />
                  {p.label}
                </a>
              );
            })}
          </div>
        </div>

        {/* Right mockup */}
        <div className="relative mx-auto h-[380px] w-full max-w-[540px] sm:h-[430px] lg:mx-0 lg:h-[450px] lg:w-[54%] lg:max-w-none">
          {/* Top-left floating pill: Pen & keyboard */}
          <a
            href="#"
            className="absolute left-[2%] top-0 z-20 rounded-full border border-white/25 bg-white/[0.12] px-4 py-2 shadow-[0_10px_24px_rgba(10,12,28,0.3)] backdrop-blur-md transition hover:bg-white/[0.18] lg:left-[4%] lg:top-[2%]"
          >
            <span className="flex items-center gap-2 text-[11.5px] font-semibold text-white">
              <span className="h-2 w-2 rounded-full bg-[#f472b6]" />
              Pen &amp; keyboard
            </span>
            <span className="mt-0.5 block pl-4 text-[10px] text-white/75">
              Match the exact generation
            </span>
          </a>

          {/* Top-right floating pill: eSIM isn't universal */}
          <a
            href="#"
            className="absolute right-[2%] top-[-2%] z-20 rounded-full border border-white/25 bg-white/[0.12] px-4 py-2 shadow-[0_10px_24px_rgba(10,12,28,0.3)] backdrop-blur-md transition hover:bg-white/[0.18] lg:right-[0%] lg:top-[-1%]"
          >
            <span className="flex items-center gap-2 text-[11.5px] font-semibold text-white">
              <span className="h-2 w-2 rounded-full bg-[#f472b6]" />
              eSIM isn’t universal
            </span>
            <span className="mt-0.5 block pl-4 text-[10px] text-white/75">
              Check the exact model
            </span>
          </a>

          {/* Tilted Tablet Frame */}
          <div className="absolute left-[2%] top-[15%] h-[68%] w-[91%] -rotate-[2.5deg] rounded-[28px] border-[7px] border-[#181926] bg-[#181926] shadow-[0_28px_70px_rgba(6,8,20,0.6)] ring-1 ring-white/20 lg:left-[2%] lg:top-[16%] lg:h-[67%] lg:w-[89%]">
            <div className="grid h-full w-full grid-cols-2 overflow-hidden rounded-[20px]">
              {/* Left half: Wi-Fi only */}
              <div className="flex flex-col justify-center bg-[#eef1ff] px-4 py-4 text-[#141736] sm:px-6">
                <div className="flex h-[42px] w-[42px] items-center justify-center rounded-[12px] bg-[#3b6cf0] shadow-md">
                  <Wifi className="h-5 w-5 text-white" />
                </div>
                <span className="mt-3.5 text-[8.5px] font-extrabold uppercase tracking-[0.18em] text-[#3b6cf0]">
                  Wi-Fi only
                </span>
                <h3 className="mt-1 text-[14px] font-extrabold leading-[1.2] sm:text-[16px]">
                  Online where there’s Wi-Fi
                </h3>
                <ul className="mt-3 space-y-2">
                  {wifiItems.map((t) => (
                    <li
                      key={t}
                      className="flex items-center gap-2 rounded-lg bg-white px-2.5 py-1.5 text-[9.5px] font-semibold text-[#1a1d3d] shadow-[0_2px_6px_rgba(20,25,60,0.05)] sm:text-[10.5px]"
                    >
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#3b6cf0]" />
                      <span className="truncate">{t}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Right half: Wi-Fi + Cellular */}
              <div className="flex flex-col justify-center bg-[#fce8f1] px-4 py-4 text-[#141736] sm:px-6">
                <div className="flex h-[42px] w-[42px] items-center justify-center rounded-[12px] bg-[#e8197d] shadow-md">
                  <Globe className="h-5 w-5 text-white" />
                </div>
                <span className="mt-3.5 text-[8.5px] font-extrabold uppercase tracking-[0.18em] text-[#e8197d]">
                  Wi-Fi + Cellular
                </span>
                <h3 className="mt-1 text-[14px] font-extrabold leading-[1.2] sm:text-[16px]">
                  Online on the move
                </h3>
                <ul className="mt-3 space-y-2">
                  {cellularItems.map((t) => (
                    <li
                      key={t}
                      className="flex items-center gap-2 rounded-lg bg-white px-2.5 py-1.5 text-[9.5px] font-semibold text-[#1a1d3d] shadow-[0_2px_6px_rgba(60,20,40,0.05)] sm:text-[10.5px]"
                    >
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#e8197d]" />
                      <span className="truncate">{t}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Stylus Pen along the right edge of the tablet */}
          <div
            aria-hidden="true"
            className="absolute right-[2%] top-[12%] z-20 flex h-[64%] w-[11px] rotate-[16deg] flex-col items-center rounded-t-full bg-gradient-to-r from-white via-[#f3f4f8] to-[#cfd5e2] shadow-[0_10px_24px_rgba(0,0,0,0.45)] lg:right-[2.5%]"
          >
            {/* Purple accent ring near top */}
            <span className="mt-4 h-[3px] w-full bg-[#7c3aed]" />
            {/* Tapered stylus tip */}
            <span className="absolute -bottom-[9px] left-1/2 h-0 w-0 -translate-x-1/2 border-x-[5px] border-t-[10px] border-x-transparent border-t-[#d8dde8]" />
          </div>

          {/* Bottom-right floating pill: Personal · Learning · Work */}
          <a
            href="#"
            className="absolute bottom-[1%] right-[4%] z-20 rounded-full border border-white/25 bg-white/[0.14] px-4 py-2 shadow-[0_10px_24px_rgba(10,12,28,0.3)] backdrop-blur-md transition hover:bg-white/[0.2] lg:bottom-[2%] lg:right-[3%]"
          >
            <span className="flex items-center gap-2 text-[11.5px] font-semibold text-white">
              <span className="h-2 w-2 rounded-full bg-[#a78bfa]" />
              Personal · Learning · Work
            </span>
            <span className="mt-0.5 block pl-4 text-[10px] text-white/75">
              Start with how you’ll use it
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
