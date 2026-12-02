import Image from "next/image";
import Link from "next/link";
import {
  ChevronRight,
  Headphones,
  Info,
  Layers,
  MapPin,
  Search,
  type LucideIcon,
} from "lucide-react";

const sectionContent = {
  id: "choose-your-path",
  step: "01",
  eyebrow: "WHERE TO START",
  headingPrefix: "Choose ",
  headingAccent: "your path",
  description:
    "Three ways in for new enquiries — plus support if you’re already a customer.",
  notice:
    "This page explains business fibre options. Online site checking, quotes and acceptance aren’t live yet — our business team can help you now.",
} as const;

interface PathCardItem {
  id: "single-site" | "multiple-sites" | "not-sure-yet" | "existing-customer";
  title: string;
  description: string;
  image: string;
  alt: string;
  icon: LucideIcon;
  badgeClass: string;
  ctaLabel: string;
  ctaHref: string;
  variant: "light" | "dark";
}

const pathCards: readonly PathCardItem[] = [
  {
    id: "single-site",
    title: "Single site",
    description:
      "One office, shop or workplace. Tell us your requirements and we’ll talk through options.",
    image: "/Images/fibre/11.png",
    alt: "Bright modern office desk with a laptop beside tall windows and indoor plants",
    icon: MapPin,
    badgeClass: "bg-[#e1187d] text-white",
    ctaLabel: "Start with one site",
    ctaHref: "/contact?topic=business-fibre&scope=single-site",
    variant: "light",
  },
  {
    id: "multiple-sites",
    title: "Multiple sites",
    description:
      "Each site is captured and reviewed separately — results are never pooled.",
    image: "/Images/fibre/12.png",
    alt: "Wide view of warehouse shelving packed with organized yellow boxes",
    icon: Layers,
    badgeClass: "bg-[#7c3aed] text-white",
    ctaLabel: "Add your sites",
    ctaHref: "/contact?topic=business-fibre&scope=multiple-sites",
    variant: "light",
  },
  {
    id: "not-sure-yet",
    title: "Not sure yet",
    description:
      "Unsure how many sites or what you need? Our business team can help scope it.",
    image: "/Images/fibre/13.png",
    alt: "Team discussion inside a warm brick-walled workspace with a presentation screen",
    icon: Search,
    badgeClass: "bg-[#2563eb] text-white",
    ctaLabel: "Speak to business team",
    ctaHref: "/contact?topic=business-fibre&scope=scoping",
    variant: "light",
  },
  {
    id: "existing-customer",
    title: "Existing customer?",
    description:
      "Already have business fibre with us? Our support team can help — this isn’t a sales form.",
    image: "/Images/fibre/14.png",
    alt: "Business support specialists working with headsets and laptops at a conference table",
    icon: Headphones,
    badgeClass: "bg-[#2563eb] text-white",
    ctaLabel: "Get business support",
    ctaHref: "/business/support",
    variant: "dark",
  },
] as const;

export default function ChooseYourPathSection() {
  return (
    <section
      id={sectionContent.id}
      className="w-full bg-white px-4 pb-12 sm:px-8 lg:px-12"
    >
      <div className="mx-auto max-w-[1120px]">
        {/* Top amber notice bar */}
        <div className="flex items-center gap-3 rounded-2xl border border-[#f2dec0] bg-[#fcf2e2] px-4 py-3 sm:px-5">
          <Info
            className="h-4 w-4 shrink-0 stroke-[2.2] text-[#8a5314]"
            aria-hidden="true"
          />
          <p className="text-[11px] font-medium leading-[1.5] text-[#5c3d16]">
            {sectionContent.notice}
          </p>
        </div>

        {/* Centered section header */}
        <div className="mt-9 text-center">
          <p className="flex items-center justify-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em]">
            <span className="italic text-[#e093b9]">{sectionContent.step}</span>
            <span className="text-[#9d175d]">{sectionContent.eyebrow}</span>
          </p>

          <h2 className="mt-2.5 text-3xl font-extrabold tracking-[-0.025em] text-[#0c1438] sm:text-[36px]">
            {sectionContent.headingPrefix}
            <span className="text-[#b81d78]">
              {sectionContent.headingAccent}
            </span>
          </h2>

          <p className="mt-1.5 text-[12px] leading-[1.55] text-[#4b5563]">
            {sectionContent.description}
          </p>
        </div>

        {/* Four-column path cards */}
        <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {pathCards.map((card) => {
            const Icon = card.icon;
            const isDark = card.variant === "dark";

            return (
              <article
                key={card.id}
                className={`flex flex-col overflow-hidden rounded-3xl border shadow-[0_8px_24px_rgba(15,23,42,0.05)] ${
                  isDark
                    ? "border-[#090829] bg-[#090829] text-white"
                    : "border-[#eaecf4] bg-white text-[#0c1438]"
                }`}
              >
                {/* Top photograph with overlay badge */}
                <div className="relative h-[145px] w-full overflow-hidden">
                  <Image
                    src={card.image}
                    alt={card.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover object-center"
                  />

                  <div
                    className={`absolute left-3.5 top-3.5 flex h-7 w-7 items-center justify-center rounded-lg shadow-md ${card.badgeClass}`}
                  >
                    <Icon
                      className="h-3.5 w-3.5 stroke-[2.2]"
                      aria-hidden="true"
                    />
                  </div>
                </div>

                {/* Card body */}
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <h3
                      className={`text-[14.5px] font-extrabold leading-snug tracking-[-0.015em] ${
                        isDark ? "text-white" : "text-[#0c1438]"
                      }`}
                    >
                      {card.title}
                    </h3>

                    <p
                      className={`mt-1.5 text-[11px] leading-[1.55] ${
                        isDark ? "text-white/70" : "text-[#4b5563]"
                      }`}
                    >
                      {card.description}
                    </p>
                  </div>

                  <div className="mt-4">
                    <Link
                      href={card.ctaHref}
                      className={`inline-flex items-center gap-0.5 text-[11px] font-bold transition hover:underline ${
                        isDark ? "text-[#60a5fa]" : "text-[#c81878]"
                      }`}
                    >
                      <span>{card.ctaLabel}</span>
                      <ChevronRight
                        className="h-3.5 w-3.5 shrink-0 stroke-[2.2]"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
