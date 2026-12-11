import Link from "next/link";

const FONT_POPPINS = "font-[family-name:var(--font-hp-poppins)]";
const FONT_INTER = "font-[family-name:var(--font-hp-inter)]";

const FOCUS_RING =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22103d]";

const pills = [
  { label: "No phone bundles listed yet", icon: "info" },
  { label: "No credit checks here", icon: "lock" },
  { label: "Ofcom checklist inside", icon: "check" },
] as const;

const equation = [
  {
    label: "Phone",
    color: "bg-[#e8197d]",
    operator: "+",
    icon: "phone",
  },
  {
    label: "Plan",
    color: "bg-[#3b6cf0]",
    operator: "\u00d7",
    icon: "chip",
  },
  {
    label: "Months",
    color: "bg-[#7c3aed]",
    operator: "=",
    icon: "calendar",
  },
] as const;

const checklist = [
  "Phone is unlocked",
  "Price fixed in \u00a3 and p",
  "Contract summary",
] as const;

type IconName = "info" | "lock" | "check" | "phone" | "chip" | "calendar";

function Icon({
  name,
  className = "h-4 w-4",
}: {
  name: IconName;
  className?: string;
}) {
  const common = {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    className,
    "aria-hidden": true,
  };
  switch (name) {
    case "info":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="10" />
          <path d="M12 16v-4" />
          <path d="M12 8h.01" />
        </svg>
      );
    case "lock":
      return (
        <svg {...common}>
          <rect x="3" y="11" width="18" height="11" rx="2" />
          <path d="M7 11V7a5 5 0 0 1 10 0v4" />
        </svg>
      );
    case "check":
      return (
        <svg {...common}>
          <path d="M20 6 9 17l-5-5" />
        </svg>
      );
    case "phone":
      return (
        <svg {...common}>
          <rect x="7" y="2" width="10" height="20" rx="2" />
          <path d="M11 18h2" />
        </svg>
      );
    case "chip":
      return (
        <svg {...common}>
          <rect x="5" y="5" width="14" height="14" rx="2" />
          <rect x="9" y="9" width="6" height="6" />
          <path d="M9 1v4M15 1v4M9 19v4M15 19v4M1 9h4M1 15h4M19 9h4M19 15h4" />
        </svg>
      );
    case "calendar":
      return (
        <svg {...common}>
          <rect x="3" y="4" width="18" height="18" rx="2" />
          <path d="M16 2v4M8 2v4M3 10h18" />
        </svg>
      );
  }
}

