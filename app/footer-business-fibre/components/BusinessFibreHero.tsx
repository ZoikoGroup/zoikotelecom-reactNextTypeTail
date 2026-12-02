import Image from "next/image";
import Link from "next/link";
import {
  Briefcase,
  Check,
  ChevronRight,
  Headphones,
  Info,
  Network,
  Store,
  Truck,
} from "lucide-react";

const heroContent = {
  id: "business-fibre-hero",
  eyebrow: "BROADBAND & FIBRE · BUSINESS",
  headingPrefix: "Business ",
  headingAccent: "Fibre",
  description:
    "Explore connectivity options for your workplace — one site or many. Talk to our business team, and get an itemised quote before you agree to anything.",
  bgImage: "/Images/fibre/bg.png",
  bgAlt: "Looking up at modern high-rise glass corporate buildings against a deep blue sky",
  primaryCta: {
    label: "Speak to business team",
    href: "/contact?topic=business-fibre",
  },
  secondaryCta: {
    label: "Compare connection types",
    href: "#connection-types",
  },
  supportLink: {
    label: "Existing customer? Get business support",
    href: "/business/support",
  },
  perSiteCard: {
    eyebrow: "EACH SITE REVIEWED SEPARATELY",
    title: "Per-site result",
    sites: ["Office", "Shop", "Warehouse"],
  },
} as const;

const trustBadges = [
  {
    id: "enquiry-not-order",
    label: "Enquiry is not an order",
    icon: Check,
    iconClass: "text-white/75",
  },
  {
    id: "no-prices-promised",
    label: "No prices or SLAs promised here",
    icon: Info,
    iconClass: "text-[#f472b6]",
  },
] as const;

