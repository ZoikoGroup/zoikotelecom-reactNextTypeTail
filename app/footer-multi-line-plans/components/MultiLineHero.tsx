import Image from "next/image";
import { Inter, Poppins } from "next/font/google";
import { ChevronRight, Lock, Users } from "lucide-react";

const poppins = Poppins({ subsets: ["latin"], weight: ["600", "700"] });
const inter = Inter({ subsets: ["latin"] });

const LINES = [
  {
    id: 1,
    note: "Keeps their number",
    height: "lg:h-[calc(178*var(--u))]",
    border: "from-[#e5147d] via-[#e5147d]/30 to-white/15",
    dot: "bg-[#e5147d]",
  },
  {
    id: 2,
    note: "New number",
    height: "lg:h-[calc(151*var(--u))]",
    border: "from-[#3b7bff] via-[#3b7bff]/30 to-white/15",
    dot: "bg-[#3b7bff]",
  },
  {
    id: 3,
    note: "eSIM",
    height: "lg:h-[calc(167*var(--u))]",
    border: "from-[#8b4dff] via-[#8b4dff]/30 to-white/15",
    dot: "bg-[#7c3fe4]",
  },
  {
    id: 4,
    note: "Heavy data use",
    height: "lg:h-[calc(140*var(--u))]",
    border: "from-[#ffb84d] via-[#ffb84d]/30 to-white/15",
    dot: "bg-[#ffb84d]",
  },
] as const;

const CHIPS = [
  { label: "Several lines", Icon: Users },
  { label: "No account details here", Icon: Lock },
] as const;

const NODES = [
  [8, 22],
  [30, 120],
  [4, 205],
  [52, 300],
  [16, 392],
  [120, 345],
  [205, 18],
  [255, 62],
  [342, 28],
  [392, 190],
  [455, 52],
  [520, 12],
  [598, 70],
  [668, 28],
  [722, 118],
  [650, 190],
  [708, 262],
  [612, 335],
  [694, 388],
  [530, 396],
  [300, 210],
  [170, 190],
] as const;

const EDGES = [
  [0, 1],
  [1, 2],
  [2, 3],
  [3, 4],
  [3, 5],
  [4, 5],
  [1, 21],
  [21, 20],
  [6, 7],
  [7, 8],
  [8, 10],
  [10, 11],
  [11, 12],
  [12, 13],
  [13, 14],
  [12, 15],
  [14, 15],
  [15, 16],
  [16, 17],
  [17, 18],
  [17, 19],
  [20, 9],
  [9, 10],
] as const;

const FOCUS =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8ff0d0]";

