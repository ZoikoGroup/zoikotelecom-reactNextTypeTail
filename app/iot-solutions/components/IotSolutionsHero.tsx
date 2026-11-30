import Image from "next/image";
import Link from "next/link";
import {
  ChevronRight,
  Cog,
  MapPin,
  RectangleHorizontal,
  Snowflake,
  type LucideIcon,
} from "lucide-react";

const PILLS = ["Enquiry ≠ order", "No coverage claims", "Business devices"] as const;

const CHIPS: readonly {
  title: string;
  sub: string;
  icon: LucideIcon;
  color: string;
  pos: string;
}[] = [
  { title: "Trackers", sub: "Location", icon: MapPin, color: "bg-[#16A36A]", pos: "left-[-2%] top-[-4%]" },
  { title: "Sensors", sub: "Telemetry", icon: Snowflake, color: "bg-[#3D6BF0]", pos: "right-[-6%] top-[10%]" },
  { title: "Meters & kiosks", sub: "Fixed site", icon: RectangleHorizontal, color: "bg-[#7C3AED]", pos: "left-[-4%] bottom-[8%]" },
  { title: "Equipment", sub: "Monitoring", icon: Cog, color: "bg-[#E6007E]", pos: "right-[-8%] bottom-[2%]" },
];

export default function IotSolutionsHero() {
  return (
    <section className="relative w-full overflow-hidden bg-[#F3F7FC]">
      <Image
        src="/Images/iot-solutions/hero-bg.webp"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />

      <div className="relative mx-auto grid w-full max-w-[1300px] grid-cols-1 items-center gap-14 px-4 py-14 sm:px-6 md:py-16 lg:grid-cols-[1.1fr_1fr] lg:px-8 lg:py-20">
        {/* Copy */}
        <div className="max-w-[540px]">
          <p className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.18em] text-[#16A36A]">
            <span aria-hidden="true" className="h-px w-8 bg-[#16A36A]" />
            IoT &amp; Connectivity
          </p>
          <h1 className="mt-4 text-[44px] font-extrabold leading-[1.05] tracking-[-0.03em] sm:text-[54px] lg:text-[60px]">
            <span className="text-[#141B5C]">IoT </span>
            <span className="bg-gradient-to-r from-[#7C3AED] via-[#A62BB8] to-[#C0168C] bg-clip-text text-transparent">
              Solutions
            </span>
          </h1>
          <p className="mt-5 text-[15px] leading-[1.65] text-[#3B4466] sm:text-[16px]">
            Connectivity for business devices — trackers, sensors, meters and
            equipment. Start with your use case, and we’ll assess connectivity
            requirements with you.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link
              href="/contact"
              className="inline-flex h-11 items-center gap-1.5 rounded-[8px] bg-[#E6007E] px-5 text-[13.5px] font-bold text-white shadow-[0_10px_24px_-6px_rgba(230,0,126,0.55)] transition-colors hover:bg-[#C8006D]"
            >
              Discuss an IoT requirement
              <ChevronRight className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
            </Link>
            <a
              href="#use-cases"
              className="inline-flex h-11 items-center rounded-[8px] border border-[#141B5C]/40 bg-white px-5 text-[13.5px] font-bold text-[#141B5C] transition-colors hover:bg-[#F8FAFC]"
            >
              Explore use cases
            </a>
          </div>
          <ul className="mt-6 flex flex-wrap gap-2">
            {PILLS.map((p) => (
              <li
                key={p}
                className="flex items-center gap-1.5 rounded-full border border-[#D5EFE2] bg-white px-2.5 py-1 text-[9.5px] font-bold uppercase tracking-[0.08em] text-[#118555]"
              >
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#16A36A]" />
                {p}
              </li>
            ))}
          </ul>
        </div>

        {/* Visual */}
        <div className="relative mx-auto w-full max-w-[420px] px-6 sm:px-0">
          <div className="relative aspect-[420/460] w-full overflow-hidden rounded-[22px] shadow-[0_30px_60px_-24px_rgba(20,27,92,0.45)]">
            <Image
              src="/Images/iot-solutions/hero-engineer.webp"
              alt="Engineer working on a laptop beside connected equipment"
              fill
              sizes="(min-width: 1024px) 420px, 80vw"
              className="object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#141B5C]/35 via-transparent to-transparent"
            />
          </div>

          {/* Centre badge */}
          <div className="absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2 rounded-[12px] bg-[#141B5C]/95 px-5 py-3 text-center shadow-[0_14px_30px_-8px_rgba(20,27,92,0.6)]">
            <p className="text-[12.5px] font-bold text-white">Your use case</p>
            <p className="mt-1.5 border-t border-white/15 pt-1.5 text-[8.5px] font-bold uppercase tracking-[0.1em] text-[#5EEAD4]">
              Assessed per device
            </p>
          </div>

          {/* Device chips */}
          {CHIPS.map(({ title, sub, icon: Icon, color, pos }) => (
            <div
              key={title}
              className={`absolute z-20 flex items-center gap-2 rounded-[10px] bg-white px-2.5 py-2 shadow-[0_10px_24px_-8px_rgba(20,27,92,0.35)] ${pos}`}
            >
              <span className={`flex h-7 w-7 items-center justify-center rounded-[8px] text-white ${color}`}>
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <span className="leading-tight">
                <span className="block text-[11px] font-bold text-[#141B5C]">{title}</span>
                <span className="block text-[8.5px] font-semibold uppercase tracking-[0.06em] text-[#7A82A0]">
                  {sub}
                </span>
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
