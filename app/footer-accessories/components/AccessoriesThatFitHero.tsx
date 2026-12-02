import Image from "next/image";
import Link from "next/link";
import {
  BatteryCharging,
  Check,
  ChevronRight,
  Headphones,
  Info,
  Link2,
  Plug,
  Shield,
  type LucideIcon,
} from "lucide-react";

const heroContent = {
  id: "accessories-that-fit-hero",
  eyebrow: "DEVICES",
  headingLine1: "Accessories",
  headingLine2Accent: "that fit",
  description:
    "Explore chargers, cables, cases, power banks and audio — and learn what to check for compatibility and safety. Ask us about sourcing.",
  bgImage: "/Images/acc/1.png",
  bgAlt:
    "Headphones, smartphone, smartwatch, and laptop arranged on a desk with violet lighting",
  primaryCta: {
    label: "Ask about accessories",
    href: "/contact?topic=accessories",
  },
  secondaryCta: {
    label: "Check what fits",
    href: "#compatibility-check",
  },
  centerHub: {
    title: "Your exact model",
    subtitle: "Fit starts here",
  },
  topRightCallout: {
    eyebrow: "SAME PLUG ≠ SAME POWER",
    title: "Check the exact specs",
    description: "USB-C shape doesn’t confirm charging speed",
  },
} as const;

const trustBadges = [
  {
    id: "no-universal-fit",
    label: "No “universal fit” claims",
    icon: Check,
    iconClass: "text-white/75",
  },
  {
    id: "online-shop-not-live",
    label: "Online shop not live yet",
    icon: Info,
    iconClass: "text-[#f472b6]",
  },
] as const;

interface AccessoryOrbItem {
  id: "chargers" | "usb-c-cables" | "power-banks" | "cases" | "audio";
  label: string;
  icon: LucideIcon;
  iconClass: string;
  positionClass: string;
}

const accessoryOrbs: readonly AccessoryOrbItem[] = [
  {
    id: "chargers",
    label: "Chargers",
    icon: Plug,
    iconClass: "text-[#e1187d]",
    positionClass: "sm:top-2 sm:left-[52%] sm:-translate-x-1/2",
  },
  {
    id: "usb-c-cables",
    label: "USB-C cables",
    icon: Link2,
    iconClass: "text-[#7c3aed]",
    positionClass: "sm:top-24 sm:right-2",
  },
  {
    id: "power-banks",
    label: "Power banks",
    icon: BatteryCharging,
    iconClass: "text-[#2563eb]",
    positionClass: "sm:bottom-4 sm:right-14",
  },
  {
    id: "cases",
    label: "Cases",
    icon: Shield,
    iconClass: "text-[#9d175d]",
    positionClass: "sm:bottom-6 sm:left-24",
  },
  {
    id: "audio",
    label: "Audio",
    icon: Headphones,
    iconClass: "text-[#0f172a]",
    positionClass: "sm:top-24 sm:left-6",
  },
] as const;

