import Image from "next/image";
import Link from "next/link";
import {
  Accessibility,
  Check,
  ChevronRight,
  Cpu,
  Info,
  MessageSquare,
  PhoneCall,
  Wifi,
  type LucideIcon,
} from "lucide-react";

const heroContent = {
  id: "mobile-phones-hero",
  eyebrow: "DEVICES",
  headingPrefix: "Mobile ",
  headingAccent: "Phones",
  description:
    "Explore phone options and understand how device costs and mobile plans differ. Ask about current availability.",
  bgImage: "/Images/phones/1.png",
  bgAlt: "Close-up of a smartphone screen resting beside a laptop keyboard",
  primaryCta: {
    label: "Ask about availability",
    href: "/contact?topic=mobile-phones",
  },
  secondaryCta: {
    label: "Handset or SIM-only?",
    href: "#handset-or-sim-only",
  },
  phoneMockup: {
    eyebrow: "BEFORE YOU CHOOSE",
    title: "Will this phone suit you?",
    costHeading: "Your full cost",
    deviceLabel: "Device —",
    airtimeLabel: "Airtime —",
  },
  topRightCard: {
    eyebrow: "TWO COSTS",
    title: "Device and airtime, shown separately",
  },
  bottomRightCard: {
    eyebrow: "NO GUESSWORK",
    title: "No stock or prices until verified",
    subtitle: "Ask us about current availability.",
  },
  bottomBadge: "Personal or Business",
} as const;

