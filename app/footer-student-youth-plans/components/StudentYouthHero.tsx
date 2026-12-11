import Image from "next/image";
import { Comic_Neue, Inter, Poppins } from "next/font/google";
import { ChevronRight, Info } from "lucide-react";

const poppins = Poppins({ subsets: ["latin"], weight: ["600", "700", "800"] });
const inter = Inter({ subsets: ["latin"] });
const comic = Comic_Neue({ subsets: ["latin"], weight: "700" });

// Positions are in design units, relative to the 262 x 272 collage area
const PHOTOS = [
  {
    id: 1,
    caption: "study time",
    alt: "Tablet glowing on a dark desk",
    card: "left-[calc(9.5*var(--u))] top-[calc(26*var(--u))] h-[calc(124*var(--u))] w-[calc(109*var(--u))] -rotate-6",
    photo: "h-[calc(96*var(--u))]",
    tape: "-rotate-6",
  },
  {
    id: 2,
    caption: "with friends",
    alt: "Child writing at a table with friends",
    card: "left-[calc(112*var(--u))] top-[calc(57.5*var(--u))] h-[calc(112*var(--u))] w-[calc(110*var(--u))] rotate-[4deg]",
    photo: "h-[calc(88*var(--u))]",
    tape: "-rotate-1",
  },
  {
    id: 3,
    caption: "on the go",
    alt: "Hand writing in a notebook beside a coffee cup",
    card: "left-[calc(32*var(--u))] top-[calc(150*var(--u))] h-[calc(106*var(--u))] w-[calc(108*var(--u))] rotate-[3.5deg]",
    photo: "h-[calc(81*var(--u))]",
    tape: "-rotate-3",
  },
] as const;

const WAVES = [70, 82, 94, 106, 118, 130, 142, 154, 166, 178] as const;

const BUTTON = `${poppins.className} flex h-11 items-center justify-center gap-[calc(5*var(--u))] whitespace-nowrap rounded-[calc(6*var(--u))] border-[length:max(1.5px,calc(1*var(--u)))] border-[#1c1045] px-5 text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1c1045] lg:h-[calc(21*var(--u))] lg:px-0 lg:text-[length:calc(6.4*var(--u))]`;

