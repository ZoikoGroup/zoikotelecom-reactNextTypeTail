import Image from "next/image";
import { ChevronRight, Home, Wifi } from "lucide-react";

const legend = [
  { label: "Fibre", color: "bg-[#E5197E]" },
  { label: "Copper", color: "bg-[#F59E0B]" },
] as const;

export default function FullFibreHero() {
  return (
    <section
      className="relative w-full overflow-hidden bg-[#140B2E]"
      style={{ fontFamily: "Poppins, ui-sans-serif, system-ui, sans-serif" }}
    >
      {/* Background image */}
      <Image
        src="/Images/fibre/1.png"
        alt="House connected with full fibre broadband"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />

      {/* Left legibility & atmospheric gradient overlay */}
      <div
        className="absolute inset-0 bg-gradient-to-r from-[#110826]/95 via-[#180C38]/75 to-[#221147]/20"
        aria-hidden="true"
      />

      <div className="relative mx-auto flex min-h-[540px] max-w-[1360px] flex-col justify-center px-6 py-16 sm:px-10 lg:px-[72px] lg:py-14">
        {/* Left content */}
        <div className="relative z-10 flex max-w-[480px] flex-col">
          {/* Eyebrow */}
          <div className="flex items-center gap-3">
            <span className="h-[1.5px] w-7 bg-[#FF5BA8]" aria-hidden="true" />
            <span className="text-[10.5px] font-bold uppercase tracking-[0.22em] text-white/80">
              Broadband &amp; Fibre
            </span>
          </div>

          <h1 className="mt-4 text-[44px] font-extrabold leading-[1.05] tracking-tight text-white sm:text-[52px] lg:text-[56px]">
            Full fibre
            <br />
            <span className="bg-gradient-to-r from-[#FF6BC1] via-[#C3A6FF] to-[#87CEFA] bg-clip-text text-transparent">
              broadband
            </span>
          </h1>

          <p className="mt-4 max-w-[410px] text-[14px] leading-[1.6] text-white/80 sm:text-[15px]">
            Fibre-optic cable runs all the way to your premises. Full fibre is a
            technology — not a promise of speed or availability.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3.5">
            <a
              href="#"
              className="inline-flex h-[42px] items-center gap-3 rounded-[7px] bg-gradient-to-r from-[#E5197E] to-[#C8106B] px-5 text-[13px] font-semibold text-white shadow-[0_10px_26px_rgba(229,25,126,0.45)] transition hover:brightness-110"
            >
              Ask about availability
              <ChevronRight
                className="h-4 w-4"
                strokeWidth={2.5}
                aria-hidden="true"
              />
            </a>
            <a
              href="#"
              className="inline-flex h-[42px] items-center rounded-[7px] border border-white/45 bg-white/[0.06] px-5 text-[13px] font-semibold text-white backdrop-blur-sm transition hover:bg-white/15"
            >
              Explore broadband plans
            </a>
          </div>
        </div>

        {/* Fibre convergence lines */}
        <svg
          className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block"
          viewBox="0 0 1360 540"
          preserveAspectRatio="none"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient
              id="fibreStrandPink"
              x1="590"
              y1="0"
              x2="1185"
              y2="0"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#E5197E" />
              <stop offset="50%" stopColor="#A855F7" />
              <stop offset="100%" stopColor="#FF4DA6" />
            </linearGradient>
            <linearGradient
              id="fibreStrandBlue"
              x1="590"
              y1="0"
              x2="1185"
              y2="0"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#60A5FA" />
              <stop offset="55%" stopColor="#C4B5FD" />
              <stop offset="100%" stopColor="#F472B6" />
            </linearGradient>
          </defs>

          {/* Converging fibre paths */}
          <g strokeWidth="1.6" strokeLinecap="round" opacity="0.9">
            <path
              d="M600 84 C685 110, 690 278, 860 278 C1000 278, 1080 245, 1185 268"
              stroke="url(#fibreStrandPink)"
            />
            <path
              d="M600 186 C695 196, 735 282, 860 282 C1000 282, 1080 262, 1185 272"
              stroke="url(#fibreStrandBlue)"
            />
            <path
              d="M600 288 C710 288, 765 286, 860 286 C1000 286, 1085 276, 1185 276"
              stroke="url(#fibreStrandBlue)"
            />
            <path
              d="M600 392 C695 385, 735 292, 860 290 C1000 288, 1085 286, 1185 280"
              stroke="url(#fibreStrandPink)"
            />
            <path
              d="M600 494 C690 465, 695 298, 860 294 C1000 290, 1085 296, 1185 284"
              stroke="url(#fibreStrandBlue)"
            />
          </g>

          {/* Glowing signal nodes along the strands */}
          <g fill="#FFFFFF">
            <circle cx="600" cy="84" r="3" />
            <circle cx="600" cy="186" r="3" />
            <circle cx="600" cy="288" r="3" />
            <circle cx="600" cy="392" r="3" />
            <circle cx="600" cy="494" r="3" />

            <circle cx="685" cy="146" r="2.5" />
            <circle cx="860" cy="276" r="2.5" />
            <circle cx="860" cy="285" r="2.5" />
            <circle cx="860" cy="294" r="2.5" />
            <circle cx="1075" cy="260" r="2.5" />
            <circle cx="1075" cy="284" r="2.5" />
          </g>
        </svg>

        {/* Glowing Home node */}
        <div
          className="pointer-events-none absolute right-[8.2%] top-[45.5%] hidden h-[54px] w-[54px] items-center justify-center rounded-full bg-gradient-to-br from-[#FF3D9A] to-[#E5197E] text-white shadow-[0_0_38px_10px_rgba(229,25,126,0.75)] ring-8 ring-[#E5197E]/25 lg:flex"
          aria-hidden="true"
        >
          <Home className="h-6 w-6" strokeWidth={2.2} />
        </div>

        {/* Top-right pill */}
        <a
          href="#"
          className="relative z-10 mt-8 inline-flex w-fit items-center gap-2.5 rounded-full border border-white/25 bg-white/[0.14] py-2 pl-2 pr-4 text-white shadow-[0_10px_28px_rgba(12,6,30,0.35)] backdrop-blur-md transition hover:bg-white/20 lg:absolute lg:right-[3.2%] lg:top-[14%] lg:mt-0"
        >
          <span className="flex h-[26px] w-[26px] items-center justify-center rounded-full bg-[#E5197E] text-white">
            <Wifi
              className="h-3.5 w-3.5"
              strokeWidth={2.5}
              aria-hidden="true"
            />
          </span>
          <span className="text-[12px] font-semibold">
            Fibre all the way home
          </span>
        </a>

        {/* Bottom-right FTTP info card */}
        <a
          href="#"
          className="relative z-10 mt-6 block w-full max-w-[330px] rounded-[16px] border border-white/25 bg-white/[0.14] p-5 shadow-[0_20px_48px_rgba(12,6,30,0.4)] backdrop-blur-xl transition hover:bg-white/[0.18] lg:absolute lg:bottom-[6.5%] lg:right-[3.2%] lg:mt-0 lg:w-[325px]"
        >
          <span className="block text-[9.5px] font-bold uppercase tracking-[0.2em] text-[#FF7AB8]">
            FTTP
          </span>
          <span className="mt-1.5 block text-[17px] font-bold leading-snug text-white">
            Fibre to the premises
          </span>
          <span className="mt-2 block text-[12px] leading-[1.55] text-white/80">
            Fibre-optic cable runs all the way to your property — not just to
            the street cabinet.
          </span>
          <span className="mt-4 flex items-center gap-4">
            {legend.map((item) => (
              <span key={item.label} className="flex items-center gap-2">
                <span className={`${item.color} h-[3px] w-5 rounded-full`} />
                <span className="text-[11px] font-semibold text-white/95">
                  {item.label}
                </span>
              </span>
            ))}
          </span>
        </a>
      </div>
    </section>
  );
}
