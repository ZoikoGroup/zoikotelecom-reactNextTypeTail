import Image from "next/image";
import { Inter, Poppins, Roboto_Slab } from "next/font/google";
import { ChevronRight } from "lucide-react";
import { FaPlane } from "react-icons/fa6";

const poppins = Poppins({ subsets: ["latin"], weight: ["600", "700"] });
const inter = Inter({ subsets: ["latin"] });
const slab = Roboto_Slab({ subsets: ["latin"], weight: "700" });

const TILES = ["A", "B", "R", "O", "A", "D"] as const;

const DETAILS = [
  { label: "Passenger", value: "Your phone" },
  { label: "Check", value: "Your plan’s roaming" },
  { label: "Watch for", value: "Ships & planes" },
  { label: "Baggage", value: "Data roaming setting" },
] as const;

const BARS = [
  2, 1, 1, 3, 1, 2, 2, 1, 3, 1, 1, 2, 1, 3, 2, 1, 1, 2, 3, 1, 2, 1, 1, 3, 1, 2,
  2, 1, 3, 1, 2,
] as const;

const BAR_TOTAL = BARS.reduce<number>((sum, width) => sum + width + 1, -1);

const FOCUS =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ffd27a]";

const SMALL_LABEL =
  "text-[10px] font-bold uppercase tracking-[0.14em] text-[#5d6280] lg:text-[length:calc(4.5*var(--u))] lg:leading-[calc(7*var(--u))]";

