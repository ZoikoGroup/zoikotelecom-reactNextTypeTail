import Image from "next/image";
import Link from "next/link";
import { Check, ChevronRight, Info } from "lucide-react";

const heroContent = {
  id: "laptops-hero",
  eyebrow: "DEVICES",
  headingLine1: "Laptops,",
  headingLine2Accent: "decoded",
  description:
    "Compare requirements for operating system, processor, RAM, storage and ports — then ask about current availability.",
  primaryCta: {
    label: "Ask about availability",
    href: "/contact?topic=laptops&focus=availability",
  },
  secondaryCta: {
    label: "Find your specs",
    href: "#spec-matcher",
  },
  badges: [
    {
      id: "no-brand-or-stock-claims",
      label: "No brand or stock claims",
      icon: Check,
    },
    {
      id: "online-shop-not-live-yet",
      label: "Online shop not live yet",
      icon: Info,
    },
  ],
  bgImage: "/Images/laptops/bg.png",
  bgAlt:
    "Laptop on a desk under soft twilight lighting with subtle purple-violet ambience",
  cardImage: "/Images/laptops/1.png",
  cardAlt:
    "Hands typing on a laptop keyboard with code and analytics visible on the screen in low light",
} as const;

export default function LaptopsDecodedHero() {
  return (
    <section
      id={heroContent.id}
      className="relative w-full overflow-hidden bg-[#0c071c] px-4 py-12 text-white sm:px-8 lg:px-12 lg:py-16"
    >
      {/* Background image + dark navy/violet-magenta overlay */}
      <div className="absolute inset-0">
        <Image
          src={heroContent.bgImage}
          alt={heroContent.bgAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#09071d]/92 via-[#151238]/72 to-[#4c2478]/52" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_80%_at_85%_20%,rgba(192,38,136,0.28)_0%,transparent_70%)]" />
      </div>

      <div className="relative mx-auto max-w-[1120px]">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left column: eyebrow, headline, subcopy, CTAs & status pills */}
          <div className="lg:col-span-6">
            <div className="flex items-center gap-2.5">
              <span aria-hidden="true" className="h-[1.5px] w-5 bg-[#6366f1]" />
              <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#93c5fd]">
                {heroContent.eyebrow}
              </span>
            </div>

            <h1 className="mt-3 text-4xl font-extrabold tracking-[-0.03em] text-white sm:text-5xl lg:text-[56px] lg:leading-[1.06]">
              {heroContent.headingLine1}
              <br />
              <span className="text-[#e1187d]">
                {heroContent.headingLine2Accent}
              </span>
            </h1>

            <p className="mt-4 max-w-[440px] text-[13px] leading-[1.6] text-white/75 sm:text-[14px]">
              {heroContent.description}
            </p>

            {/* Primary & secondary action buttons */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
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
                className="inline-flex h-11 items-center justify-center rounded-lg border border-white/25 bg-white/[0.05] px-5 text-[12px] font-semibold text-white/90 backdrop-blur-xs transition hover:border-white/45 hover:bg-white/[0.1]"
              >
                {heroContent.secondaryCta.label}
              </Link>
            </div>

            {/* Bottom transparency & shop status pills */}
            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              {heroContent.badges.map((badge) => {
                const Icon = badge.icon;

                return (
                  <span
                    key={badge.id}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#120f2b]/75 px-3 py-1.5 text-[10px] font-medium text-white/80 backdrop-blur-xs"
                  >
                    <Icon
                      className="h-3 w-3 shrink-0 stroke-[2.2] text-[#f472b6]"
                      aria-hidden="true"
                    />
                    <span>{badge.label}</span>
                  </span>
                );
              })}
            </div>
          </div>

          {/* Right column: rounded featured image frame */}
          <div className="lg:col-span-6">
            <div className="relative h-[260px] w-full overflow-hidden rounded-[22px] border border-white/10 bg-[#070614] shadow-[0_18px_40px_rgba(0,0,0,0.45)] sm:h-[310px] lg:h-[330px]">
              <Image
                src={heroContent.cardImage}
                alt={heroContent.cardAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