export default function MultiLineHero() {
  return (
    <section
      className={`${inter.className} relative w-full overflow-hidden bg-[#08191c] text-white [container-type:inline-size]`}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_65%_85%_at_90%_0%,rgba(16,92,70,0.75),transparent_70%),radial-gradient(ellipse_55%_80%_at_0%_100%,rgba(52,36,98,0.9),transparent_72%)]"
      />
      <svg
        aria-hidden="true"
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 730 410"
        preserveAspectRatio="xMidYMid slice"
      >
        <g stroke="#7fb8c4" strokeOpacity="0.12" strokeWidth="0.5">
          {EDGES.map(([a, b]) => (
            <line
              key={`${a}-${b}`}
              x1={NODES[a][0]}
              y1={NODES[a][1]}
              x2={NODES[b][0]}
              y2={NODES[b][1]}
            />
          ))}
        </g>
        <g fill="#8fc9d1" fillOpacity="0.35">
          {NODES.map(([x, y]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r="1.2" />
          ))}
        </g>
      </svg>

      <div className="relative mx-auto w-full max-w-[730px] px-5 py-10 [--u:1px] lg:w-[calc(730*var(--u))] lg:max-w-none lg:px-0 lg:pb-[calc(15*var(--u))] lg:pl-[calc(59*var(--u))] lg:pt-0 lg:[--u:min(0.136986cqw,2px)]">
        {/* Header */}
        <div className="flex flex-col gap-6 lg:h-[calc(205*var(--u))] lg:flex-row lg:items-start lg:gap-0">
          <div className="lg:w-[calc(355*var(--u))] lg:shrink-0 lg:pt-[calc(40*var(--u))]">
            <p className="inline-flex h-[max(26px,calc(18*var(--u)))] items-center rounded-full border-[length:calc(0.7*var(--u))] border-[#8ff0d0]/30 bg-[#8ff0d0]/10 px-[calc(8*var(--u))] text-[length:max(11px,calc(6.6*var(--u)))] font-bold uppercase leading-none tracking-[0.07em] text-[#8ff0d0] lg:h-[calc(18*var(--u))] lg:text-[length:calc(6.6*var(--u))]">
              Mobile · More than one line
            </p>
            <h1
              className={`${poppins.className} mt-4 text-[clamp(32px,10cqw,52px)] font-bold leading-none tracking-[-0.022em] lg:mt-[calc(11*var(--u))] lg:whitespace-nowrap lg:text-[length:calc(40*var(--u))] lg:leading-[calc(40*var(--u))]`}
            >
              Everyone <br className="hidden lg:block" />
              connected, <span className="text-[#8ff0d0]">each</span>{" "}
              <br className="hidden lg:block" />
              <span className="text-[#8ff0d0]">line their own</span>
            </h1>
          </div>

          <div className="lg:w-[calc(300*var(--u))] lg:pt-[calc(78*var(--u))]">
            <p className="text-[15px] leading-[1.45] text-[#c3cfd1] lg:text-[length:calc(10.4*var(--u))] lg:leading-[calc(15*var(--u))]">
              Explore options for more than one mobile connection — for{" "}
              <br className="hidden lg:block" />a household, a group or a
              business. We’ll confirm which <br className="hidden lg:block" />
              options are available.
            </p>

            <nav
              aria-label="Multi-line options"
              className="mt-5 flex flex-wrap gap-[max(10px,calc(6*var(--u)))] lg:mt-[calc(12*var(--u))] lg:flex-nowrap lg:gap-[calc(6*var(--u))]"
            >
              <a
                href="#"
                className={`${FOCUS} flex h-11 items-center justify-center gap-[calc(7*var(--u))] whitespace-nowrap rounded-[max(8px,calc(6*var(--u)))] bg-gradient-to-r from-[#ee1585] to-[#c8106c] px-5 text-sm font-semibold shadow-[0_calc(5*var(--u))_calc(14*var(--u))_rgba(229,20,125,0.28)] transition hover:brightness-110 lg:h-[calc(28*var(--u))] lg:w-[calc(103*var(--u))] lg:px-0 lg:text-[length:calc(8.6*var(--u))]`}
              >
                Find your route
                <ChevronRight className="h-[max(14px,calc(9*var(--u)))] w-[max(14px,calc(9*var(--u)))]" />
              </a>
              <a
                href="#"
                className={`${FOCUS} flex h-11 items-center justify-center whitespace-nowrap rounded-[max(8px,calc(6*var(--u)))] border-[length:max(1px,calc(0.7*var(--u)))] border-white/60 bg-white/[0.03] px-5 text-sm font-semibold transition hover:bg-white/10 lg:h-[calc(28*var(--u))] lg:w-[calc(88*var(--u))] lg:px-0 lg:text-[length:calc(8.6*var(--u))]`}
              >
                Plan your lines
              </a>
            </nav>

            <ul className="mt-4 flex flex-wrap gap-[calc(6*var(--u))] lg:mt-[calc(12*var(--u))] lg:flex-nowrap">
              {CHIPS.map(({ label, Icon }) => (
                <li
                  key={label}
                  className="flex h-7 items-center gap-[calc(5*var(--u))] whitespace-nowrap rounded-full border-[length:calc(0.7*var(--u))] border-white/20 bg-white/[0.06] px-[calc(8*var(--u))] text-xs font-semibold text-[#dbe5e6] lg:h-[calc(18*var(--u))] lg:text-[length:calc(7.1*var(--u))]"
                >
                  <Icon className="h-[max(12px,calc(8*var(--u)))] w-[max(12px,calc(8*var(--u)))] text-[#8ff0d0]" />
                  {label}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div
          aria-hidden="true"
          className="mt-8 h-[1.5px] bg-[linear-gradient(90deg,#e5147d_0%,#8b4dff_25%,#3b7bff_45%,#8b4dff_65%,#ffb84d_82%,#8ff0d0_100%)] lg:ml-[calc(36*var(--u))] lg:mt-0 lg:h-[calc(1.5*var(--u))] lg:w-[calc(515*var(--u))]"
        />

        {/* Cards */}
        <div className="mt-5 flex flex-wrap items-end gap-[10px] lg:mt-[calc(10.5*var(--u))] lg:h-[calc(178*var(--u))] lg:flex-nowrap lg:gap-[calc(10*var(--u))]">
          {LINES.map((line) => (
            <article
              key={line.id}
              className={`${line.height} ${line.border} h-[240px] basis-[calc(50%-5px)] rounded-[calc(12*var(--u))] bg-gradient-to-br p-[max(1px,calc(0.8*var(--u)))] shadow-[0_calc(8*var(--u))_calc(18*var(--u))_rgba(0,0,0,0.35)] sm:basis-[calc(25%-7.5px)] lg:w-[calc(110*var(--u))] lg:shrink-0 lg:basis-auto`}
            >
              <div className="relative h-full w-full overflow-hidden rounded-[calc(11.2*var(--u))] bg-[#1b2528]">
                <Image
                  src={`/Images/footer-multi-line-plans/${line.id}.png`}
                  alt={`Person using line ${line.id}`}
                  fill
                  sizes="(min-width: 1024px) 15vw, 50vw"
                  className="object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#071215]/95 via-[#071215]/20 via-40% to-transparent" />
                <span className="absolute right-[max(8px,calc(7*var(--u)))] top-[max(8px,calc(8*var(--u)))] flex h-[max(22px,calc(15*var(--u)))] w-[max(40px,calc(28*var(--u)))] items-center justify-center rounded-full border-[length:calc(0.6*var(--u))] border-white/20 bg-[#0b181b]/70 text-[length:max(10px,calc(6.4*var(--u)))] font-bold backdrop-blur-sm">
                  SIM {line.id}
                </span>
                <div className="absolute bottom-[max(10px,calc(9*var(--u)))] left-[max(10px,calc(9*var(--u)))] right-1 flex items-center gap-[max(7px,calc(5*var(--u)))]">
                  <span
                    className={`${line.dot} ${poppins.className} flex h-[max(26px,calc(22*var(--u)))] w-[max(26px,calc(22*var(--u)))] shrink-0 items-center justify-center rounded-full text-[length:max(11px,calc(8*var(--u)))] font-bold`}
                  >
                    {line.id}
                  </span>
                  <div className="min-w-0">
                    <h2
                      className={`${poppins.className} text-[length:max(13px,calc(8.6*var(--u)))] font-bold leading-[1.3]`}
                    >
                      Line {line.id}
                    </h2>
                    <p className="text-[length:max(11px,calc(7*var(--u)))] leading-[1.35] text-[#c3cdd0] lg:whitespace-nowrap lg:text-[length:calc(7*var(--u))]">
                      {line.note}
                    </p>
                  </div>
                </div>
              </div>
            </article>
          ))}

          {/* Summary panel */}
          <aside className="w-full rounded-[calc(12*var(--u))] bg-white p-5 text-[#15153a] shadow-[0_calc(10*var(--u))_calc(24*var(--u))_rgba(0,0,0,0.3)] lg:mb-[calc(26*var(--u))] lg:h-[calc(124*var(--u))] lg:w-[calc(141*var(--u))] lg:shrink-0 lg:px-[calc(12*var(--u))] lg:pb-0 lg:pt-[calc(12*var(--u))]">
            <div aria-hidden="true" className="flex">
              {LINES.map((line) => (
                <span
                  key={line.id}
                  className={`${line.dot} -ml-[calc(3*var(--u))] h-[calc(17*var(--u))] w-[calc(17*var(--u))] rounded-full border-[length:calc(1.2*var(--u))] border-white first:ml-0`}
                />
              ))}
            </div>
            <p className="mt-3 text-[11px] font-bold uppercase leading-[calc(10*var(--u))] tracking-[0.08em] text-[#12b898] lg:mt-[calc(10*var(--u))] lg:text-[length:calc(6.3*var(--u))]">
              One conversation
            </p>
            <h2
              className={`${poppins.className} mt-2 text-lg font-bold leading-[1.35] tracking-[-0.01em] lg:mt-[calc(5*var(--u))] lg:whitespace-nowrap lg:text-[length:calc(11*var(--u))] lg:leading-[calc(15*var(--u))]`}
            >
              Several lines,
              <br />
              planned together
            </h2>
            <p className="mt-2 text-[13px] leading-[1.5] text-[#626579] lg:mt-[calc(5*var(--u))] lg:whitespace-nowrap lg:text-[length:calc(7.4*var(--u))] lg:leading-[calc(11*var(--u))]">
              Separate or shared allowances — <br className="hidden lg:block" />
              we’ll confirm what’s available.
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}