export default function RoamingHero() {
  return (
    <section
      className={`${inter.className} w-full overflow-hidden bg-[#f4f5fa] [container-type:inline-size]`}
    >
      <div className="[--u:1px] lg:[--u:min(0.174825cqw,2.6px)]">
        {/* Hero */}
        <div className="relative bg-[#1b2447] px-5 pb-24 pt-10 text-center text-white lg:h-[calc(241*var(--u))] lg:px-0 lg:pb-0 lg:pt-[calc(31*var(--u))]">
          <Image
            src="/Images/footer-roaming-internationals/1.png"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-[#152048]/80 via-[#17214a]/75 to-[#1b2650]/85"
          />

          <div className="relative flex flex-col items-center">
            <div
              role="img"
              aria-label="Abroad"
              className="flex gap-[max(4px,calc(3.2*var(--u)))] lg:gap-[calc(3.2*var(--u))]"
            >
              {TILES.map((letter, index) => (
                <span
                  key={index}
                  aria-hidden="true"
                  className={`${slab.className} relative flex h-[max(26px,calc(17*var(--u)))] w-[max(20px,calc(13*var(--u)))] items-center justify-center rounded-[calc(2*var(--u))] bg-[#0c1440] text-[length:max(12px,calc(7.5*var(--u)))] text-[#ffe0a3] shadow-[0_calc(2*var(--u))_calc(4*var(--u))_rgba(0,0,0,0.3)] after:absolute after:inset-x-0 after:top-1/2 after:h-px after:bg-black/40 lg:h-[calc(17*var(--u))] lg:w-[calc(13*var(--u))] lg:text-[length:calc(7.5*var(--u))]`}
                >
                  {letter}
                </span>
              ))}
            </div>

            <h1
              className={`${poppins.className} mt-4 text-[clamp(32px,10cqw,56px)] font-bold leading-[1.05] tracking-[-0.015em] lg:mt-[calc(8.5*var(--u))] lg:text-[length:calc(29*var(--u))] lg:leading-[calc(29*var(--u))]`}
            >
              Roaming &amp;
              <span className="block text-[#ffd488]">International</span>
            </h1>

            <p className="mt-4 max-w-md text-[15px] leading-[1.5] text-[#d3d6e4] lg:mt-[calc(5*var(--u))] lg:max-w-none lg:text-[length:calc(7.7*var(--u))] lg:leading-[calc(11.5*var(--u))]">
              Using your phone abroad, calling other countries from the UK, and
              keeping <br className="hidden lg:block" />
              your bill under control — check before you go.
            </p>

            <nav
              aria-label="Roaming options"
              className="mt-6 flex flex-wrap justify-center gap-3 lg:mt-[calc(10*var(--u))] lg:gap-[calc(4.5*var(--u))]"
            >
              <a
                href="#"
                className={`${FOCUS} ${poppins.className} flex h-11 items-center justify-center gap-[calc(5*var(--u))] whitespace-nowrap rounded-[max(8px,calc(4.5*var(--u)))] bg-gradient-to-r from-[#ee1585] to-[#cc0f70] px-5 text-sm font-semibold shadow-[0_calc(4*var(--u))_calc(10*var(--u))_rgba(229,20,125,0.35)] transition hover:brightness-110 lg:h-[calc(21*var(--u))] lg:w-[calc(93*var(--u))] lg:px-0 lg:text-[length:calc(6.4*var(--u))]`}
              >
                Check a destination
                <ChevronRight className="h-[max(14px,calc(7*var(--u)))] w-[max(14px,calc(7*var(--u)))]" />
              </a>
              <a
                href="#"
                className={`${FOCUS} ${poppins.className} flex h-11 items-center justify-center whitespace-nowrap rounded-[max(8px,calc(4.5*var(--u)))] border-[length:max(1px,calc(0.7*var(--u)))] border-white/80 px-5 text-sm font-semibold transition hover:bg-white/10 lg:h-[calc(21*var(--u))] lg:w-[calc(70*var(--u))] lg:px-0 lg:text-[length:calc(6.4*var(--u))]`}
              >
                Avoid bill shock
              </a>
            </nav>
          </div>
        </div>

        {/* Boarding pass */}
        <div className="relative px-4 pb-8 lg:px-0 lg:pb-[calc(25*var(--u))]">
          <div className="relative mx-auto -mt-14 flex max-w-xl flex-col rounded-[calc(10*var(--u))] bg-white text-[#0c1440] shadow-[0_calc(10*var(--u))_calc(24*var(--u))_rgba(20,28,70,0.18)] lg:-mt-[calc(50*var(--u))] lg:h-[calc(97*var(--u))] lg:w-[calc(446*var(--u))] lg:max-w-none lg:flex-row">
            <div className="px-5 py-5 lg:w-[calc(344*var(--u))] lg:shrink-0 lg:px-[calc(14*var(--u))] lg:pb-0 lg:pt-[calc(11.5*var(--u))]">
              <div className="relative flex items-start justify-between lg:h-[calc(48.5*var(--u))]">
                <div>
                  <p className={SMALL_LABEL}>From</p>
                  <p
                    className={`${poppins.className} text-3xl font-bold leading-tight lg:text-[length:calc(21*var(--u))] lg:leading-[calc(23*var(--u))]`}
                  >
                    UK
                  </p>
                  <p className="text-[11px] text-[#74788f] lg:text-[length:calc(5.2*var(--u))] lg:leading-[calc(8*var(--u))]">
                    Your home network
                  </p>
                </div>

                <svg
                  aria-hidden="true"
                  viewBox="0 0 162 34"
                  className="absolute left-[calc(52*var(--u))] top-0 hidden h-[calc(34*var(--u))] w-[calc(162*var(--u))] lg:block"
                >
                  <path
                    d="M10 28 Q81 -6 152 28"
                    fill="none"
                    stroke="#4a6fd4"
                    strokeWidth="1"
                    strokeDasharray="2.5 2.5"
                  />
                  <circle cx="10" cy="28" r="2.8" fill="#0c1440" />
                  <circle cx="152" cy="28" r="2.8" fill="#e5147d" />
                  <FaPlane x="72" y="2" size="18" color="#0c1440" />
                </svg>
                <FaPlane
                  aria-hidden="true"
                  className="self-center text-xl lg:hidden"
                />

                <div className="text-right">
                  <p className={SMALL_LABEL}>To</p>
                  <p
                    className={`${poppins.className} text-3xl font-bold leading-tight lg:text-[length:calc(21*var(--u))] lg:leading-[calc(23*var(--u))]`}
                  >
                    ABROAD
                  </p>
                  <p className="text-[11px] text-[#74788f] lg:text-[length:calc(5.2*var(--u))] lg:leading-[calc(8*var(--u))]">
                    Wherever you’re going
                  </p>
                </div>
              </div>

              <dl className="mt-4 grid grid-cols-2 gap-y-3 border-t border-[#e6e8f0] pt-4 lg:mt-0 lg:grid-cols-4 lg:gap-0 lg:pt-[calc(7*var(--u))]">
                {DETAILS.map(({ label, value }) => (
                  <div key={label}>
                    <dt className={SMALL_LABEL}>{label}</dt>
                    <dd
                      className={`${poppins.className} text-[13px] font-semibold lg:mt-[calc(1*var(--u))] lg:whitespace-nowrap lg:text-[length:calc(6.1*var(--u))] lg:leading-[calc(9*var(--u))]`}
                    >
                      {value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Stub */}
            <aside className="relative border-t border-dashed border-[#d5d8e4] px-5 py-5 lg:w-[calc(102*var(--u))] lg:border-l lg:border-t-0 lg:px-[calc(10.5*var(--u))] lg:pb-0 lg:pt-[calc(12.5*var(--u))]">
              <span
                aria-hidden="true"
                className="absolute -left-[calc(7*var(--u))] -top-[calc(7*var(--u))] hidden h-[calc(14*var(--u))] w-[calc(14*var(--u))] rounded-full bg-[#eef0f6] lg:block"
              />
              <span
                aria-hidden="true"
                className="absolute -bottom-[calc(7*var(--u))] -left-[calc(7*var(--u))] hidden h-[calc(14*var(--u))] w-[calc(14*var(--u))] rounded-full bg-[#eef0f6] lg:block"
              />
              <p className="text-[10px] font-bold uppercase leading-[1.6] tracking-[0.1em] text-[#e5147d] lg:text-[length:calc(4.6*var(--u))]">
                Boarding note
              </p>
              <h2
                className={`${poppins.className} mt-1 text-base font-bold leading-[1.35] lg:mt-[calc(1*var(--u))] lg:whitespace-nowrap lg:text-[length:calc(8.3*var(--u))] lg:leading-[calc(11.8*var(--u))]`}
              >
                Rates depend on <br className="hidden lg:block" />
                your plan and <br className="hidden lg:block" />
                destination
              </h2>
              <svg
                aria-hidden="true"
                viewBox={`0 0 ${BAR_TOTAL} 24`}
                preserveAspectRatio="none"
                className="mt-3 h-8 w-full fill-[#0c1440] lg:mt-[calc(6*var(--u))] lg:h-[calc(23*var(--u))] lg:w-[calc(80*var(--u))]"
              >
                {BARS.map((width, index) => (
                  <rect
                    key={index}
                    x={BARS.slice(0, index).reduce<number>(
                      (sum, value) => sum + value + 1,
                      0,
                    )}
                    width={width}
                    height="24"
                  />
                ))}
              </svg>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}
