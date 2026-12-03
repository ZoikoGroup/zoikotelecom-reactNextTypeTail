import {
  Smartphone,
  ArrowUp,
  ShieldCheck,
  Search,
  CreditCard,
  ChevronRight,
  Check,
  Info,
  ArrowRight,
} from "lucide-react";

const pills = [
  { label: "No guaranteed values", icon: Check },
  { label: "Programme not confirmed online", icon: Info },
] as const;

const steps = [
  {
    title: "Your device",
    sub: "What you have now",
    icon: Smartphone,
    pos: "left-1/2 top-[-2%] -translate-x-1/2",
  },
  {
    title: "Prepare",
    sub: "Back up & erase",
    icon: ShieldCheck,
    pos: "right-[0%] top-[24%]",
  },
  {
    title: "Inspect",
    sub: "Condition checked",
    icon: Search,
    pos: "right-[6%] bottom-[2%]",
  },
  {
    title: "Value",
    sub: "Confirmed in writing",
    icon: CreditCard,
    pos: "left-[6%] bottom-[2%]",
  },
  {
    title: "Upgrade",
    sub: "Separate agreement",
    icon: ArrowUp,
    pos: "left-[0%] top-[24%]",
  },
] as const;

export default function TradeInHero() {
  return (
    <section
      className="relative w-full overflow-hidden bg-[#1B2A6B] bg-cover bg-center font-sans text-white"
      style={{ backgroundImage: "url('/Images/trade/1.png')" }}
    >
      {/* Brand gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#1B2A6B]/90 via-[#5B2FB8]/45 to-[#A3237D]/40" />
      {/* Left legibility fade */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#120a2e]/85 via-[#120a2e]/25 to-transparent" />

      <div className="relative mx-auto flex w-full max-w-[1280px] flex-col gap-12 px-6 py-14 sm:px-10 lg:min-h-[500px] lg:flex-row lg:items-center lg:gap-0 lg:px-[5%] lg:py-0">
        {/* Left content */}
        <div className="relative z-10 w-full lg:w-[46%]">
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-7 bg-pink-300/80" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-white/75">
              Devices
            </span>
          </div>

          <h1 className="text-[46px] font-bold leading-[1.08] tracking-tight sm:text-[56px] lg:text-[58px]">
            Trade In{" "}
            <span className="bg-gradient-to-r from-[#f472b6] to-[#ff8ad0] bg-clip-text text-transparent">
              &amp;
            </span>
            <br />
            <span className="bg-gradient-to-r from-[#f05bb0] via-[#c084fc] to-[#a78bfa] bg-clip-text text-transparent">
              Upgrade
            </span>
          </h1>

          <p className="mt-5 max-w-[420px] text-[15px] leading-[1.6] text-slate-100/90">
            Understand how to prepare your device and what to consider before
            trading in or upgrading. Availability and offers need confirmation.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href="#"
              className="inline-flex h-[40px] items-center gap-2 rounded-lg bg-gradient-to-r from-[#e8197d] to-[#d4147a] px-5 text-[13px] font-semibold text-white shadow-[0_8px_24px_rgba(232,25,125,0.35)] transition hover:brightness-110"
            >
              Ask about your options
              <ChevronRight className="h-3.5 w-3.5" />
            </a>
            <a
              href="#"
              className="inline-flex h-[40px] items-center rounded-lg border border-white/40 bg-white/5 px-5 text-[13px] font-semibold text-white backdrop-blur-sm transition hover:bg-white/10"
            >
              Prepare your device
            </a>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-2.5">
            {pills.map((p) => {
              const Icon = p.icon;
              return (
                <a
                  key={p.label}
                  href="#"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-[10.5px] font-medium text-white/80 backdrop-blur-md"
                >
                  <Icon className="h-3 w-3 text-pink-300" />
                  {p.label}
                </a>
              );
            })}
          </div>
        </div>

        {/* Right visual */}
        <div className="relative mx-auto h-[420px] w-full max-w-[460px] sm:h-[460px] lg:mx-0 lg:h-[460px] lg:w-[52%] lg:max-w-none">
          <div className="relative mx-auto h-full w-full max-w-[440px]">
            {/* Ring */}
            <div className="absolute left-1/2 top-[52%] aspect-square w-[82%] -translate-x-1/2 -translate-y-1/2 rounded-full border-[10px] border-white/25" />
            <div className="absolute left-1/2 top-[52%] aspect-square w-[82%] -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-dashed border-pink-400/80 [clip-path:polygon(0_0,50%_0,50%_100%,0_100%)]" />
            <div className="absolute left-1/2 top-[52%] aspect-square w-[82%] -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-dashed border-violet-400/80 [clip-path:polygon(50%_0,100%_0,100%_100%,50%_100%)]" />

            {/* Center card */}
            <div className="absolute left-1/2 top-[52%] w-[62%] -translate-x-1/2 -translate-y-1/2 rounded-[22px] border border-white/30 bg-white/15 px-4 py-5 text-center shadow-[0_20px_60px_rgba(60,10,90,0.35)] backdrop-blur-md">
              <div className="flex items-center justify-center gap-3">
                <span className="flex h-[62px] w-[34px] items-start justify-center rounded-[8px] border-2 border-slate-900 bg-gradient-to-b from-slate-600 to-slate-800 pt-1 shadow-lg">
                  <span className="h-1 w-3 rounded-full bg-black/60" />
                </span>
                <ArrowRight className="h-3.5 w-3.5 text-white/70" />
                <span className="flex h-[70px] w-[40px] items-start justify-center rounded-[9px] border-2 border-slate-900 bg-gradient-to-b from-[#ec4899] to-[#7c3aed] pt-1 shadow-lg">
                  <span className="h-1 w-3 rounded-full bg-black/60" />
                </span>
              </div>
              <h3 className="mt-4 text-[13px] font-bold">
                Old device, next step
              </h3>
              <p className="mt-1 text-[9.5px] text-white/75">
                No value is guaranteed until inspected
              </p>
            </div>

            {/* Step nodes */}
            {steps.map((s) => {
              const Icon = s.icon;
              return (
                <a
                  key={s.title}
                  href="#"
                  className={`absolute z-10 flex w-[110px] flex-col items-center text-center ${s.pos}`}
                >
                  <span className="flex h-[46px] w-[46px] items-center justify-center rounded-[12px] bg-white shadow-[0_10px_24px_rgba(30,10,70,0.3)]">
                    <Icon className="h-5 w-5 text-[#e8197d]" />
                  </span>
                  <span className="mt-2 text-[10.5px] font-bold">
                    {s.title}
                  </span>
                  <span className="mt-0.5 text-[8.5px] text-white/70">
                    {s.sub}
                  </span>
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
