import {
  Laptop,
  Smartphone,
  Tv,
  Mic,
  Wifi,
  ChevronRight,
  Check,
  Info,
} from "lucide-react";

const pills = [
  { label: "No Wi-Fi guarantees", icon: Check },
  { label: "Online shop not live yet", icon: Info },
] as const;

const nodes = [
  {
    label: "Laptop",
    icon: Laptop,
    color: "#5b46e6",
    left: "28%",
    top: "8.5%",
  },
  {
    label: "Phone",
    icon: Smartphone,
    color: "#e8197d",
    left: "79.5%",
    top: "10%",
  },
  {
    label: "TV",
    icon: Tv,
    color: "#3b6fe0",
    left: "81.5%",
    top: "54.5%",
  },
  {
    label: "Speaker",
    icon: Mic,
    color: "#e8197d",
    left: "33.5%",
    top: "69.5%",
  },
  {
    label: "Mesh point",
    icon: Wifi,
    color: "#1e1b4b",
    left: "54.5%",
    top: "80.5%",
  },
] as const;

const routerDots = [
  "bg-[#3b82f6]",
  "bg-[#2563eb]",
  "bg-[#7c3aed]",
  "bg-[#e8197d]",
  "bg-[#38bdf8]",
] as const;

const glassCard =
  "absolute z-20 rounded-xl border border-white/25 bg-white/[0.17] shadow-[0_14px_30px_rgba(15,12,41,0.24)] backdrop-blur-md transition hover:bg-white/[0.24]";