const trustBadges = [
  {
    id: "honest-compatibility",
    label: "Honest compatibility checks",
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

interface CompatibilityCheckItem {
  id: "5g" | "esim" | "4g-calling" | "accessibility";
  title: string;
  subtitle: string;
  statusLabel: string;
  icon: LucideIcon;
  iconBgClass: string;
}

const compatibilityChecks: readonly CompatibilityCheckItem[] = [
  {
    id: "5g",
    title: "5G",
    subtitle: "Phone + plan + coverage",
    statusLabel: "CHECK",
    icon: Wifi,
    iconBgClass: "bg-[#e1187d] text-white",
  },
  {
    id: "esim",
    title: "eSIM",
    subtitle: "Eligible phone AND plan",
    statusLabel: "CHECK",
    icon: Cpu,
    iconBgClass: "bg-[#7c3aed] text-white",
  },
  {
    id: "4g-calling",
    title: "4G Calling",
    subtitle: "Model-specific support",
    statusLabel: "CHECK",
    icon: PhoneCall,
    iconBgClass: "bg-[#2563eb] text-white",
  },
  {
    id: "accessibility",
    title: "Accessibility",
    subtitle: "Check the exact model",
    statusLabel: "CHECK",
    icon: Accessibility,
    iconBgClass: "bg-[#a81c6b] text-white",
  },
] as const;

export default function MobilePhonesHero() {
  return (
    <section
      id={heroContent.id}
      className="relative w-full overflow-hidden bg-[#160f29] text-white"
    >
      {/* Background photograph & dark plum-violet / magenta atmospheric overlay */}
      <div className="pointer-events-none absolute inset-0">
        <Image
          src={heroContent.bgImage}
          alt={heroContent.bgAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-[58%_45%] opacity-85"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(18,12,36,0.96) 0%, rgba(25,15,48,0.84) 38%, rgba(56,22,74,0.42) 72%, rgba(168,58,128,0.28) 100%)",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#120b24]/75 via-transparent to-[#140c28]/30" />
      </div>

      {/* Main container */}
      <div className="relative mx-auto max-w-[1260px] px-4 py-14 sm:px-8 lg:px-12 lg:py-16">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Left column: eyebrow, heading, description, CTAs & trust badges */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <span className="h-[1.5px] w-7 bg-[#d96ba8]" aria-hidden="true" />
              <p className="text-[10.5px] font-bold uppercase tracking-[0.2em] text-[#f3a8cc]">
                {heroContent.eyebrow}
              </p>
            </div>

            <h1 className="mt-4 text-4xl font-extrabold tracking-[-0.03em] text-white sm:text-5xl lg:text-[56px] lg:leading-[1.06]">
              {heroContent.headingPrefix}
              <span className="text-[#f472b6]">
                {heroContent.headingAccent}
              </span>
            </h1>

            <p className="mt-4 max-w-[430px] text-[14.5px] leading-[1.65] text-white/80">
              {heroContent.description}
            </p>

            {/* Primary & Secondary CTA buttons */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href={heroContent.primaryCta.href}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#e2187d] to-[#c91485] px-5 text-[12.5px] font-semibold text-white shadow-[0_8px_24px_rgba(226,24,125,0.45)] transition hover:brightness-110"
              >
                <span>{heroContent.primaryCta.label}</span>
                <ChevronRight
                  className="h-3.5 w-3.5 shrink-0 stroke-[2.5]"
                  aria-hidden="true"
                />
              </Link>

              <Link
                href={heroContent.secondaryCta.href}
                className="inline-flex h-11 items-center justify-center rounded-lg border border-white/25 bg-white/[0.04] px-5 text-[12.5px] font-semibold text-white/95 backdrop-blur-sm transition hover:border-white/45 hover:bg-white/[0.08]"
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
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.07] px-3.5 py-1.5 text-[10.5px] font-medium text-white/85 backdrop-blur-md"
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

          {/* Right column: tilted smartphone UI mockup & floating glass cards */}
          <div className="relative mx-auto flex w-full max-w-[600px] items-center justify-center lg:col-span-7">
            <div className="relative flex w-full flex-col items-center sm:block sm:min-h-[450px]">
              {/* Tilted Smartphone Frame */}
              <div className="relative z-10 mx-auto w-[285px] rounded-[36px] border-[5px] border-[#1d1b2e] bg-[#f8f9fc] p-4 text-[#0c1438] shadow-[0_26px_60px_rgba(10,6,26,0.6)] sm:ml-[105px] sm:rotate-[6deg]">
                {/* Dynamic Island Notch */}
                <div
                  aria-hidden="true"
                  className="mx-auto mb-3.5 h-4 w-20 rounded-full bg-[#181626]"
                />

                <p className="text-[8px] font-extrabold uppercase tracking-[0.16em] text-[#b81d78]">
                  {heroContent.phoneMockup.eyebrow}
                </p>

                <h2 className="mt-1 text-[14.5px] font-extrabold tracking-[-0.02em] text-[#0c1438]">
                  {heroContent.phoneMockup.title}
                </h2>

                {/* Compatibility check rows */}
                <div className="mt-3 space-y-2">
                  {compatibilityChecks.map((item) => {
                    const Icon = item.icon;

                    return (
                      <div
                        key={item.id}
                        className="flex items-center justify-between gap-2 rounded-xl border border-[#eaecf4] bg-white px-2.5 py-2 shadow-[0_2px_6px_rgba(15,23,42,0.03)]"
                      >
                        <div className="flex items-center gap-2.5">
                          <span
                            className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-lg ${item.iconBgClass}`}
                          >
                            <Icon
                              className="h-3.5 w-3.5 stroke-[2.2]"
                              aria-hidden="true"
                            />
                          </span>

                          <div>
                            <p className="text-[10.5px] font-extrabold leading-tight text-[#0c1438]">
                              {item.title}
                            </p>
                            <p className="text-[8.5px] leading-tight text-[#64748b]">
                              {item.subtitle}
                            </p>
                          </div>
                        </div>

                        <span className="shrink-0 rounded-md border border-[#f2dec0] bg-[#fcf2e2] px-2 py-0.5 text-[7.5px] font-extrabold uppercase tracking-[0.1em] text-[#8a5314]">
                          {item.statusLabel}
                        </span>
                      </div>
                    );
                  })}
                </div>

                {/* Bottom dark navy cost split card */}
                <div className="mt-3 rounded-2xl bg-[#090829] p-3 text-white">
                  <p className="text-[9.5px] font-extrabold text-white">
                    {heroContent.phoneMockup.costHeading}
                  </p>

                  <div className="mt-2 flex items-center gap-1.5">
                    <span className="h-2 flex-[1.4] rounded-full bg-gradient-to-r from-[#7c3aed] to-[#a855f7]" />
                    <span className="h-2 flex-1 rounded-full bg-[#f472b6]" />
                  </div>

                  <div className="mt-1.5 flex items-center justify-between text-[8px] font-semibold text-white/75">
                    <span>{heroContent.phoneMockup.deviceLabel}</span>
                    <span>{heroContent.phoneMockup.airtimeLabel}</span>
                  </div>
                </div>
              </div>

              {/* Floating Top-Right Glass Card: Two Costs */}
              <div className="z-20 mt-4 w-full max-w-[240px] rounded-2xl border border-white/25 bg-white/[0.18] p-4 shadow-[0_14px_32px_rgba(14,10,34,0.28)] backdrop-blur-md sm:absolute sm:right-0 sm:top-6 sm:mt-0 sm:w-[205px]">
                <p className="text-[8px] font-extrabold uppercase tracking-[0.15em] text-white/80">
                  {heroContent.topRightCard.eyebrow}
                </p>

                <p className="mt-1 text-[11.5px] font-extrabold leading-snug text-white">
                  {heroContent.topRightCard.title}
                </p>

                <div className="mt-3 flex items-center gap-1.5">
                  <span className="h-1.5 flex-1 rounded-full bg-[#7c3aed]" />
                  <span className="h-1.5 flex-1 rounded-full bg-[#e1187d]" />
                </div>
              </div>

              {/* Floating Bottom-Right Glass Card: No Guesswork */}
              <div className="z-20 mt-3 w-full max-w-[240px] rounded-2xl border border-white/25 bg-white/[0.18] p-4 shadow-[0_14px_32px_rgba(14,10,34,0.28)] backdrop-blur-md sm:absolute sm:bottom-12 sm:right-0 sm:mt-0 sm:w-[205px]">
                <p className="text-[8px] font-extrabold uppercase tracking-[0.15em] text-white/80">
                  {heroContent.bottomRightCard.eyebrow}
                </p>

                <p className="mt-1 text-[11.5px] font-extrabold leading-snug text-white">
                  {heroContent.bottomRightCard.title}
                </p>

                <p className="mt-1 text-[9.5px] leading-snug text-white/80">
                  {heroContent.bottomRightCard.subtitle}
                </p>
              </div>

              {/* Floating Bottom-Left Pill: Personal or Business */}
              <div className="z-20 mt-3 inline-flex items-center gap-2 rounded-2xl border border-white/25 bg-[#2e2046]/80 px-3.5 py-2 shadow-lg backdrop-blur-md sm:absolute sm:bottom-10 sm:left-6 sm:mt-0">
                <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-[#e1187d] text-white">
                  <MessageSquare
                    className="h-3.5 w-3.5 stroke-[2.2]"
                    aria-hidden="true"
                  />
                </span>
                <span className="text-[10.5px] font-bold text-white">
                  {heroContent.bottomBadge}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
