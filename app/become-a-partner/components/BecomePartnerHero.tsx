import Image from "next/image";
import Link from "next/link";
import {
  Building2,
  Check,
  ChevronRight,
  Cpu,
  Info,
  MapPin,
  Share2,
  Users,
  type LucideIcon,
} from "lucide-react";

const heroContent = {
  eyebrow: "PARTNERS",
  headingLine1: "Become a",
  headingAccent: "Partner",
  description:
    "Apply to partner with Zoiko Telecom. Sending an application starts a review — It isn’t partner approval or a signed agreement.",
  primary: { label: "Start application", href: "#apply-to-become-a-partner" },
  secondary: {
    label: "How it works",
    href: "#from-application-to-partner-access",
  },
  bgImage: "/Images/become/1.png", // handshake image – change if your hero file differs
  bgAlt:
    "Two business partners shaking hands under deep violet and magenta light",
  chips: [
    { label: "No sign-in needed to apply", icon: Check },
    { label: "No earnings promises", icon: Info },
  ],
} as const;

interface OrbitNode {
  id: string;
  label: string;
  icon: LucideIcon;
  iconClass: string;
  position: string;
}

const orbitNodes: readonly OrbitNode[] = [
  {
    id: "resellers",
    label: "Resellers",
    icon: Users,
    iconClass: "bg-[#e1187d] text-white",
    position: "left-[2%] top-[17%]",
  },
  {
    id: "businesses",
    label: "Businesses",
    icon: Building2,
    iconClass: "bg-[#3b82f6] text-white",
    position: "right-[3%] top-[10%]",
  },
  {
    id: "agents",
    label: "Agents",
    icon: Share2,
    iconClass: "bg-[#1e1b4b] text-white/80",
    position: "left-[-6%] top-[49%]",
  },
  {
    id: "technology",
    label: "Technology",
    icon: Cpu,
    iconClass: "bg-[#7c3aed] text-white",
    position: "right-[-1%] top-[44%]",
  },
  {
    id: "regional",
    label: "Regional partners",
    icon: MapPin,
    iconClass: "bg-[#e1187d] text-white",
    position: "left-[10%] bottom-[-2%]",
  },
] as const;

const applicationSteps = [
  { step: 1, label: "Company & contact", badge: "bg-[#e1187d]" },
  { step: 2, label: "Address & services", badge: "bg-[#7c3aed]" },
  { step: 3, label: "Declarations", badge: "bg-[#2563eb]" },
  { step: 4, label: "Review & submit", badge: "bg-[#3b82f6]" },
] as const;

