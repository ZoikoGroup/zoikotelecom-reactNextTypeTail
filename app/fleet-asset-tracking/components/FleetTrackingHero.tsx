import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { Briefcase, ChevronRight, ShieldCheck, Truck, Wrench } from "lucide-react";

const MAP_KEY = [
  { label: "Vehicles", color: "bg-[#E6007E]" },
  { label: "Trailers & equipment", color: "bg-[#4F7BF7]" },
  { label: "Tools", color: "bg-[#8B5CF6]" },
] as const;

/* Light "street block" tiles that make up the illustrative map. */
const MAP_BLOCKS = [
  "left-[4%] top-[5%] h-[20%] w-[22%]",
  "left-[60%] top-[5%] h-[14%] w-[16%]",
  "left-[80%] top-[24%] h-[22%] w-[16%]",
  "left-[4%] top-[62%] h-[30%] w-[24%]",
  "left-[31%] top-[64%] h-[28%] w-[22%]",
  "left-[57%] top-[24%] h-[20%] w-[20%]",
  "left-[44%] top-[44%] h-[16%] w-[14%]",
] as const;

function MapPin({
  className,
  color,
  children,
}: {
  className: string;
  color: string;
  children: ReactNode;
}) {
  return (
    <div className={`absolute z-20 -translate-x-1/2 -translate-y-full ${className}`}>
      <div
        className={`flex h-9 w-9 items-center justify-center rounded-full rounded-br-none rotate-45 text-white shadow-[0_8px_18px_-4px_rgba(20,27,92,0.45)] ring-[3px] ring-white sm:h-10 sm:w-10 ${color}`}
      >
        <span className="-rotate-45">{children}</span>
      </div>
    </div>
  );
}

export default function FleetTrackingHero() {
  return (
    <section className="relative w-full overflow-hidden bg-[#FFF5FA]">
      <Image
        src="/Images/fleet-asset-tracking/hero-bg.webp"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover object-left"
      />

      <div className="relative mx-auto grid w-full max-w-[1300px] grid-cols-1 items-center gap-12 px-4 py-14 sm:px-6 md:py-16 lg:grid-cols-[1fr_1.05fr] lg:px-8 lg:py-14">
        {/* Copy */}
        <div className="max-w-[500px]">
          <p className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.18em] text-[#C0168C]">
            <span aria-hidden="true" className="h-px w-8 bg-[#C0168C]" />
            IoT &amp; Connectivity
          </p>
          <h1 className="mt-4 text-[42px] font-extrabold leading-[1.05] tracking-[-0.03em] sm:text-[52px] lg:text-[58px]">
            <span className="block text-[#1C2BA8]">Fleet &amp; Asset</span>
            <span className="block text-[#E6007E]">Tracking</span>
          </h1>
          <p className="mt-5 text-[15px] leading-[1.65] text-[#3B4466] sm:text-[16px]">
            Explore what it takes to track vehicles, trailers, tools and
            equipment — the hardware, positioning, connectivity and privacy
            checks — before you decide.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link
              href="/contact"
              className="inline-flex h-11 items-center gap-1.5 rounded-[8px] bg-[#E6007E] px-5 text-[13.5px] font-bold text-white shadow-[0_10px_24px_-6px_rgba(230,0,126,0.55)] transition-colors hover:bg-[#C8006D]"
            >
              Discuss a fleet requirement
              <ChevronRight className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
            </Link>
            <a
              href="#plan"
              className="inline-flex h-11 items-center rounded-[8px] border border-[#141B5C]/40 bg-white/70 px-5 text-[13.5px] font-bold text-[#141B5C] transition-colors hover:bg-white"
            >
              Plan your needs
            </a>
          </div>
        </div>

        {/* Illustrative map */}
        <div
          role="img"
          aria-label="Illustrative map showing a vehicle, trailer and tool with last-seen positions"
          className="relative mx-auto aspect-[1.4] w-full max-w-[600px] rounded-[28px] bg-white p-3 shadow-[0_30px_60px_-20px_rgba(120,20,90,0.45)]"
        >
          <div className="relative h-full w-full overflow-hidden rounded-[20px] bg-[#F4F2FB]">
            {MAP_BLOCKS.map((pos) => (
              <span
                key={pos}
                aria-hidden="true"
                className={`absolute rounded-[12px] bg-[#E6E1F6] ${pos}`}
              />
            ))}
            <span
              aria-hidden="true"
              className="absolute right-[3%] top-[40%] h-[24%] w-[22%] rounded-[16px] bg-[#CFE3FB]"
            />

            {/* Dotted route */}
            <svg
              aria-hidden="true"
              viewBox="0 0 100 70"
              preserveAspectRatio="none"
              className="absolute inset-0 z-10 h-full w-full"
              fill="none"
            >
              <path
                d="M14 57 C 30 48, 34 46, 45 40 S 62 36, 66 30 S 72 18, 76 12"
                stroke="#D6157F"
                strokeWidth={3}
                strokeDasharray="0.1 7"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
          </div>

          {/* Lorry photo */}
          <div className="absolute left-[3%] top-[-6%] z-20 aspect-square w-[42%] overflow-hidden rounded-full border-[6px] border-white shadow-[0_18px_36px_-10px_rgba(20,27,92,0.45)]">
            <Image
              src="/Images/fleet-asset-tracking/hero-lorry.webp"
              alt=""
              fill
              sizes="(min-width: 1024px) 250px, 40vw"
              className="object-cover"
            />
          </div>

          <MapPin className="left-[18%] top-[86%]" color="bg-[#E6007E]">
            <Truck className="h-4 w-4" aria-hidden="true" />
          </MapPin>
          <MapPin className="left-[47%] top-[60%]" color="bg-[#4F7BF7]">
            <Briefcase className="h-4 w-4" aria-hidden="true" />
          </MapPin>
          <MapPin className="left-[76%] top-[24%]" color="bg-[#8B5CF6]">
            <Wrench className="h-4 w-4" aria-hidden="true" />
          </MapPin>

          {/* Privacy pill */}
          <div className="absolute right-[-2%] top-[10%] z-30 flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-[10.5px] font-bold text-[#141B5C] shadow-[0_8px_20px_-6px_rgba(20,27,92,0.3)] sm:text-[11px]">
            <ShieldCheck className="h-3.5 w-3.5 text-[#E6007E]" aria-hidden="true" />
            Privacy reviewed first
          </div>

          {/* Map key */}
          <div className="absolute bottom-[8%] right-[3%] z-30 w-[46%] rounded-[12px] bg-[#141B5C] p-3 text-white shadow-[0_16px_32px_-10px_rgba(20,27,92,0.6)] sm:p-4">
            <p className="text-[8.5px] font-bold uppercase tracking-[0.14em] text-[#F2A7D2] sm:text-[9.5px]">
              Map key · Illustrative
            </p>
            <ul className="mt-2 space-y-1.5">
              {MAP_KEY.map((item) => (
                <li key={item.label} className="flex items-center gap-2 text-[10px] font-semibold sm:text-[11.5px]">
                  <span aria-hidden="true" className={`h-2 w-2 rounded-full ${item.color}`} />
                  {item.label}
                </li>
              ))}
            </ul>
            <p className="mt-2 hidden text-[9px] leading-[1.45] text-white/65 sm:block">
              Positions show a last-seen time and accuracy — never “live”.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
