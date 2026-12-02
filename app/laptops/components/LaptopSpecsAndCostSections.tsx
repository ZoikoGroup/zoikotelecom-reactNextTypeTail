import Image from "next/image";
import Link from "next/link";
import {
  BatteryCharging,
  Check,
  ChevronRight,
  Cpu,
  Eye,
  HardDrive,
  MemoryStick,
  Scale,
  ShieldCheck,
  Usb,
  type LucideIcon,
} from "lucide-react";

/* -------------------------------------------------------------------------- */
/* Section 03: Eight specs, explained                                         */
/* -------------------------------------------------------------------------- */

const eightSpecsContent = {
  id: "eight-specs-explained",
  step: "03",
  eyebrow: "SPEC DECODER",
  headingPrefix: "Eight specs, ",
  headingAccent: "explained",
  description: "Unknown details stay “Not confirmed” — never guessed.",
} as const;

interface SpecCardItem {
  id:
    | "processor"
    | "ram"
    | "storage-ssd"
    | "display"
    | "ports"
    | "battery"
    | "weight"
    | "warranty";
  title: string;
  description: string;
  footnote: string;
  footnoteClass: string;
  icon: LucideIcon;
  iconBgClass: string;
  cornerBlobClass: string;
}

const eightSpecCards: readonly SpecCardItem[] = [
  {
    id: "processor",
    title: "Processor",
    description: "The exact generation matters as much as the name.",
    footnote: "Compare generation, not just brand",
    footnoteClass: "text-[#e1187d]",
    icon: Cpu,
    iconBgClass: "bg-[#e1187d] text-white",
    cornerBlobClass: "bg-[#fce7f3]",
  },
  {
    id: "ram",
    title: "RAM",
    description: "More memory helps with many apps and tabs open at once.",
    footnote: "Check if it can be upgraded",
    footnoteClass: "text-[#7c3aed]",
    icon: MemoryStick,
    iconBgClass: "bg-[#7c3aed] text-white",
    cornerBlobClass: "bg-[#ede9fe]",
  },
  {
    id: "storage-ssd",
    title: "Storage (SSD)",
    description: "How much space for files, apps and updates.",
    footnote: "Capacity and type",
    footnoteClass: "text-[#2563eb]",
    icon: HardDrive,
    iconBgClass: "bg-[#2f6df6] text-white",
    cornerBlobClass: "bg-[#dbeafe]",
  },
  {
    id: "display",
    title: "Display",
    description: "Size, resolution and brightness for how you work.",
    footnote: "Size isn’t everything",
    footnoteClass: "text-[#b81d78]",
    icon: Eye,
    iconBgClass: "bg-[#9d174d] text-white",
    cornerBlobClass: "bg-[#fce7f3]",
  },
  {
    id: "ports",
    title: "Ports",
    description: "The connections you need without extra adapters.",
    footnote: "USB-C, HDMI, USB-A",
    footnoteClass: "text-[#0c1438]",
    icon: Usb,
    iconBgClass: "bg-[#090829] text-white",
    cornerBlobClass: "bg-[#e2e8f0]",
  },
  {
    id: "battery",
    title: "Battery",
    description: "Figures depend on how they were tested.",
    footnote: "Ask for the test source",
    footnoteClass: "text-[#e1187d]",
    icon: BatteryCharging,
    iconBgClass: "bg-[#e1187d] text-white",
    cornerBlobClass: "bg-[#fce7f3]",
  },
  {
    id: "weight",
    title: "Weight",
    description: "Matters if you carry it every day.",
    footnote: "Exact model only",
    footnoteClass: "text-[#7c3aed]",
    icon: Scale,
    iconBgClass: "bg-[#7c3aed] text-white",
    cornerBlobClass: "bg-[#ede9fe]",
  },
  {
    id: "warranty",
    title: "Warranty",
    description: "Manufacturer cover — separate from your legal rights.",
    footnote: "Length and what it covers",
    footnoteClass: "text-[#2563eb]",
    icon: ShieldCheck,
    iconBgClass: "bg-[#2f6df6] text-white",
    cornerBlobClass: "bg-[#dbeafe]",
  },
] as const;

/* -------------------------------------------------------------------------- */
/* Section 04: Connect the way you need                                       */
/* -------------------------------------------------------------------------- */