export default function RoutersHero() {
  return (
    <section
      className="relative w-full overflow-hidden bg-[#0e1129] bg-cover bg-center font-sans text-white lg:h-[477px]"
      style={{ backgroundImage: "url('/Images/dev/1.png')" }}
    >
      {/* Deep navy on the left for contrast; translucent violet-to-magenta wash on the right */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, rgba(11,14,38,0.98) 0%, rgba(15,19,50,0.95) 33%, rgba(36,42,102,0.68) 46%, rgba(118,88,186,0.34) 68%, rgba(204,76,142,0.38) 100%)",
        }}
      />

      <div className="relative flex w-full flex-col gap-10 px-6 py-12 sm:px-10 lg:block lg:h-full lg:p-0">
        {/* ───────────── Left content ───────────── */}
        <div className="relative z-20 w-full lg:absolute lg:left-[64px] lg:top-[78px] lg:w-[43%]">
          <div className="mb-3 flex items-center gap-2.5">
            <span className="h-[1.5px] w-[28px] bg-sky-300/80" />
            <span className="text-[9.5px] font-bold uppercase tracking-[0.22em] text-white/80">
              Devices
            </span>
          </div>

          <h1 className="text-[42px] font-extrabold leading-[1.06] tracking-[-0.025em] sm:text-[48px]">
            Routers <span className="text-[#f45ca8]">&amp; Hubs</span>
          </h1>

          <p className="mt-3.5 max-w-[390px] text-[14.5px] leading-[1.58] text-slate-200/90">
            Understand what routers, hubs, modems, ONTs and mesh do — then ask
            about the right equipment for your broadband line.
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <a
              href="#"
              className="inline-flex h-[42px] items-center gap-1.5 rounded-[7px] bg-gradient-to-r from-[#eb197e] to-[#d61374] px-[18px] text-[12.5px] font-semibold text-white shadow-[0_8px_22px_rgba(235,25,126,0.38)] transition hover:brightness-110"
            >
              Ask about equipment
              <ChevronRight className="h-4 w-4 stroke-[2.25]" />
            </a>

            <a
              href="#"
              className="inline-flex h-[42px] items-center rounded-[7px] border border-white/65 bg-white/[0.07] px-[18px] text-[12.5px] font-semibold text-white backdrop-blur-sm transition hover:bg-white/15"
            >
              What does my line need?
            </a>
          </div>

          <div className="mt-3.5 flex flex-wrap items-center gap-2">
            {pills.map((p) => {
              const Icon = p.icon;
              return (
                <a
                  key={p.label}
                  href="#"
                  className="inline-flex h-[24px] items-center gap-1.5 rounded-full border border-white/20 bg-white/[0.08] px-3 text-[9.5px] font-medium text-white/85 backdrop-blur-md transition hover:bg-white/15"
                >
                  <Icon
                    className="h-3 w-3 text-white/75"
                    strokeWidth={2.2}
                  />
                  <span>{p.label}</span>
                </a>
              );
            })}
          </div>
        </div>

        {/* ───────────── Right network diagram ───────────── */}
        <div className="relative mx-auto h-[430px] w-full max-w-[580px] lg:absolute lg:inset-y-0 lg:right-0 lg:mx-0 lg:h-full lg:w-[55.73%] lg:max-w-none">
          {/* Dashed orbit ring centered around the network hub */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[55%] top-[51%] h-[370px] w-[370px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-white/35 sm:h-[415px] sm:w-[415px]"
          />

          {/* Fibre (pink dots) into ONT + Ethernet curve (blue) into Router */}
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10 h-full w-full"
            viewBox="0 0 570 477"
            fill="none"
          >
            {/* Incoming pink fibre dots */}
            <line
              x1="42"
              y1="216"
              x2="112"
              y2="216"
              stroke="#ec2688"
              strokeWidth="5"
              strokeLinecap="round"
              strokeDasharray="0.1 10.5"
            />
            {/* Cable from ONT to Router */}
            <path
              d="M 152 218 C 205 232, 255 234, 305 220"
              stroke="#3b82f6"
              strokeWidth="2.75"
              strokeLinecap="round"
            />
          </svg>

          {/* Device nodes */}
          {nodes.map((n) => {
            const Icon = n.icon;
            return (
              <a
                key={n.label}
                href="#"
                className="group absolute z-20 flex -translate-x-1/2 flex-col items-center gap-1.5 transition hover:scale-105"
                style={{ left: n.left, top: n.top }}
              >
                <span className="flex h-[46px] w-[46px] items-center justify-center rounded-full bg-white shadow-[0_10px_22px_rgba(12,10,30,0.28)]">
                  <Icon
                    className="h-[19px] w-[19px]"
                    strokeWidth={2}
                    style={{ color: n.color }}
                  />
                </span>
                <span className="whitespace-nowrap text-[9.5px] font-semibold text-white drop-shadow-[0_1px_4px_rgba(0,0,0,0.45)]">
                  {n.label}
                </span>
              </a>
            );
          })}

          {/* ONT unit */}
          <div
            aria-hidden="true"
            className="absolute z-20 flex h-[50px] w-[38px] -translate-x-1/2 flex-col items-center rounded-[8px] bg-white shadow-[0_10px_24px_rgba(0,0,0,0.3)]"
            style={{ left: "23.2%", top: "40.2%" }}
          >
            <span className="mt-2.5 h-2 w-2 rounded-full bg-[#ec2688]" />
            <span className="mb-2.5 mt-auto h-[3px] w-[18px] rounded-full bg-slate-300" />
          </div>

          {/* Router / Hub: Wi-Fi arcs, antennas & body */}
          <div
            className="absolute z-20 w-[156px] -translate-x-1/2"
            style={{ left: "61.5%", top: "15.5%" }}
          >
            <svg
              aria-hidden="true"
              width="156"
              height="122"
              viewBox="0 0 156 122"
              fill="none"
              className="pointer-events-none block overflow-visible"
              style={{
                filter: "drop-shadow(0 0 10px rgba(125,211,252,0.55))",
              }}
            >
              <path
                d="M28 32 A60 60 0 0 1 128 32"
                stroke="#7dd3fc"
                strokeOpacity="0.9"
                strokeWidth="6.5"
                strokeLinecap="round"
              />
              <path
                d="M43 42 A41 41 0 0 1 113 42"
                stroke="#8ad7fc"
                strokeOpacity="0.95"
                strokeWidth="6.5"
                strokeLinecap="round"
              />
              <path
                d="M58 52 A22 22 0 0 1 98 52"
                stroke="#bae6fd"
                strokeWidth="6.5"
                strokeLinecap="round"
              />
              <rect
                x="48"
                y="65"
                width="5.5"
                height="58"
                rx="2.75"
                fill="#ffffff"
              />
              <rect
                x="102.5"
                y="65"
                width="5.5"
                height="58"
                rx="2.75"
                fill="#ffffff"
              />
            </svg>

            <div className="relative flex h-[54px] w-full items-start justify-center gap-2 rounded-[14px] bg-gradient-to-b from-white to-slate-100 pt-[18px] shadow-[0_18px_34px_rgba(10,12,32,0.36)]">
              {routerDots.map((c, i) => (
                <span
                  key={i}
                  className={`h-3 w-3 rounded-full shadow-inner ${c}`}
                />
              ))}
            </div>
          </div>

          {/* Glass card: ONT */}
          <a
            href="#"
            className={`${glassCard} w-[132px] px-3.5 py-2.5`}
            style={{ left: "13.5%", top: "55.5%" }}
          >
            <span className="flex items-center gap-1.5 text-[7.5px] font-bold uppercase tracking-[0.14em] text-white/90">
              <span className="h-1.5 w-1.5 rounded-full bg-[#f43f8e]" />
              ONT
            </span>
            <span className="mt-1 block text-[11px] font-bold leading-snug text-white">
              Where fibre ends
            </span>
            <span className="mt-0.5 block text-[8.5px] text-white/75">
              Not Wi-Fi on its own
            </span>
          </a>

          {/* Glass card: Router / Hub */}
          <a
            href="#"
            className={`${glassCard} w-[150px] px-3.5 py-2.5`}
            style={{ left: "48.5%", top: "57.5%" }}
          >
            <span className="flex items-center gap-1.5 text-[7.5px] font-bold uppercase tracking-[0.14em] text-white/90">
              <span className="h-1.5 w-1.5 rounded-full bg-[#3b82f6]" />
              Router / Hub
            </span>
            <span className="mt-1 block text-[11px] font-bold leading-snug text-white">
              Runs your home network
            </span>
          </a>

          {/* Glass card: Good to know */}
          <a
            href="#"
            className={`${glassCard} w-[124px] px-3.5 py-2.5`}
            style={{ left: "77.5%", top: "32.5%" }}
          >
            <span className="flex items-center gap-1.5 text-[7.5px] font-bold uppercase tracking-[0.14em] text-white/90">
              <span className="h-1.5 w-1.5 rounded-full bg-[#7dd3fc]" />
              Good to know
            </span>
            <span className="mt-1 block text-[11px] font-bold leading-snug text-white">
              Wi-Fi speed ≠ line speed
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}