import Image from "next/image";
import Link from "next/link";
import {
  Building2,
  ChevronRight,
  Cpu,
  Factory,
  Gauge,
  HeartPulse,
  Package,
  Snowflake,
  Sprout,
  Truck,
  type LucideIcon,
} from "lucide-react";

type Tile = { label: string; image: string; icon: LucideIcon; height: string };

/* Three offset columns of illustrative tiles. */
const COLUMNS: { offset: string; tiles: Tile[] }[] = [
  {
    offset: "-mt-16",
    tiles: [
      { label: "Fleet", image: "tile-fleet", icon: Truck, height: "h-[200px]" },
      { label: "Metering", image: "tile-metering", icon: Gauge, height: "h-[250px]" },
      { label: "Healthcare", image: "tile-healthcare", icon: HeartPulse, height: "h-[180px]" },
    ],
  },
  {
    offset: "-mt-24",
    tiles: [
      { label: "Smart buildings", image: "tile-smart-buildings", icon: Building2, height: "h-[140px]" },
      { label: "Agriculture", image: "tile-agriculture", icon: Sprout, height: "h-[250px]" },
      { label: "Industrial", image: "tile-industrial", icon: Factory, height: "h-[220px]" },
    ],
  },
  {
    offset: "-mt-6",
    tiles: [
      { label: "Cold chain", image: "tile-cold-chain", icon: Snowflake, height: "h-[150px]" },
      { label: "Sensors", image: "tile-sensors", icon: Cpu, height: "h-[250px]" },
      { label: "Assets", image: "tile-fleet", icon: Package, height: "h-[220px]" },
    ],
  },
];

const ICON_TINTS = ["bg-[#E6007E]", "bg-[#3D6BF0]", "bg-[#16A36A]", "bg-[#8B5CF6]"] as const;

export default function UseCasesHero() {
  return (
    <section className="relative w-full overflow-hidden bg-[#FBF4FA]">
      <Image
        src="/Images/iot-use-cases/hero-bg.webp"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />

      <div className="relative mx-auto grid w-full max-w-[1300px] grid-cols-1 items-center gap-10 px-4 pt-14 sm:px-6 lg:grid-cols-[1fr_1.05fr] lg:gap-12 lg:px-8 lg:pt-0">
        {/* Copy */}
        <div className="max-w-[500px] lg:py-20">
          <p className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.18em] text-[#C0168C]">
            <span aria-hidden="true" className="h-px w-8 bg-[#C0168C]" />
            IoT &amp; Connectivity
          </p>
          <h1 className="mt-4 text-[44px] font-extrabold leading-[1.05] tracking-[-0.03em] sm:text-[54px] lg:text-[58px]">
            <span className="block text-[#141B5C]">Explore IoT</span>
            <span className="block text-[#E6007E]">use cases</span>
          </h1>
          <p className="mt-5 text-[15px] leading-[1.65] text-[#3B4466] sm:text-[16px]">
            Illustrative examples of connected-device monitoring and the
            business connectivity considerations behind them.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link
              href="/contact"
              className="inline-flex h-11 items-center gap-1.5 rounded-[8px] bg-[#E6007E] px-5 text-[13.5px] font-bold text-white shadow-[0_10px_24px_-6px_rgba(230,0,126,0.55)] transition-colors hover:bg-[#C8006D]"
            >
              Discuss your use case
              <ChevronRight className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
            </Link>
            <a
              href="#examples"
              className="inline-flex h-11 items-center rounded-[8px] border border-[#141B5C]/40 bg-white px-5 text-[13.5px] font-bold text-[#141B5C] transition-colors hover:bg-[#F8FAFC]"
            >
              Browse examples
            </a>
          </div>
          <p className="mt-6 flex max-w-[460px] items-center gap-4 rounded-[10px] border border-[#ECE3F1] bg-white/80 px-4 py-3 text-[11.5px] leading-[1.5] text-[#5B647E]">
            <span className="shrink-0 rounded-[5px] bg-[#F3EEFF] px-2 py-1 text-[9px] font-bold uppercase tracking-[0.1em] text-[#6D28D9]">
              Illustrative
            </span>
            Every example here is educational — not a customer story,
            deployment or guarantee.
          </p>
        </div>

        {/* Mosaic */}
        <div aria-hidden="true" className="relative h-[420px] overflow-hidden lg:h-[600px]">
          <div className="grid grid-cols-3 gap-3 sm:gap-4">
            {COLUMNS.map((col, ci) => (
              <div key={col.offset} className={`flex flex-col gap-3 sm:gap-4 ${col.offset}`}>
                {col.tiles.map(({ label, image, icon: Icon, height }, ti) => {
                  const tint = ICON_TINTS[(ci * col.tiles.length + ti) % ICON_TINTS.length];
                  return (
                    <div
                      key={label}
                      className={`relative overflow-hidden rounded-[16px] bg-[#141B5C] shadow-[0_14px_30px_-14px_rgba(20,27,92,0.5)] ${height}`}
                    >
                      <Image
                        src={`/Images/iot-use-cases/${image}.webp`}
                        alt=""
                        fill
                        sizes="(min-width: 1024px) 220px, 33vw"
                        className="object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#1B0F4A]/85 via-[#1B0F4A]/10 to-transparent" />
                      <div className="absolute bottom-3 left-3 right-3">
                        <span className={`flex h-6 w-6 items-center justify-center rounded-[7px] text-white ${tint}`}>
                          <Icon className="h-3.5 w-3.5" />
                        </span>
                        <p className="mt-1.5 text-[12px] font-bold text-white">{label}</p>
                        <p className="text-[8px] font-semibold uppercase tracking-[0.1em] text-white/60">
                          Illustrative
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
          {/* Fade into the next section */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-white/70 to-transparent" />
        </div>
      </div>
    </section>
  );
}