const connectivityPortsContent = {
  id: "connectivity-and-ports",
  step: "04",
  eyebrow: "CONNECTIVITY & PORTS",
  headingLine1: "Connect ",
  headingLine1Accent: "the way you",
  headingLine2Accent: "need",
  checklist: [
    "Wi-Fi standard and Bluetooth version — from the maker’s specs",
    "USB-C, Thunderbolt and HDMI support varies by port",
    "Check which USB-C ports can charge the laptop",
    "Built-in mobile data or eSIM is only on selected models — and needs a separate plan",
  ],
  esimLink: {
    label: "How eSIM works",
    href: "/esim",
  },
  diagram: {
    usbC: "USB-C",
    hdmi: "HDMI",
    usbA: "USB-A",
    audio: "Audio",
    simEsim: "SIM / eSIM",
    simOnlySome: "SIM — only some",
    usbCNote: "Charging and video vary by port",
    simEsimNote: "Not assumed — exact model only",
  },
} as const;

/* -------------------------------------------------------------------------- */
/* Section: Operating system, security & lifecycle                            */
/* -------------------------------------------------------------------------- */

const osSecurityContent = {
  id: "operating-system-security-lifecycle",
  badge: "SOFTWARE & SECURITY",
  heading: "Operating system, security & lifecycle",
  description:
    "What’s included depends on the exact model — nothing is assumed.",
  image: "/Images/laptops/5.png",
  alt: "Laptop illuminated by purple and magenta lighting on a dark surface",
  checklist: [
    "Operating system edition and licence",
    "How long software updates are provided",
    "Security features such as TPM, Secure Boot and encryption",
    "Whether your apps and accessibility tools are supported",
  ],
} as const;

/* -------------------------------------------------------------------------- */
/* Section 05: What a laptop will cost                                        */
/* -------------------------------------------------------------------------- */

const costClarityContent = {
  id: "what-a-laptop-will-cost",
  badge: "COMING SOON",
  step: "05",
  eyebrow: "COST CLARITY",
  headingPrefix: "What a laptop ",
  headingAccent: "will cost",
  description:
    "When ordering is live, you’ll see every part of the cost before you pay.",
  image: "/Images/laptops/6.png",
  alt: "Laptop set on a light wooden desk beside geometric brass accents and a small potted plant",
  checklist: [
    "One-off price including VAT",
    "Chargers, docks and support add-ons listed separately",
    "Mobile data is a separate service with its own terms",
    "No “free laptop” or guaranteed 0% finance claims",
  ],
} as const;