export default function StudentYouthHero() {
  return (
    <section
      className={`${inter.className} relative w-full overflow-hidden bg-[linear-gradient(180deg,#fcfcff_0%,#e6e2fb_22%,#cbb4ee_48%,#e18bd3_72%,#fc3da3_100%)] text-[#1c1045] [container-type:inline-size]`}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 555 272"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full"
      >
        {WAVES.map((y) => (
          <path
            key={y}
            d={`M0 ${y} C90 ${y - 22} 180 ${y + 24} 290 ${y + 4} S470 ${y - 20} 555 ${y + 6}`}
            fill="none"
            stroke="#ffffff"
            strokeOpacity="0.22"
            strokeWidth="0.5"
          />
        ))}
      </svg>

      <div className="relative mx-auto flex max-w-xl flex-col items-center gap-8 px-5 py-10 [--u:1px] lg:h-[calc(272*var(--u))] lg:w-[calc(555*var(--u))] lg:max-w-none lg:flex-row lg:items-start lg:gap-0 lg:p-0 lg:[--u:min(0.18018cqw,2.8px)]">
        {/* Content */}
        <div className="w-full lg:w-[calc(278*var(--u))] lg:shrink-0 lg:pl-[calc(28*var(--u))] lg:pt-[calc(50*var(--u))]">
          <p
            className={`${poppins.className} inline-flex h-6 -rotate-2 items-center rounded-[calc(2.5*var(--u))] bg-[#7c3fe4] px-[calc(5*var(--u))] text-[11px] font-bold uppercase tracking-[0.08em] text-white lg:flex lg:h-[calc(13*var(--u))] lg:w-[calc(65*var(--u))] lg:justify-center lg:px-0 lg:text-[length:calc(5*var(--u))]`}
          >
            Student &amp; Youth
          </p>

          <h1
            className={`${poppins.className} mt-4 text-[clamp(36px,11cqw,56px)] font-extrabold leading-[1.02] tracking-[-0.02em] lg:mt-[calc(7*var(--u))] lg:whitespace-nowrap lg:text-[length:calc(31*var(--u))] lg:leading-[calc(31*var(--u))]`}
          >
            Student &amp;
            <br />
            <span className="relative isolate inline-block">
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-[0.02em] -z-10 h-[0.4em] bg-[#ff8cc8]"
              />
              &nbsp;Youth
            </span>{" "}
            Plans
          </h1>

          <p className="mt-4 text-[15px] leading-[1.55] text-[#3d3560] lg:mt-[calc(5*var(--u))] lg:whitespace-nowrap lg:text-[length:calc(7.35*var(--u))] lg:leading-[calc(11.8*var(--u))]">
            Understand your options before choosing a plan — whether{" "}
            <br className="hidden lg:block" />
            you’re a student, a young person, or buying for someone.
          </p>

          <div className="mt-4 flex items-start gap-[max(8px,calc(5*var(--u)))] rounded-[calc(8*var(--u))] bg-white p-3 shadow-[0_calc(4*var(--u))_calc(10*var(--u))_rgba(60,20,110,0.12)] lg:mt-[calc(5*var(--u))] lg:h-[calc(29*var(--u))] lg:w-[calc(216*var(--u))] lg:items-center lg:gap-[calc(5*var(--u))] lg:px-[calc(8*var(--u))] lg:py-0">
            <Info className="h-[max(16px,calc(8.5*var(--u)))] w-[max(16px,calc(8.5*var(--u)))] shrink-0 text-[#f5068c]" />
            <p className="text-[13px] leading-[1.45] text-[#2c2352] lg:whitespace-nowrap lg:text-[length:calc(6.1*var(--u))] lg:leading-[calc(8.5*var(--u))]">
              We don’t currently have verified student or youth offers to show.{" "}
              <br className="hidden lg:block" />
              Our standard mobile plans are available to everyone who’s
              eligible.
            </p>
          </div>

          <nav
            aria-label="Student and youth options"
            className="mt-5 flex flex-wrap gap-3 lg:mt-[calc(5*var(--u))] lg:gap-[calc(5*var(--u))]"
          >
            <a
              href="#"
              className={`${BUTTON} bg-[#ff0090] text-white shadow-[0_calc(3*var(--u))_calc(8*var(--u))_rgba(255,0,144,0.3)] hover:brightness-110 lg:w-[calc(86*var(--u))]`}
            >
              View mobile plans
              <ChevronRight className="h-[max(14px,calc(7*var(--u)))] w-[max(14px,calc(7*var(--u)))]" />
            </a>
            <a
              href="#"
              className={`${BUTTON} bg-white hover:bg-[#f1ecff] lg:w-[calc(73*var(--u))]`}
            >
              Contact support
            </a>
          </nav>
        </div>

        {/* Collage */}
        <div className="w-full max-w-md [container-type:inline-size] lg:w-[calc(262*var(--u))] lg:max-w-none lg:shrink-0">
          <div className="relative h-[calc(272*var(--u))] w-full [--u:0.381679cqw]">
            {PHOTOS.map((item) => (
              <figure
                key={item.id}
                className={`${item.card} absolute bg-white p-[calc(6*var(--u))] shadow-[0_calc(7*var(--u))_calc(16*var(--u))_rgba(40,10,80,0.22)]`}
              >
                <span
                  aria-hidden="true"
                  className={`${item.tape} absolute left-1/2 top-[calc(-7*var(--u))] z-10 h-[calc(13*var(--u))] w-[calc(36*var(--u))] -translate-x-1/2 bg-[#ffcf80]/80`}
                />
                <div
                  className={`${item.photo} relative w-full overflow-hidden`}
                >
                  <Image
                    src={`/Images/footer-student-youth-plans/${item.id}.jpg`}
                    alt={item.alt}
                    fill
                    sizes="(min-width: 1024px) 20vw, 45vw"
                    className="object-cover"
                  />
                </div>
                <figcaption
                  className={`${comic.className} mt-[calc(3*var(--u))] text-center text-[length:calc(8.5*var(--u))] leading-[calc(11*var(--u))]`}
                >
                  {item.caption}
                </figcaption>
              </figure>
            ))}

            {/* Speech bubble */}
            <div className="absolute left-[calc(137*var(--u))] top-[calc(14*var(--u))] flex h-[calc(28*var(--u))] w-[calc(85*var(--u))] items-center rounded-[calc(10*var(--u))] border-[length:calc(1.2*var(--u))] border-[#1c1045] bg-white pl-[calc(7*var(--u))]">
              <p
                className={`${poppins.className} whitespace-nowrap text-[length:calc(5.6*var(--u))] font-semibold leading-[calc(8*var(--u))]`}
              >
                No special offers yet —
                <br />
                we’ll tell you straight.
              </p>
              <svg
                aria-hidden="true"
                viewBox="0 0 12 9"
                className="absolute left-[calc(15*var(--u))] top-full h-[calc(9*var(--u))] w-[calc(12*var(--u))]"
              >
                <path
                  d="M0 0 L2 8 L11 0"
                  fill="#fff"
                  stroke="#1c1045"
                  strokeWidth="1.2"
                />
              </svg>
            </div>

            {/* Dashed arrow */}
            <svg
              aria-hidden="true"
              viewBox="0 0 38 46"
              className="absolute left-[calc(217*var(--u))] top-[calc(120*var(--u))] h-[calc(46*var(--u))] w-[calc(38*var(--u))]"
              fill="none"
              stroke="#1c1045"
              strokeWidth="1.3"
              strokeLinecap="round"
            >
              <path d="M2 5 C25 3 36 18 31 41" strokeDasharray="3 3" />
              <path d="M27 38 L31 43 L35 37" />
            </svg>

            <a
              href="#"
              className={`${poppins.className} absolute left-[calc(195*var(--u))] top-[calc(164*var(--u))] flex h-[calc(53*var(--u))] w-[calc(53*var(--u))] items-center justify-center rounded-full bg-[#7c3fe4] text-center text-[length:calc(6.2*var(--u))] font-bold leading-[calc(7*var(--u))] text-white shadow-[0_calc(5*var(--u))_calc(12*var(--u))_rgba(70,20,150,0.35)] transition hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white`}
            >
              <span className="-rotate-[8deg]">
                Check
                <br />
                standard
                <br />
                plans
              </span>
            </a>

            {/* Squiggle */}
            <svg
              aria-hidden="true"
              viewBox="0 0 58 14"
              className="absolute left-[calc(144*var(--u))] top-[calc(214*var(--u))] h-[calc(14*var(--u))] w-[calc(58*var(--u))]"
            >
              <path
                d="M2 9 C8 1 13 1 19 7 S30 13 36 7 S49 1 56 8"
                fill="none"
                stroke="#f5068c"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
