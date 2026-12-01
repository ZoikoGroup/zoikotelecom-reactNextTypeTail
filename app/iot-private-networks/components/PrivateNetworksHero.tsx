import Image from "next/image";
import { ChevronRight, Cpu, FileText, Server, Wifi } from "lucide-react";

const cards = [
  {
    title: "Radio access",
    sub: "Antennas & radio units",
    Icon: Wifi,
    iconBg: "bg-[#ED187A]",
    pos: "left-[6%] top-[6%] lg:left-[51.5%] lg:top-[22%]",
  },
  {
    title: "Spectrum",
    sub: "Obtain licence route",
    Icon: FileText,
    iconBg: "bg-[#635BFF]",
    pos: "right-[4%] top-[6%] lg:right-[2.5%] lg:top-[29%]",
  },
  {
    title: "Core",
    sub: "On-site, managed or hybrid",
    Icon: Server,
    iconBg: "bg-[#3B82F6]",
    pos: "left-[6%] bottom-[6%] lg:left-[55%] lg:bottom-[11%]",
  },
  {
    title: "Devices & SIMs",
    sub: "Tested for fit",
    Icon: Cpu,
    iconBg: "bg-[#B81D7A]",
    pos: "right-[4%] bottom-[6%] lg:right-[2.5%] lg:bottom-[16%]",
  },
] as const;

export default function PrivateNetworksHero() {
  return (
    <section
      className="relative w-full overflow-hidden bg-[#120D24]"
      style={{ fontFamily: "Poppins, ui-sans-serif, system-ui, sans-serif" }}
    >
      {/* Background image positioned on the right side */}
      <div className="absolute inset-y-0 right-0 w-full lg:w-[66%]">
        <Image
          src="/Images/pvt/1.png"
          alt="Warehouse interior"
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 66vw"
          className="object-cover object-center"
        />
        {/* Subtle dark tint over warehouse photo */}
        <div className="absolute inset-0 bg-[#120D24]/35" aria-hidden="true" />
      </div>

      {/* Left solid dark background & smooth blend into image */}
      <div
        className="absolute inset-0 bg-gradient-to-r from-[#120D24] via-[#120D24] to-[#120D24]/20 lg:via-[#120D24]/95 lg:via-[38%] lg:to-transparent"
        aria-hidden="true"
      />

      <div className="relative mx-auto flex min-h-[540px] max-w-[1280px] flex-col justify-center px-6 py-16 sm:px-10 lg:min-h-[620px] lg:px-[72px]">
        <div className="max-w-[440px]">
          {/* Eyebrow */}
          <div className="flex items-center gap-3">
            <span className="h-[1px] w-7 bg-white/40" aria-hidden="true" />
            <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-white/75">
              IoT &amp; Connectivity
            </span>
          </div>

          <h1 className="mt-4 text-[46px] font-bold leading-[1.06] tracking-tight text-white sm:text-[56px] lg:text-[62px]">
            Private
            <br />
            {/* Pink on left fading to periwinkle/blue on right */}
            <span className="bg-gradient-to-r from-[#FF4F9A] via-[#C874E8] to-[#639BFF] bg-clip-text text-transparent">
              Networks
            </span>
          </h1>

          <p className="mt-5 max-w-[410px] text-[14px] font-normal leading-[1.65] text-white/80">
            Explore whether a site-scoped LTE or 5G network could suit your
            organisation — and what radio, spectrum, core, devices and
            operations it would involve.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3.5">
            <a
              href="#"
              className="inline-flex h-[44px] items-center gap-2.5 rounded-[8px] bg-[#ED187A] px-5 text-[13px] font-medium text-white shadow-[0_6px_24px_rgba(237,24,122,0.4)] transition hover:bg-[#d9146e]"
            >
              Discuss a private network
              <ChevronRight className="h-4 w-4" strokeWidth={2.25} />
            </a>
            <a
              href="#"
              className="inline-flex h-[44px] items-center rounded-[8px] border border-white/30 bg-[#1B1530]/60 px-5 text-[13px] font-medium text-white backdrop-blur-sm transition hover:border-white/50 hover:bg-white/10"
            >
              Compare options
            </a>
          </div>
        </div>

        {/* Concentric rings + centre icon */}
        <div
          className="pointer-events-none absolute right-[19%] top-[44%] hidden h-[540px] w-[540px] translate-x-1/2 -translate-y-1/2 lg:block"
          aria-hidden="true"
        >
          {/* Outer dashed ring */}
          <div className="absolute inset-0 rounded-full border border-dashed border-[#FF7AC3]/35" />
          {/* Second solid ring */}
          <div className="absolute inset-[75px] rounded-full border border-[#FF7AC3]/40" />
          {/* Third solid ring */}
          <div className="absolute inset-[145px] rounded-full border border-[#FF7AC3]/45" />
          {/* Innermost dashed ring */}
          <div className="absolute inset-[200px] rounded-full border border-dashed border-[#FF7AC3]/55" />

          {/* Centre pink square icon */}
          <div className="absolute left-1/2 top-1/2 flex h-[54px] w-[54px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-[12px] bg-[#ED187A] shadow-[0_0_45px_rgba(237,24,122,0.75)]">
            <Wifi className="h-6 w-6 text-white" strokeWidth={2.25} />
          </div>
        </div>

        {/* Floating cards */}
        {cards.map(({ title, sub, Icon, iconBg, pos }) => (
          <a
            key={title}
            href="#"
            className={`absolute ${pos} flex min-w-[165px] items-center gap-3 rounded-[10px] border border-white/10 bg-[#1C1632]/90 px-3.5 py-2.5 shadow-[0_10px_30px_rgba(0,0,0,0.45)] backdrop-blur-md transition hover:border-white/25 hover:bg-[#231C3E]`}
          >
            <span
              className={`${iconBg} flex h-[30px] w-[30px] shrink-0 items-center justify-center rounded-[7px] text-white`}
            >
              <Icon className="h-4 w-4" strokeWidth={2.2} />
            </span>
            <span className="flex flex-col leading-snug">
              <span className="text-[11px] font-semibold text-white">
                {title}
              </span>
              <span className="text-[9.5px] text-white/65">{sub}</span>
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}
