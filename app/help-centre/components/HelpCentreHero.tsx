import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, ChevronRight, Info } from "lucide-react";

const pills = [
  { label: "Guides for your exact service", icon: CheckCircle2 },
  { label: "No “24/7 guaranteed fix” claims", icon: Info },
] as const;

export default function HelpCentreHero() {
  return (
    <section className="relative w-full overflow-hidden bg-[#0a0620] font-sans text-white">
      {/* Background photo */}
      <Image
        src="/Images/centre/bg.png"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />

      {/* Overlays: dark navy on the left, violet/magenta wash on the right */}
      <div className="absolute inset-0 bg-[linear-gradient(90deg,#070720_0%,#0b0a2c_32%,rgba(30,20,90,0.7)_52%,rgba(90,40,150,0.45)_78%,rgba(150,40,140,0.4)_100%)]" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#070720]/55 via-transparent to-transparent" />

      <div className="relative mx-auto flex w-full max-w-[1280px] flex-col gap-10 px-6 py-14 sm:px-10 lg:block lg:h-[553px] lg:p-0">
        {/* Left content */}
        <div className="relative z-10 w-full lg:absolute lg:left-[3.6%] lg:top-1/2 lg:w-[40%] lg:-translate-y-1/2">
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-8 bg-white/50" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-white/70">
              Support
            </span>
          </div>

          <h1 className="text-[46px] font-bold leading-[1.08] tracking-tight sm:text-[56px] lg:text-[64px]">
            Help{" "}
            <span className="bg-gradient-to-r from-[#93b4ff] to-[#a5b4fc] bg-clip-text text-transparent">
              Centre
            </span>
          </h1>

          <p className="mt-5 max-w-[450px] text-[15px] leading-[1.6] text-slate-200/85">
            Find support for your mobile, broadband, billing and account — with
            safe, step-by-step guides and clear routes to a person when you need
            one.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link
              href="#search"
              className="inline-flex h-12 items-center gap-2 rounded-[10px] bg-gradient-to-r from-[#e8197d] to-[#d4147a] px-6 text-[14px] font-semibold text-white shadow-[0_8px_24px_rgba(232,25,125,0.4)] transition hover:brightness-110"
            >
              Search this page
              <ChevronRight className="h-3.5 w-3.5 stroke-[2.5]" />
            </Link>
            <Link
              href="/contact-support"
              className="inline-flex h-12 items-center rounded-[10px] border border-white/45 bg-white/5 px-6 text-[14px] font-semibold text-white backdrop-blur-sm transition hover:bg-white/10"
            >
              Contact Support
            </Link>
          </div>

          <ul className="mt-5 flex flex-wrap items-center gap-2.5">
            {pills.map((p) => {
              const Icon = p.icon;
              return (
                <li
                  key={p.label}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.08] px-3.5 py-2 text-[11px] font-medium text-white/80 backdrop-blur-md"
                >
                  <Icon
                    className="h-3.5 w-3.5 text-white/60"
                    aria-hidden="true"
                  />
                  {p.label}
                </li>
              );
            })}
          </ul>
        </div>

        {/* Right illustration */}
        <div className="relative z-10 h-[340px] w-full sm:h-[420px] lg:absolute lg:right-[3%] lg:top-[4%] lg:h-[92%] lg:w-[54%]">
          <Image
            src="/Images/centre/1.png"
            alt="Help Centre search card with guide results, surrounded by phone, Wi-Fi, billing and account icons"
            fill
            sizes="(max-width: 1024px) 100vw, 54vw"
            className="object-contain object-center lg:object-right"
          />
        </div>
      </div>
    </section>
  );
}
