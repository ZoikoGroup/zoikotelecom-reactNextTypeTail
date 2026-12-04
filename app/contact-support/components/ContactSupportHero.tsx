import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, ChevronRight, Info } from "lucide-react";

const pills = [
  { label: "No passwords or card details", icon: CheckCircle2 },
  { label: "Only confirmed hours shown", icon: Info },
] as const;

export default function ContactSupportHero() {
  return (
    <section className="relative w-full overflow-hidden bg-[#0a0620] font-sans text-white">
      {/* Background image */}
      <Image
        src="/Images/cont/bg.png"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />

      {/* Overlays: dark left fade + magenta glow on the right */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#0a0620] via-[#120a35]/80 to-[#1a0b3d]/20" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_45%_70%_at_95%_55%,rgba(225,24,125,0.35)_0%,transparent_70%)]" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0a0620]/50 via-transparent to-transparent" />

      <div className="relative mx-auto flex w-full max-w-[1280px] flex-col gap-10 px-6 py-14 sm:px-10 lg:block lg:h-[620px] lg:p-0">
        {/* Left content */}
        <div className="relative z-10 w-full lg:absolute lg:left-[6%] lg:top-1/2 lg:w-[40%] lg:-translate-y-1/2">
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-8 bg-white/50" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-white/70">
              Support
            </span>
          </div>

          <h1 className="text-[46px] font-bold leading-[1.06] tracking-tight sm:text-[56px] lg:text-[64px]">
            <span className="block text-white">Contact</span>
            <span className="block bg-gradient-to-r from-[#c4b5fd] to-[#a5b4fc] bg-clip-text text-transparent">
              Support
            </span>
          </h1>

          <p className="mt-6 max-w-[470px] text-[15px] leading-[1.6] text-slate-200/85">
            Help for the service you’re using. Find the right route, choose how
            to contact us, or send an enquiry — without sharing anything
            sensitive.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link
              href="#send-an-enquiry"
              className="inline-flex h-12 items-center gap-2 rounded-[10px] bg-gradient-to-r from-[#e8197d] to-[#d4147a] px-6 text-[14px] font-semibold text-white shadow-[0_8px_24px_rgba(232,25,125,0.4)] transition hover:brightness-110"
            >
              Send an enquiry
              <ChevronRight className="h-3.5 w-3.5 stroke-[2.5]" />
            </Link>
            <Link
              href="#find-the-right-help"
              className="inline-flex h-12 items-center rounded-[10px] border border-white/45 bg-white/5 px-6 text-[14px] font-semibold text-white backdrop-blur-sm transition hover:bg-white/10"
            >
              Find the right help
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

        {/* Right visual */}
        <div className="relative z-10 h-[320px] w-full sm:h-[400px] lg:absolute lg:right-[2%] lg:top-[8%] lg:h-[84%] lg:w-[58%]">
          <Image
            src="/Images/cont/1.png"
            alt="Support channels: email, phone and chat cards beside an enquiry form and a security shield"
            fill
            sizes="(max-width: 1024px) 100vw, 58vw"
            className="object-contain object-center lg:object-right"
          />
        </div>
      </div>
    </section>
  );
}
