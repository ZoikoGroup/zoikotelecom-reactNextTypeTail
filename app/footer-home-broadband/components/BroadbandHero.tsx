import Image from "next/image";
import { ArrowUp, ChevronRight, Gamepad2, Play, Wifi } from "lucide-react";

const rows = [
  { label: "People online", values: ["1", "2", "3"], active: "3" },
  { label: "Devices", values: ["5", "10"], active: "10" },
] as const;

const activities = [Play, ArrowUp, Gamepad2] as const;

const chips = [
  { label: "Full fibre", Icon: Wifi, iconBg: "bg-[#E5197E]" },
  { label: "Ultrafast", Icon: ArrowUp, iconBg: "bg-[#7C3AED]" },
] as const;

export default function BroadbandHero() {
  return (
    <section
      className="relative w-full overflow-hidden bg-[#2A1245]"
      style={{ fontFamily: "Poppins, ui-sans-serif, system-ui, sans-serif" }}
    >
      {/* Background image */}
      <Image
        src="/Images/bb/1.png"
        alt="Family watching the sunset by the sea"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />

      {/* Left gradient overlay */}
      <div
        className="absolute inset-0 bg-gradient-to-r from-[#261142]/95 via-[#3B1859]/65 to-transparent"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-[1320px] grid-cols-1 items-center gap-12 px-6 py-16 sm:px-10 lg:min-h-[560px] lg:grid-cols-[1fr_360px] lg:gap-10 lg:px-[72px] lg:py-14">
        {/* Left content */}
        <div className="flex flex-col">
          {/* Eyebrow */}
          <div className="flex items-center gap-3">
            <span className="h-[1.5px] w-8 bg-[#FF5BA8]" aria-hidden="true" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#FF84B7]">
              Broadband &amp; Fibre
            </span>
          </div>

          <h1 className="mt-4 max-w-[540px] text-[40px] font-bold leading-[1.08] tracking-tight text-white sm:text-[48px] lg:text-[52px]">
            Explore home
            <br />
            broadband plans
            <br />
            <span className="text-[#FF2E93]">for your household</span>
          </h1>

          <p className="mt-5 max-w-[440px] text-[15px] leading-[1.6] text-white/85 sm:text-[16px]">
            Understand connection types, costs and what to check before
            choosing.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#"
              className="inline-flex h-[44px] items-center gap-3 rounded-[8px] bg-gradient-to-r from-[#E5197E] to-[#C8106B] px-6 text-[13px] font-semibold text-white shadow-[0_10px_24px_rgba(229,25,126,0.42)] transition hover:brightness-110"
            >
              Ask about plans
              <ChevronRight
                className="h-4 w-4"
                strokeWidth={2.5}
                aria-hidden="true"
              />
            </a>
            <a
              href="#"
              className="inline-flex h-[44px] items-center rounded-[8px] border border-white/50 bg-white/[0.06] px-6 text-[13px] font-semibold text-white backdrop-blur-sm transition hover:bg-white/15"
            >
              Try the household guide
            </a>
          </div>
        </div>

        {/* Right visual */}
        <div className="relative mx-auto flex w-full max-w-[360px] flex-col items-center lg:mx-0 lg:max-w-none lg:-translate-x-[24px]">
          <div className="w-full rounded-[22px] border border-white/25 bg-white/[0.16] p-6 shadow-[0_20px_48px_rgba(25,10,50,0.35)] backdrop-blur-xl">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#FFC98A]">
              Household guide
            </p>
            <h2 className="mt-2 text-[19px] font-bold leading-snug text-white">
              What does your home need?
            </h2>

            <div className="mt-5 flex flex-col gap-3.5">
              {rows.map((row) => (
                <div
                  key={row.label}
                  className="flex items-center justify-between border-b border-white/15 pb-3.5"
                >
                  <span className="text-[13px] font-medium text-white/95">
                    {row.label}
                  </span>
                  <span className="flex items-center gap-1.5">
                    {row.values.map((v) => (
                      <span
                        key={v}
                        className={`flex h-[24px] min-w-[24px] items-center justify-center rounded-[6px] px-1.5 text-[11px] font-bold ${
                          v === row.active
                            ? "bg-[#FFC070] text-[#4A1A2E]"
                            : "bg-white/20 text-white"
                        }`}
                      >
                        {v}
                      </span>
                    ))}
                    <span className="flex h-[24px] w-[24px] items-center justify-center rounded-[6px] bg-white/20 text-[12px] font-semibold text-white">
                      +
                    </span>
                  </span>
                </div>
              ))}

              <div className="flex items-center justify-between pb-1">
                <span className="text-[13px] font-medium text-white/95">
                  Activities
                </span>
                <span className="flex items-center gap-1.5">
                  {activities.map((Icon, i) => (
                    <span
                      key={i}
                      className="flex h-[24px] w-[24px] items-center justify-center rounded-[6px] bg-[#FFC070] text-[#4A1A2E]"
                    >
                      <Icon
                        className="h-3.5 w-3.5"
                        strokeWidth={2.5}
                        aria-hidden="true"
                      />
                    </span>
                  ))}
                </span>
              </div>
            </div>

            <a
              href="#"
              className="mt-5 block rounded-[12px] bg-white px-4 py-3.5 shadow-[0_6px_16px_rgba(20,10,50,0.16)] transition hover:bg-white/95"
            >
              <span className="block text-[13px] font-bold text-[#B0206E]">
                Try the guide below
              </span>
              <span className="mt-0.5 block text-[11px] leading-snug text-[#4A4A5A]">
                A starting point to explore — not a promise
              </span>
            </a>
          </div>

          {/* Chips */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
            {chips.map(({ label, Icon, iconBg }) => (
              <a
                key={label}
                href="#"
                className="inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-white/[0.16] py-1.5 pl-2 pr-4 text-white shadow-[0_8px_20px_rgba(20,10,45,0.25)] backdrop-blur-md transition hover:bg-white/25"
              >
                <span
                  className={`${iconBg} flex h-[26px] w-[26px] items-center justify-center rounded-full text-white`}
                >
                  <Icon
                    className="h-3.5 w-3.5"
                    strokeWidth={2.5}
                    aria-hidden="true"
                  />
                </span>
                <span className="text-[12px] font-semibold">{label}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