export default function BecomePartnerHero() {
  return (
    <section
      id="become-a-partner-hero"
      className="relative w-full overflow-hidden bg-[#0a0820] text-white"
    >
      {/* Background image + overlays */}
      <div className="absolute inset-0">
        <Image
          src={heroContent.bgImage}
          alt={heroContent.bgAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a0820] via-[#0d0b2e]/85 to-[#3a0f4a]/55" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_45%_70%_at_88%_25%,rgba(225,24,125,0.35)_0%,transparent_70%)]" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#0a0820]/60" />
      </div>

      <div className="relative mx-auto grid max-w-[1120px] grid-cols-1 items-center gap-10 px-4 py-14 sm:px-8 lg:min-h-[520px] lg:grid-cols-[1fr_1.15fr] lg:px-12 lg:py-16">
        {/* Left content */}
        <div className="max-w-[440px]">
          <p className="flex items-center gap-3 text-[9px] font-bold uppercase tracking-[0.22em] text-white/70">
            <span aria-hidden="true" className="h-px w-8 bg-white/40" />
            {heroContent.eyebrow}
          </p>

          <h1 className="mt-5 text-[44px] font-extrabold leading-[1.05] tracking-[-0.03em] sm:text-[56px]">
            <span className="block text-white">{heroContent.headingLine1}</span>
            <span className="block text-[#93b4ff]">
              {heroContent.headingAccent}
            </span>
          </h1>

          <p className="mt-6 max-w-[400px] text-[12.5px] leading-[1.6] text-white/80">
            {heroContent.description}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Link
              href={heroContent.primary.href}
              className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg bg-gradient-to-r from-[#e2187d] to-[#c91485] px-5 text-[12px] font-semibold text-white shadow-[0_8px_24px_rgba(226,24,125,0.45)] transition hover:brightness-110"
            >
              <span>{heroContent.primary.label}</span>
              <ChevronRight
                className="h-3.5 w-3.5 shrink-0 stroke-[2.5]"
                aria-hidden="true"
              />
            </Link>

            <Link
              href={heroContent.secondary.href}
              className="inline-flex h-10 items-center justify-center rounded-lg border border-white/25 bg-white/[0.05] px-5 text-[12px] font-semibold text-white/90 backdrop-blur-sm transition hover:border-white/45 hover:bg-white/[0.1]"
            >
              {heroContent.secondary.label}
            </Link>
          </div>

          <ul className="mt-6 flex flex-wrap gap-2.5">
            {heroContent.chips.map((chip) => {
              const Icon = chip.icon;
              return (
                <li
                  key={chip.label}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-3 py-1.5 text-[9.5px] font-medium text-white/80 backdrop-blur-sm"
                >
                  <Icon
                    className="h-3 w-3 shrink-0 stroke-[2.4] text-[#93b4ff]"
                    aria-hidden="true"
                  />
                  {chip.label}
                </li>
              );
            })}
          </ul>
        </div>

        {/* Right visual: orbit + application card */}
        <div className="relative mx-auto hidden h-[440px] w-full max-w-[560px] md:block">
          {/* Orbit rings */}
          <div
            aria-hidden="true"
            className="absolute left-1/2 top-[46%] h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/15"
          />
          <div
            aria-hidden="true"
            className="absolute left-1/2 top-[46%] h-[290px] w-[290px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10"
          />
          <span
            aria-hidden="true"
            className="absolute left-1/2 top-[3%] h-2 w-2 -translate-x-1/2 rounded-full bg-white shadow-[0_0_12px_rgba(255,255,255,0.9)]"
          />

          {/* Center hub */}
          <div className="absolute left-1/2 top-[46%] flex h-[104px] w-[104px] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full bg-gradient-to-br from-[#e2187d] to-[#a21caf] text-center shadow-[0_0_40px_rgba(225,24,125,0.6)] ring-4 ring-white/10">
            <span className="text-[6px] font-bold uppercase tracking-[0.2em] text-white/85">
              Zoiko
            </span>
            <span className="text-[13px] font-extrabold leading-tight text-white">
              Partners
            </span>
          </div>

          {/* Orbit nodes */}
          {orbitNodes.map((node) => {
            const Icon = node.icon;
            return (
              <div
                key={node.id}
                className={`absolute inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#14103a]/85 py-1 pl-1 pr-3 text-[8.5px] font-semibold text-white shadow-lg backdrop-blur-md ${node.position}`}
              >
                <span
                  className={`flex h-5 w-5 items-center justify-center rounded-full ${node.iconClass}`}
                >
                  <Icon
                    className="h-2.5 w-2.5 stroke-[2.4]"
                    aria-hidden="true"
                  />
                </span>
                {node.label}
              </div>
            );
          })}

          {/* Glass application card */}
          <aside className="absolute bottom-0 right-0 w-[200px] rounded-2xl border border-white/15 bg-white/[0.08] p-3.5 shadow-[0_14px_34px_rgba(7,6,36,0.35)] backdrop-blur-xl">
            <p className="text-[6.5px] font-extrabold uppercase tracking-[0.18em] text-white/60">
              Apply in 4 steps
            </p>
            <h2 className="mt-1 text-[12px] font-extrabold text-white">
              Your application
            </h2>

            <ol className="mt-2.5 space-y-1.5">
              {applicationSteps.map((item) => (
                <li
                  key={item.step}
                  className="flex items-center gap-2 rounded-md bg-[#0c0a2a]/70 px-2 py-1.5"
                >
                  <span
                    className={`flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full text-[7px] font-extrabold text-white ${item.badge}`}
                  >
                    {item.step}
                  </span>
                  <span className="text-[8px] font-semibold text-white/90">
                    {item.label}
                  </span>
                </li>
              ))}
            </ol>

            <p className="mt-2 text-[6.5px] text-white/55">
              Applying isn’t approval or a contract.
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}