export default function AccessoriesThatFitHero() {
  return (
    <section
      id={heroContent.id}
      className="relative w-full overflow-hidden bg-[#190c2b] text-white"
    >
      {/* Background image & dark plum-to-violet gradient overlay */}
      <div className="absolute inset-0">
        <Image
          src={heroContent.bgImage}
          alt={heroContent.bgAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-75"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#180a29]/95 via-[#2a1242]/75 to-[#7c3aed]/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#140824]/85 via-transparent to-[#140824]/30" />
      </div>

      {/* Main container */}
      <div className="relative mx-auto max-w-[1180px] px-4 py-14 sm:px-8 lg:px-12 lg:py-16">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left column: eyebrow, heading, description, CTAs & badges */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <span className="h-[1.5px] w-7 bg-[#d96ba8]" aria-hidden="true" />
              <p className="text-[10.5px] font-bold uppercase tracking-[0.2em] text-[#f3a8cc]">
                {heroContent.eyebrow}
              </p>
            </div>

            <h1 className="mt-4 text-4xl font-extrabold tracking-[-0.03em] text-white sm:text-5xl lg:text-[54px] lg:leading-[1.05]">
              {heroContent.headingLine1}
              <br />
              <span className="text-[#f472b6]">
                {heroContent.headingLine2Accent}
              </span>
            </h1>

            <p className="mt-4 max-w-[390px] text-[13.5px] leading-[1.65] text-white/80">
              {heroContent.description}
            </p>

            {/* Primary & Secondary CTA buttons */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href={heroContent.primaryCta.href}
                className="inline-flex h-11 items-center justify-center gap-1.5 rounded-lg bg-gradient-to-r from-[#e2187d] to-[#c91485] px-5 text-[12px] font-semibold text-white shadow-[0_8px_24px_rgba(226,24,125,0.45)] transition hover:brightness-110"
              >
                <span>{heroContent.primaryCta.label}</span>
                <ChevronRight
                  className="h-3.5 w-3.5 shrink-0 stroke-[2.5]"
                  aria-hidden="true"
                />
              </Link>

              <Link
                href={heroContent.secondaryCta.href}
                className="inline-flex h-11 items-center justify-center rounded-lg border border-white/25 bg-white/[0.05] px-5 text-[12px] font-semibold text-white/95 backdrop-blur-sm transition hover:border-white/45 hover:bg-white/[0.1]"
              >
                {heroContent.secondaryCta.label}
              </Link>
            </div>

            {/* Trust / regulatory disclosure pills */}
            <div className="mt-4 flex flex-wrap items-center gap-2.5">
              {trustBadges.map((badge) => {
                const Icon = badge.icon;

                return (
                  <span
                    key={badge.id}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.08] px-3.5 py-1.5 text-[10px] font-medium text-white/85 backdrop-blur-md"
                  >
                    <Icon
                      className={`h-3 w-3 shrink-0 stroke-[2.2] ${badge.iconClass}`}
                      aria-hidden="true"
                    />
                    <span>{badge.label}</span>
                  </span>
                );
              })}
            </div>
          </div>

          {/* Right column: compatibility diagram with orbital accessory icons */}
          <div className="relative mx-auto flex w-full max-w-[600px] flex-col items-center lg:col-span-7">
            <div className="relative flex w-full flex-col items-center justify-center sm:h-[400px]">
              {/* Outer dashed ring */}
              <div
                aria-hidden="true"
                className="pointer-events-none hidden h-[285px] w-[285px] rounded-full border border-dashed border-white/30 sm:block"
              />

              {/* Inner subtle ring */}
              <div
                aria-hidden="true"
                className="pointer-events-none hidden h-[215px] w-[215px] rounded-full border border-white/15 sm:absolute sm:block"
              />

              {/* Center frosted card: Your exact model */}
              <div className="relative z-10 flex w-[148px] flex-col items-center rounded-[24px] border border-white/30 bg-white/[0.22] px-4 py-4 text-center shadow-[0_18px_40px_rgba(15,8,34,0.35)] backdrop-blur-md sm:absolute sm:left-1/2 sm:top-1/2 sm:-translate-x-1/2 sm:-translate-y-1/2">
                {/* Smartphone silhouette */}
                <div className="flex h-[82px] w-[46px] flex-col items-center justify-center rounded-[12px] border-[2.5px] border-[#0f0a24] bg-gradient-to-b from-[#6d28d9] via-[#9333ea] to-[#e1187d] shadow-md">
                  <span
                    aria-hidden="true"
                    className="mb-1 h-1 w-4 rounded-full bg-[#0f0a24]/80"
                  />
                  <Check
                    className="h-4 w-4 stroke-[3] text-white"
                    aria-hidden="true"
                  />
                </div>

                <p className="mt-2.5 text-[10.5px] font-extrabold leading-tight text-white">
                  {heroContent.centerHub.title}
                </p>
                <p className="mt-0.5 text-[8.5px] text-white/75">
                  {heroContent.centerHub.subtitle}
                </p>
              </div>

              {/* Orbital accessory icon nodes */}
              <div className="mt-6 flex flex-wrap items-center justify-center gap-4 sm:mt-0 sm:block">
                {accessoryOrbs.map((orb) => {
                  const Icon = orb.icon;

                  return (
                    <div
                      key={orb.id}
                      className={`z-10 flex flex-col items-center gap-1.5 ${orb.positionClass} sm:absolute`}
                    >
                      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white shadow-[0_10px_24px_rgba(15,8,34,0.25)]">
                        <Icon
                          className={`h-4 w-4 stroke-[2.2] ${orb.iconClass}`}
                          aria-hidden="true"
                        />
                      </div>
                      <span className="text-[9.5px] font-semibold text-white/90">
                        {orb.label}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Top-right callout card: Same plug ≠ same power */}
              <div className="mt-6 w-full max-w-[215px] rounded-2xl border border-white/25 bg-white/[0.24] p-3.5 shadow-[0_14px_30px_rgba(15,8,34,0.28)] backdrop-blur-md sm:absolute sm:right-0 sm:top-1 sm:mt-0 sm:w-[195px]">
                <p className="text-[7.5px] font-extrabold uppercase tracking-[0.14em] text-white/80">
                  {heroContent.topRightCallout.eyebrow}
                </p>
                <p className="mt-1 text-[11px] font-extrabold leading-snug text-white">
                  {heroContent.topRightCallout.title}
                </p>
                <p className="mt-1 text-[8.5px] leading-[1.45] text-white/75">
                  {heroContent.topRightCallout.description}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}