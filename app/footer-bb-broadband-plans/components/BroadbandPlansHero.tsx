import Image from "next/image";
import { Check, ChevronRight, Layers, MapPin, Tag } from "lucide-react";

const badges = ['No "best deal" badges', "Verified offers only"] as const;

const results = [
  { tag: "Verified offer", Icon: Layers, iconBg: "bg-[#E5197E]" },
  { tag: "Compare up to 3", Icon: Layers, iconBg: "bg-[#7C3AED]" },
  { tag: "All price stages", Icon: Tag, iconBg: "bg-[#3B82F6]" },
] as const;

export default function BroadbandPlansHero() {
  return (
    <section
      className="relative w-full overflow-hidden bg-[#13163B]"
      style={{ fontFamily: "Poppins, ui-sans-serif, system-ui, sans-serif" }}
    >
      {/* Background image */}
      <Image
        src="/Images/plans/1.png"
        alt="Living room interior"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />

      {/* Bluish wash concentrated across ~40% from left, opening into warm magenta/purple on right */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, rgba(16,22,66,0.96) 0%, rgba(20,28,78,0.92) 34%, rgba(36,28,92,0.68) 44%, rgba(165,58,128,0.26) 72%, rgba(215,92,152,0.22) 100%)",
        }}
        aria-hidden="true"
      />

      {/* Sweeping wave/arc curves */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-25"
        viewBox="0 0 1440 520"
        preserveAspectRatio="none"
        fill="none"
      >
        <path
          d="M-40 245 C 240 165, 520 265, 860 155 C 1120 70, 1290 120, 1480 215"
          stroke="#EC4899"
          strokeWidth="1.2"
        />
        <path
          d="M-40 315 C 260 220, 560 320, 900 205 C 1150 120, 1300 260, 1480 390"
          stroke="#A855F7"
          strokeWidth="1.1"
        />
        <path
          d="M-40 395 C 290 295, 590 385, 920 275 C 1160 195, 1310 350, 1480 485"
          stroke="#E879F9"
          strokeWidth="1.1"
        />
        <path
          d="M-40 465 C 320 355, 620 445, 940 335 C 1170 255, 1320 420, 1480 515"
          stroke="#F43F5E"
          strokeWidth="1.2"
        />
        <path
          d="M840 -10 C 980 95, 1220 75, 1475 -5"
          stroke="#60A5FA"
          strokeWidth="1.2"
        />
      </svg>

      <div className="relative mx-auto grid max-w-[1340px] grid-cols-1 items-center gap-12 px-6 py-16 sm:px-10 lg:min-h-[470px] lg:grid-cols-[1fr_430px] lg:gap-10 lg:px-[72px] lg:py-12">
        {/* Left content */}
        <div className="flex flex-col">
          {/* Eyebrow */}
          <div className="flex items-center gap-3">
            <span className="h-[1.5px] w-7 bg-[#FF5BA8]" aria-hidden="true" />
            <span className="text-[10.5px] font-bold uppercase tracking-[0.22em] text-white/80">
              Broadband &amp; Fibre
            </span>
          </div>

          <h1 className="mt-4 text-[44px] font-extrabold leading-[1.05] tracking-tight text-white sm:text-[52px] lg:text-[54px]">
            Broadband
            <br />
            <span className="bg-gradient-to-r from-[#FF5BA8] via-[#E385E8] to-[#C9A6F0] bg-clip-text text-transparent">
              Plans
            </span>
          </h1>

          <p className="mt-4 max-w-[400px] text-[14px] leading-[1.6] text-white/85 sm:text-[15px]">
            Understand your broadband options, check your exact address, then
            compare verified offers — with every price stage shown before you
            order.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3.5">
            <a
              href="#"
              className="inline-flex h-[42px] items-center gap-3 rounded-[7px] bg-gradient-to-r from-[#E5197E] to-[#C8106B] px-5 text-[13px] font-semibold text-white shadow-[0_10px_24px_rgba(229,25,126,0.42)] transition hover:brightness-110"
            >
              Check availability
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
              How it works
            </a>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-2.5">
            {badges.map((label) => (
              <a
                key={label}
                href="#"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/[0.12] px-3.5 py-1.5 text-white backdrop-blur-md transition hover:bg-white/20"
              >
                <Check
                  className="h-3 w-3 text-white/90"
                  strokeWidth={2.5}
                  aria-hidden="true"
                />
                <span className="text-[11px] font-medium">{label}</span>
              </a>
            ))}
          </div>
        </div>

        {/* Right glass card */}
        <div className="mx-auto w-full max-w-[430px] rounded-[20px] border border-white/25 bg-white/[0.16] p-6 shadow-[0_20px_50px_rgba(18,8,46,0.4)] backdrop-blur-xl lg:mx-0">
          <p className="text-[9.5px] font-bold uppercase tracking-[0.2em] text-white/75">
            Find your plan
          </p>
          <h2 className="mt-1.5 text-[18px] font-bold leading-snug text-white">
            Start with your exact address
          </h2>

          <div className="mt-4 flex items-center gap-2.5 rounded-[10px] bg-white p-1.5 pl-2.5 shadow-sm">
            <span className="flex h-[28px] w-[28px] shrink-0 items-center justify-center rounded-full bg-[#FFE4F0] text-[#E5197E]">
              <MapPin
                className="h-3.5 w-3.5"
                strokeWidth={2.5}
                aria-hidden="true"
              />
            </span>
            <span className="flex-1 truncate text-[12px] text-[#6B6B7B]">
              Enter your postcode...
            </span>
            <a
              href="#"
              className="rounded-[7px] bg-[#D5D0E8] px-3.5 py-2 text-[11px] font-semibold text-[#5E5C70] transition hover:bg-[#C8C2E0]"
            >
              Find address
            </a>
          </div>

          <p className="mt-2.5 text-[10.5px] text-white/80">
            Online address checking isn’t ready on this page yet
          </p>

          <ul className="mt-4 flex flex-col gap-2.5">
            {results.map(({ tag, Icon, iconBg }) => (
              <li key={tag}>
                <a
                  href="#"
                  className="flex items-center gap-3 rounded-[10px] border border-white/20 bg-white/[0.16] px-3 py-2.5 backdrop-blur-md transition hover:bg-white/[0.22]"
                >
                  <span
                    className={`${iconBg} flex h-[30px] w-[30px] shrink-0 items-center justify-center rounded-[7px] text-white shadow-sm`}
                  >
                    <Icon
                      className="h-4 w-4"
                      strokeWidth={2.25}
                      aria-hidden="true"
                    />
                  </span>
                  <div className="flex flex-1 flex-col gap-1.5 pr-2">
                    <span className="h-[4px] w-[82%] rounded-full bg-white/40" />
                    <span className="h-[4px] w-[58%] rounded-full bg-white/25" />
                  </div>
                  <span className="whitespace-nowrap text-[9px] font-bold uppercase tracking-[0.12em] text-white/80">
                    {tag}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