export default function BusinessFibreHero() {
  return (
    <section
      id={heroContent.id}
      className="relative w-full overflow-hidden bg-[#121633] text-white"
    >
      {/* Background photograph & blue-slate gradient overlay */}
      <div className="absolute inset-0">
        <Image
          src={heroContent.bgImage}
          alt={heroContent.bgAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#131736]/95 via-[#181f47]/80 to-[#1f2957]/60" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#111530]/90 via-transparent to-[#111530]/40" />
      </div>

      {/* Main container */}
      <div className="relative mx-auto max-w-[1180px] px-4 py-14 sm:px-8 lg:px-12 lg:py-16">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left column: copy, CTAs & compliance pills */}
          <div className="lg:col-span-6">
            <div className="flex items-center gap-3">
              <span className="h-[1.5px] w-7 bg-[#6b86d6]" aria-hidden="true" />
              <p className="text-[10.5px] font-bold uppercase tracking-[0.2em] text-[#9eb4f2]">
                {heroContent.eyebrow}
              </p>
            </div>

            <h1 className="mt-4 text-4xl font-extrabold tracking-[-0.03em] text-white sm:text-5xl lg:text-[54px] lg:leading-[1.06]">
              {heroContent.headingPrefix}
              <span className="text-[#8cb2ff]">{heroContent.headingAccent}</span>
            </h1>

            <p className="mt-4 max-w-[460px] text-[14.5px] leading-[1.65] text-white/80">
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
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.07] px-3.5 py-1.5 text-[10.5px] font-medium text-white/80 backdrop-blur-md"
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

            {/* Support link */}
            <div className="mt-4">
              <Link
                href={heroContent.supportLink.href}
                className="inline-flex items-center gap-2 text-[11.5px] font-bold text-white/90 transition hover:text-white"
              >
                <Headphones
                  className="h-3.5 w-3.5 shrink-0 text-[#8cb2ff]"
                  aria-hidden="true"
                />
                <span className="underline decoration-white/40 underline-offset-4 hover:decoration-white">
                  {heroContent.supportLink.label}
                </span>
              </Link>
            </div>
          </div>

          {/* Right column: multi-site fibre network illustration */}
          <div className="relative mx-auto w-full max-w-[540px] lg:col-span-6">
            <div className="relative min-h-[380px] w-full sm:min-h-[410px]">
              {/* Top-right floating Per-site result glass card */}
              <div className="ml-auto w-[195px] rounded-2xl border border-white/20 bg-white/[0.11] p-4 shadow-[0_14px_32px_rgba(10,14,38,0.35)] backdrop-blur-md sm:w-[210px]">
                <p className="text-[8px] font-extrabold uppercase tracking-[0.14em] text-white/75">
                  {heroContent.perSiteCard.eyebrow}
                </p>
                <p className="mt-1 text-[12px] font-extrabold text-white">
                  {heroContent.perSiteCard.title}
                </p>

                <div className="mt-2.5 divide-y divide-white/15">
                  {heroContent.perSiteCard.sites.map((site) => (
                    <div
                      key={site}
                      className="flex items-center justify-between py-1.5 text-[10px] font-semibold text-white/90"
                    >
                      <span>{site}</span>
                      <span className="text-white/50">—</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Floating pill badges */}
              {/* Office pill */}
              <div className="absolute left-[18%] top-[52px] z-10 inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/[0.12] px-2.5 py-1.5 shadow-lg backdrop-blur-md">
                <span className="flex h-5 w-5 items-center justify-center rounded-md bg-[#2f6df6] text-white">
                  <Briefcase className="h-3 w-3 stroke-[2.2]" aria-hidden="true" />
                </span>
                <span className="text-[10px] font-bold text-white">Office</span>
              </div>

              {/* Warehouse pill */}
              <div className="absolute left-[1%] top-[154px] z-10 inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/[0.12] px-2.5 py-1.5 shadow-lg backdrop-blur-md">
                <span className="flex h-5 w-5 items-center justify-center rounded-md bg-[#7c3aed] text-white">
                  <Truck className="h-3 w-3 stroke-[2.2]" aria-hidden="true" />
                </span>
                <span className="text-[10px] font-bold text-white">
                  Warehouse
                </span>
              </div>

              {/* Shop pill */}
              <div className="absolute right-[1%] top-[198px] z-10 inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/[0.12] px-2.5 py-1.5 shadow-lg backdrop-blur-md">
                <span className="flex h-5 w-5 items-center justify-center rounded-md bg-[#e1187d] text-white">
                  <Store className="h-3 w-3 stroke-[2.2]" aria-hidden="true" />
                </span>
                <span className="text-[10px] font-bold text-white">Shop</span>
              </div>

              {/* Vector buildings & underground fibre trunk line */}
              <div className="mt-2 w-full">
                <svg
                  viewBox="0 0 520 340"
                  className="h-auto w-full overflow-visible"
                  role="img"
                  aria-label="Illustration of warehouse, office building, and shop connected to an underground fibre network"
                >
                  <defs>
                    <linearGradient
                      id="warehouseGrad"
                      x1="0%"
                      y1="0%"
                      x2="0%"
                      y2="100%"
                    >
                      <stop offset="0%" stopColor="#6d28d9" />
                      <stop offset="100%" stopColor="#3b1678" />
                    </linearGradient>
                    <linearGradient
                      id="officeLeftGrad"
                      x1="0%"
                      y1="0%"
                      x2="0%"
                      y2="100%"
                    >
                      <stop offset="0%" stopColor="#1e3a8a" />
                      <stop offset="100%" stopColor="#172554" />
                    </linearGradient>
                    <linearGradient
                      id="officeRightGrad"
                      x1="0%"
                      y1="0%"
                      x2="0%"
                      y2="100%"
                    >
                      <stop offset="0%" stopColor="#2563eb" />
                      <stop offset="100%" stopColor="#1d4ed8" />
                    </linearGradient>
                    <linearGradient
                      id="shopWallGrad"
                      x1="0%"
                      y1="0%"
                      x2="0%"
                      y2="100%"
                    >
                      <stop offset="0%" stopColor="#9d174d" />
                      <stop offset="100%" stopColor="#500724" />
                    </linearGradient>
                    <linearGradient
                      id="fibreTrunkGrad"
                      x1="0%"
                      y1="0%"
                      x2="100%"
                      y2="0%"
                    >
                      <stop offset="0%" stopColor="#ec4899" />
                      <stop offset="50%" stopColor="#3b82f6" />
                      <stop offset="100%" stopColor="#8b5cf6" />
                    </linearGradient>
                  </defs>

                  {/* Signal waves & antenna above office tower */}
                  <path
                    d="M 271 22 A 16 16 0 0 1 299 22"
                    fill="none"
                    stroke="#8cb2ff"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    opacity="0.7"
                  />
                  <path
                    d="M 264 15 A 24 24 0 0 1 306 15"
                    fill="none"
                    stroke="#8cb2ff"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    opacity="0.45"
                  />
                  <line
                    x1="285"
                    y1="30"
                    x2="285"
                    y2="52"
                    stroke="#ffffff"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                  <circle cx="285" cy="29" r="3.5" fill="#e1187d" />

                  {/* Ground horizon line */}
                  <line
                    x1="24"
                    y1="278"
                    x2="496"
                    y2="278"
                    stroke="rgba(255,255,255,0.2)"
                    strokeWidth="1.5"
                  />

                  {/* 1. Warehouse (Left) */}
                  <polygon
                    points="52,202 108,162 164,202"
                    fill="#7c3aed"
                  />
                  <rect
                    x="52"
                    y="202"
                    width="112"
                    height="76"
                    fill="url(#warehouseGrad)"
                  />
                  <rect
                    x="94"
                    y="186"
                    width="28"
                    height="12"
                    rx="2"
                    fill="#ddd6fe"
                  />
                  {/* Roller shutter door */}
                  <rect
                    x="78"
                    y="224"
                    width="60"
                    height="54"
                    rx="2"
                    fill="#26104d"
                  />
                  {[231, 238, 245, 252, 259, 266, 273].map((yPos) => (
                    <line
                      key={yPos}
                      x1="82"
                      y1={yPos}
                      x2="134"
                      y2={yPos}
                      stroke="#6d28d9"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  ))}

                  {/* 2. Office Tower (Center) */}
                  <polygon
                    points="222,72 285,48 285,278 222,278"
                    fill="url(#officeLeftGrad)"
                  />
                  <polygon
                    points="285,48 346,72 346,278 285,278"
                    fill="url(#officeRightGrad)"
                  />
                  {/* Left facade horizontal louvers */}
                  {[88, 106, 124, 142, 160, 178, 196, 214, 232, 250].map(
                    (yPos) => (
                      <line
                        key={yPos}
                        x1="234"
                        y1={yPos}
                        x2="274"
                        y2={yPos}
                        stroke="#3b82f6"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        opacity="0.65"
                      />
                    )
                  )}
                  {/* Right facade window grid */}
                  {[86, 108, 130, 152, 174, 196, 218, 240].map(
                    (yPos, rowIdx) =>
                      [296, 312, 328].map((xPos, colIdx) => {
                        const isLit =
                          (rowIdx + colIdx) % 3 === 0 ||
                          (rowIdx === 2 && colIdx === 1);
                        return (
                          <rect
                            key={`${xPos}-${yPos}`}
                            x={xPos}
                            y={yPos}
                            width="9"
                            height="11"
                            rx="1.5"
                            fill={isLit ? "#dbeafe" : "#1e40af"}
                            opacity={isLit ? 0.92 : 0.75}
                          />
                        );
                      })
                  )}
                  {/* Entrance door */}
                  <rect
                    x="275"
                    y="248"
                    width="20"
                    height="30"
                    rx="2"
                    fill="#172554"
                    stroke="#60a5fa"
                    strokeWidth="1.5"
                  />

                  {/* 3. Retail Shop (Right) */}
                  <rect
                    x="398"
                    y="194"
                    width="82"
                    height="12"
                    rx="2"
                    fill="#ffffff"
                  />
                  <text
                    x="439"
                    y="202.5"
                    textAnchor="middle"
                    fill="#1e293b"
                    fontSize="6"
                    fontWeight="800"
                    letterSpacing="0.8"
                  >
                    YOUR SHOP
                  </text>
                  <rect
                    x="384"
                    y="214"
                    width="110"
                    height="64"
                    fill="url(#shopWallGrad)"
                  />
                  {/* Striped awning */}
                  {[
                    { x: 380, fill: "#e1187d" },
                    { x: 399.6, fill: "#fce7f3" },
                    { x: 419.2, fill: "#e1187d" },
                    { x: 438.8, fill: "#fce7f3" },
                    { x: 458.4, fill: "#e1187d" },
                    { x: 478, fill: "#fce7f3" },
                  ].map((stripe) => (
                    <path
                      key={stripe.x}
                      d={`M ${stripe.x} 208 H ${stripe.x + 19.6} V 222 A 9.8 7 0 0 1 ${stripe.x} 222 Z`}
                      fill={stripe.fill}
                    />
                  ))}
                  {/* Storefront display window & door */}
                  <rect
                    x="394"
                    y="236"
                    width="48"
                    height="26"
                    rx="2"
                    fill="#fbcfe8"
                  />
                  <rect
                    x="456"
                    y="236"
                    width="24"
                    height="42"
                    rx="2"
                    fill="#3b071c"
                  />

                  {/* Underground fibre trunk path */}
                  <path
                    d="M 88 308 L 424 308 C 434 308 439 303 439 293 L 439 278"
                    fill="none"
                    stroke="url(#fibreTrunkGrad)"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                  {/* White pulse segments along trunk */}
                  <line
                    x1="150"
                    y1="308"
                    x2="164"
                    y2="308"
                    stroke="#ffffff"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                  <line
                    x1="212"
                    y1="308"
                    x2="226"
                    y2="308"
                    stroke="#ffffff"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                  <line
                    x1="312"
                    y1="308"
                    x2="326"
                    y2="308"
                    stroke="#ffffff"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                  <line
                    x1="376"
                    y1="308"
                    x2="390"
                    y2="308"
                    stroke="#ffffff"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />

                  {/* Warehouse feeder drop */}
                  <path
                    d="M 108 278 L 108 296 C 108 304 103 308 94 308"
                    fill="none"
                    stroke="#ec4899"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                  {/* Office feeder drop */}
                  <path
                    d="M 285 278 L 285 296 C 285 304 280 308 271 308"
                    fill="none"
                    stroke="#3b82f6"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />

                  {/* Connection junction nodes */}
                  <circle
                    cx="108"
                    cy="278"
                    r="6"
                    fill="#e1187d"
                    stroke="#ffffff"
                    strokeWidth="2.5"
                  />
                  <circle
                    cx="285"
                    cy="278"
                    r="6"
                    fill="#2563eb"
                    stroke="#ffffff"
                    strokeWidth="2.5"
                  />
                  <circle
                    cx="439"
                    cy="278"
                    r="6"
                    fill="#7c3aed"
                    stroke="#ffffff"
                    strokeWidth="2.5"
                  />
                </svg>
              </div>

              {/* Bottom-left Fibre network floating badge */}
              <div className="absolute bottom-[14px] left-[2%] z-10 inline-flex items-center gap-2 rounded-xl border border-white/20 bg-[#252a48]/90 px-3 py-2 shadow-lg backdrop-blur-md">
                <span className="flex h-5 w-5 items-center justify-center rounded-md bg-white/10 text-white">
                  <Network className="h-3 w-3 stroke-[2.2]" aria-hidden="true" />
                </span>
                <span className="text-[10px] font-bold text-white">
                  Fibre network
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}