export default function PhoneSimHero() {
  return (
    <section
      aria-labelledby="ps-hero-heading"
      className={`${FONT_INTER} relative w-full overflow-hidden bg-[#fff8f3] text-[#180d2e]`}
    >
      <div className="grid w-full grid-cols-1 lg:min-h-[500px] lg:grid-cols-[1.04fr_1fr]">
        {/* Left: full-width strip with content aligned to 1300px */}
        <div
          className="relative flex w-full items-center justify-center bg-[#fff8f3] bg-cover bg-center px-5 py-14 sm:px-8 lg:justify-end lg:px-10 lg:py-12"
          style={{ backgroundImage: "url('/Images/cloud/1.png')" }}
        >
          <div className="relative z-10 w-full max-w-[650px] lg:pr-6">
            <div className="mb-4 flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="h-[2.5px] w-7 rounded-full bg-[#e8197d]"
              />
              <span
                className={`${FONT_POPPINS} text-[10.5px] font-bold uppercase tracking-[0.22em] text-[#e8197d]`}
              >
                Mobile &middot; Phone &amp; SIM
              </span>
            </div>

            <h1
              id="ps-hero-heading"
              className={`${FONT_POPPINS} text-[40px] font-extrabold leading-[1.06] tracking-[-0.03em] text-[#180d2e] sm:text-[48px] lg:text-[52px]`}
            >
              A new phone?
              <br />
              Count the
              <br />
              <span className="relative inline-block bg-gradient-to-r from-[#e8197d] to-[#a3237d] bg-clip-text pr-[0.06em] text-transparent">
                whole cost
                <span
                  aria-hidden="true"
                  className="absolute bottom-[2px] left-0 -z-10 h-[11px] w-full bg-[#fcd34d]/80"
                />
              </span>
            </h1>

            <p className="mt-5 max-w-[420px] text-[14px] font-normal leading-[1.6] text-[#5e5873] sm:text-[14.5px]">
              The phone, the plan and the full term &mdash; add them up before
              you decide. Explore your options, or keep your phone with a
              SIM-only plan.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                href="#total-cost"
                className={`${FONT_POPPINS} inline-flex h-[42px] items-center gap-2 rounded-[10px] bg-gradient-to-r from-[#f0168a] via-[#e0127c] to-[#cc1070] px-5 text-[13px] font-semibold text-white shadow-[0_10px_24px_rgba(232,25,125,0.34)] transition hover:brightness-110 ${FOCUS_RING}`}
              >
                <span>Work out the total cost</span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-3.5 w-3.5 shrink-0"
                  aria-hidden="true"
                >
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </Link>
              <Link
                href="#options"
                className={`${FONT_POPPINS} inline-flex h-[42px] items-center rounded-[10px] border border-[#22103d]/65 bg-white px-5 text-[13px] font-semibold text-[#22103d] transition hover:bg-[#fcf9ff] ${FOCUS_RING}`}
              >
                See your options
              </Link>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-2">
              {pills.map((p) => (
                <Link
                  key={p.label}
                  href="#checklist"
                  className={`inline-flex items-center gap-1.5 rounded-full border border-[#e6e0f0] bg-white px-3 py-1.5 text-[10.5px] font-medium text-[#5e5873] transition hover:border-[#d3c8e6] ${FOCUS_RING}`}
                >
                  <Icon
                    name={p.icon}
                    className="h-3 w-3 shrink-0 text-[#e8197d]"
                  />
                  <span>{p.label}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Right: full-bleed photo to right edge */}
        <div
          className="relative min-h-[430px] w-full bg-[#5b3a6e] bg-cover bg-center lg:min-h-0"
          style={{
            backgroundImage: "url('/Images/footer-phone-sim-plans/1.png')",
          }}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#1B2A6B]/30 via-[#5B2FB8]/25 to-[#A3237D]/30"
          />

          {/* Sticker badge */}
          <div
            aria-hidden="true"
            className="absolute right-4 top-4 z-20 flex h-[88px] w-[88px] rotate-[12deg] items-center justify-center rounded-full border-[1.5px] border-dashed border-[#180d2e]/70 bg-[#fcd34d] p-2 text-center shadow-[0_12px_28px_rgba(20,10,60,0.28)] sm:right-6 sm:top-5 sm:h-[98px] sm:w-[98px]"
          >
            <span
              className={`${FONT_POPPINS} text-[9.5px] font-extrabold uppercase leading-[1.2] tracking-[0.04em] text-[#180d2e]`}
            >
              Compare
              <br />
              the whole
              <br />
              cost
            </span>
          </div>

          {/* Equation card */}
          <div className="absolute left-1/2 top-[48%] z-20 w-[92%] max-w-[430px] -translate-x-1/2 -translate-y-1/2 rounded-[18px] bg-white px-4 py-4 shadow-[0_22px_50px_rgba(20,10,60,0.34)] lg:left-[44%]">
            <div className="flex items-start justify-between gap-1">
              {equation.map((e) => (
                <div key={e.label} className="flex items-start gap-1">
                  <div className="flex flex-col items-center">
                    <span
                      className={`flex h-[46px] w-[46px] items-center justify-center rounded-[12px] text-white shadow-sm ${e.color}`}
                    >
                      <Icon name={e.icon} className="h-5 w-5" />
                    </span>
                    <span
                      className={`${FONT_POPPINS} mt-1.5 text-[8px] font-bold uppercase tracking-[0.08em] text-[#6a6682]`}
                    >
                      {e.label}
                    </span>
                  </div>
                  <span className="mt-3 px-1 text-[14px] font-bold text-[#8d88a5]">
                    {e.operator}
                  </span>
                </div>
              ))}
              <div className="flex flex-col items-center">
                <span
                  className={`${FONT_POPPINS} flex h-[46px] w-[72px] items-center justify-center rounded-[12px] bg-[#180a2b] text-[11px] font-extrabold tracking-[0.08em] text-white`}
                >
                  TOTAL
                </span>
                <span
                  className={`${FONT_POPPINS} mt-1.5 text-[8px] font-bold uppercase tracking-[0.08em] text-[#6a6682]`}
                >
                  What you pay
                </span>
              </div>
            </div>
          </div>

          {/* Before you sign card */}
          <div className="absolute bottom-4 right-4 z-20 w-[212px] rounded-[16px] border border-white/30 bg-white/15 p-4 text-white shadow-[0_16px_40px_rgba(20,10,60,0.3)] backdrop-blur-md sm:bottom-5 sm:right-6">
            <h2
              className={`${FONT_POPPINS} text-[12px] font-bold leading-snug text-white`}
            >
              Before you sign
            </h2>
            <ul className="mt-2.5 space-y-1.5">
              {checklist.map((c) => (
                <li
                  key={c}
                  className="flex items-center gap-2 text-[10px] leading-snug text-white/90"
                >
                  <Icon name="check" className="h-3 w-3 shrink-0" />
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