export default function LaptopSpecsAndCostSections() {
  return (
    <div className="w-full">
      {/* Section 03: Eight specs, explained (White background) */}
      <section
        id={eightSpecsContent.id}
        className="w-full bg-white px-4 py-14 sm:px-8 lg:px-12"
      >
        <div className="mx-auto max-w-[1120px]">
          <div className="text-center">
            <p className="flex items-center justify-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em]">
              <span className="italic text-[#e093b9]">
                {eightSpecsContent.step}
              </span>
              <span className="text-[#9d175d]">
                {eightSpecsContent.eyebrow}
              </span>
            </p>

            <h2 className="mt-2.5 text-3xl font-extrabold tracking-[-0.025em] text-[#0c1438] sm:text-[36px]">
              {eightSpecsContent.headingPrefix}
              <span className="text-[#b81d78]">
                {eightSpecsContent.headingAccent}
              </span>
            </h2>

            <p className="mt-1.5 text-[12px] leading-[1.55] text-[#4b5563]">
              {eightSpecsContent.description}
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {eightSpecCards.map((card) => {
              const Icon = card.icon;

              return (
                <article
                  key={card.id}
                  className="relative flex flex-col justify-between overflow-hidden rounded-[22px] border border-[#eceef6] bg-white p-5 shadow-[0_8px_24px_rgba(15,23,42,0.03)]"
                >
                  {/* Soft top-right decorative accent blob */}
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute -right-5 -top-5 h-16 w-16 rounded-full ${card.cornerBlobClass}`}
                  />

                  <div className="relative z-10">
                    <span
                      className={`inline-flex h-8 w-8 items-center justify-center rounded-xl shadow-xs ${card.iconBgClass}`}
                    >
                      <Icon
                        className="h-4 w-4 stroke-[2.2]"
                        aria-hidden="true"
                      />
                    </span>

                    <h3 className="mt-3.5 text-[14.5px] font-extrabold leading-snug tracking-[-0.015em] text-[#0c1438]">
                      {card.title}
                    </h3>

                    <p className="mt-1 text-[10.5px] leading-[1.5] text-[#4b5563]">
                      {card.description}
                    </p>
                  </div>

                  <p
                    className={`relative z-10 mt-4 text-[9.5px] font-bold ${card.footnoteClass}`}
                  >
                    {card.footnote}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 04: Connect the way you need (Warm cream #faf6f4 background) */}
      <section
        id={connectivityPortsContent.id}
        className="w-full bg-[#faf6f4] px-4 py-14 sm:px-8 lg:px-12"
      >
        <div className="mx-auto max-w-[1120px]">
          <div className="grid grid-cols-1 items-center gap-9 lg:grid-cols-12 lg:gap-10">
            {/* Left column */}
            <div className="lg:col-span-5">
              <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em]">
                <span className="italic text-[#e093b9]">
                  {connectivityPortsContent.step}
                </span>
                <span className="text-[#9d175d]">
                  {connectivityPortsContent.eyebrow}
                </span>
              </p>

              <h2 className="mt-2.5 text-3xl font-extrabold tracking-[-0.025em] text-[#0c1438] sm:text-[35px] sm:leading-[1.12]">
                {connectivityPortsContent.headingLine1}
                <span className="text-[#b81d78]">
                  {connectivityPortsContent.headingLine1Accent}
                </span>
                <br />
                <span className="text-[#b81d78]">
                  {connectivityPortsContent.headingLine2Accent}
                </span>
              </h2>

              <ul className="mt-4 space-y-2.5">
                {connectivityPortsContent.checklist.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-[11.5px] font-medium leading-[1.45] text-[#334155]"
                  >
                    <Check
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 stroke-[2.5] text-[#e1187d]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-4">
                <Link
                  href={connectivityPortsContent.esimLink.href}
                  className="inline-flex items-center gap-1 text-[11px] font-bold text-[#c81878] transition hover:underline"
                >
                  <span>{connectivityPortsContent.esimLink.label}</span>
                  <ChevronRight
                    className="h-3.5 w-3.5 shrink-0 stroke-[2.2]"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>

            {/* Right column: Dark chassis port schematic */}
            <div className="lg:col-span-7">
              <div className="rounded-[24px] bg-[radial-gradient(ellipse_85%_65%_at_85%_15%,rgba(145,24,96,0.35)_0%,transparent_70%),linear-gradient(155deg,#07061e_0%,#0a0926_60%,#110c2b_100%)] p-6 text-white shadow-[0_14px_34px_rgba(12,7,28,0.22)] sm:p-7">
                {/* Chassis bar */}
                <div className="rounded-xl border border-white/15 bg-[#121633] px-4 py-3.5">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    {/* USB-C ports */}
                    <div className="flex flex-col items-center">
                      <div className="flex items-center gap-2">
                        <span className="h-2 w-4 rounded-full border border-[#f472b6] bg-[#e1187d]/30" />
                        <span className="h-2 w-4 rounded-full border border-[#f472b6] bg-[#e1187d]/30" />
                      </div>
                      <span className="mt-2 text-[8px] font-bold uppercase tracking-wider text-[#f472b6]">
                        {connectivityPortsContent.diagram.usbC}
                      </span>
                    </div>

                    {/* HDMI port */}
                    <div className="flex flex-col items-center">
                      <span className="h-2.5 w-6 rounded-sm border border-[#c084fc] bg-[#7c3aed]/35" />
                      <span className="mt-2 text-[8px] font-bold uppercase tracking-wider text-[#c084fc]">
                        {connectivityPortsContent.diagram.hdmi}
                      </span>
                    </div>

                    {/* USB-A port */}
                    <div className="flex flex-col items-center">
                      <span className="h-2.5 w-5 rounded-xs border border-[#60a5fa] bg-[#2563eb]/45" />
                      <span className="mt-2 text-[8px] font-bold uppercase tracking-wider text-[#60a5fa]">
                        {connectivityPortsContent.diagram.usbA}
                      </span>
                    </div>

                    {/* Audio jack */}
                    <div className="flex flex-col items-center">
                      <span className="h-2.5 w-2.5 rounded-full border border-white/40 bg-black/50" />
                      <span className="mt-2 text-[8px] font-medium text-white/60">
                        {connectivityPortsContent.diagram.audio}
                      </span>
                    </div>

                    {/* SIM / eSIM slot */}
                    <div className="flex flex-col items-center">
                      <span className="flex h-3 w-7 items-center justify-center rounded-xs border border-[#facc15]/70 bg-[#eab308]/20">
                        <span className="h-1 w-4 bg-[#facc15]/70" />
                      </span>
                      <span className="mt-2 text-[8px] font-bold text-[#facc15]">
                        {connectivityPortsContent.diagram.simOnlySome}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Bottom two legend boxes */}
                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div className="rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3">
                    <div className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-[#e1187d]" />
                      <span className="text-[10px] font-extrabold text-white">
                        {connectivityPortsContent.diagram.usbC}
                      </span>
                    </div>
                    <p className="mt-1 text-[9px] text-white/65">
                      {connectivityPortsContent.diagram.usbCNote}
                    </p>
                  </div>

                  <div className="rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3">
                    <div className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-[#facc15]" />
                      <span className="text-[10px] font-extrabold text-white">
                        {connectivityPortsContent.diagram.simEsim}
                      </span>
                    </div>
                    <p className="mt-1 text-[9px] text-white/65">
                      {connectivityPortsContent.diagram.simEsimNote}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Operating system, security & lifecycle (White background) */}
      <section
        id={osSecurityContent.id}
        className="w-full bg-white px-4 py-14 sm:px-8 lg:px-12"
      >
        <div className="mx-auto max-w-[1120px]">
          <article className="grid grid-cols-1 overflow-hidden rounded-[26px] border border-[#eceef6] bg-white shadow-[0_10px_28px_rgba(15,23,42,0.04)] lg:grid-cols-12">
            {/* Left photo column */}
            <div className="relative min-h-[240px] w-full bg-[#1a0b2e] sm:min-h-[400px] lg:col-span-6">
              <Image
                src={osSecurityContent.image}
                alt={osSecurityContent.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center"
              />
            </div>

            {/* Right content column */}
            <div className="flex flex-col justify-center p-6 sm:p-8 lg:col-span-6 lg:px-10 lg:py-9">
              <div>
                <span className="inline-flex items-center rounded-full border border-[#f8d7e8] bg-[#fdf2f8] px-3 py-1 text-[8px] font-extrabold uppercase tracking-[0.15em] text-[#b81d78]">
                  {osSecurityContent.badge}
                </span>

                <h2 className="mt-3 text-2xl font-extrabold tracking-[-0.025em] text-[#0c1438] sm:text-[26px] sm:leading-[1.2]">
                  {osSecurityContent.heading}
                </h2>

                <p className="mt-2 max-w-[440px] text-[11px] leading-[1.55] text-[#4b5563]">
                  {osSecurityContent.description}
                </p>

                <ul className="mt-4 space-y-2">
                  {osSecurityContent.checklist.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-[11px] font-medium leading-[1.45] text-[#334155]"
                    >
                      <Check
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 stroke-[2.5] text-[#e1187d]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* Section 05: What a laptop will cost (Warm cream #faf6f4 background) */}
      <section
        id={costClarityContent.id}
        className="w-full bg-[#faf6f4] px-4 py-14 sm:px-8 lg:px-12"
      >
        <div className="mx-auto max-w-[1120px]">
          <div className="grid grid-cols-1 items-center gap-9 lg:grid-cols-12 lg:gap-10">
            {/* Left column */}
            <div className="lg:col-span-5">
              <span className="inline-flex items-center rounded-full border border-[#f2dec0] bg-[#fcf2e2] px-3 py-1 text-[8.5px] font-extrabold uppercase tracking-[0.14em] text-[#8a5314]">
                {costClarityContent.badge}
              </span>

              <p className="mt-3 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em]">
                <span className="italic text-[#e093b9]">
                  {costClarityContent.step}
                </span>
                <span className="text-[#9d175d]">
                  {costClarityContent.eyebrow}
                </span>
              </p>

              <h2 className="mt-2.5 text-3xl font-extrabold tracking-[-0.025em] text-[#0c1438] sm:text-[36px] sm:leading-[1.12]">
                {costClarityContent.headingPrefix}
                <span className="text-[#b81d78]">
                  {costClarityContent.headingAccent}
                </span>
              </h2>

              <p className="mt-2.5 max-w-[390px] text-[12px] leading-[1.55] text-[#4b5563]">
                {costClarityContent.description}
              </p>

              <ul className="mt-4 space-y-2.5">
                {costClarityContent.checklist.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-[11.5px] font-medium leading-[1.45] text-[#334155]"
                  >
                    <Check
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 stroke-[2.5] text-[#e1187d]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right column: Laptop workspace photograph */}
            <div className="lg:col-span-7">
              <div className="relative h-[240px] w-full overflow-hidden rounded-[22px] bg-[#e2e8f0] shadow-[0_12px_28px_rgba(15,23,42,0.08)] sm:h-[290px] lg:h-[305px]">
                <Image
                  src={costClarityContent.image}
                  alt={costClarityContent.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover object-center"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
