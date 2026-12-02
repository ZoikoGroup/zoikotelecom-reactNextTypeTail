"use client";
import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

const sectionContent = {
  id: "check-a-business-site",
  badge: "COMING SOON",
  heading: "Check a business site",
  description:
    "Site checking isn’t available online yet. When it is, you’ll choose your exact premises — a postcode alone never confirms service.",
  image: "/Images/fibre/17.png",
  alt: "Modern business meeting room with a long wooden table, pink chairs, pendant lights, and floor-to-ceiling windows",
  placeholder: "Business postcode..",
  submitLabel: "Find premises",
  helperNote: "Not live — ask our business team to check your sites now.",
  cta: {
    label: "Ask us to check your sites",
    href: "/contact?topic=business-fibre&action=site-check",
  },
} as const;

interface SiteOutcomeCard {
  id: "eligible" | "not-available" | "survey-required" | "unknown";
  title: string;
  description: string;
  cardClass: string;
  dotClass: string;
}

const siteOutcomes: readonly SiteOutcomeCard[] = [
  {
    id: "eligible",
    title: "Eligible",
    description: "A current, verified result for that site",
    cardClass: "border-[#fce3ef] bg-[#fdf2f8]",
    dotClass: "bg-[#e1187d]",
  },
  {
    id: "not-available",
    title: "Not available",
    description: "Only from an explicit result for that site",
    cardClass: "border-[#e6e9f2] bg-[#f4f5fa]",
    dotClass: "bg-[#64748b]",
  },
  {
    id: "survey-required",
    title: "Survey required",
    description: "A supplier review is needed first",
    cardClass: "border-[#f7e7ca] bg-[#fcf5e8]",
    dotClass: "bg-[#d97706]",
  },
  {
    id: "unknown",
    title: "Unknown",
    description: "Not confirmed — never treated as unavailable",
    cardClass: "border-[#dce7ff] bg-[#eff4ff]",
    dotClass: "bg-[#3b82f6]",
  },
] as const;

export default function CheckABusinessSiteSection() {
  return (
    <section
      id={sectionContent.id}
      className="w-full overflow-hidden bg-white text-[#0c1438]"
    >
      <div className="grid w-full grid-cols-1 lg:grid-cols-12">
        {/* Left full-bleed meeting room photograph */}
        <div className="relative min-h-[280px] w-full sm:min-h-[380px] lg:col-span-5 lg:min-h-[480px]">
          <Image
            src={sectionContent.image}
            alt={sectionContent.alt}
            fill
            sizes="(max-width: 1024px) 100vw, 42vw"
            className="object-cover object-center"
          />
        </div>

        {/* Right content column */}
        <div className="flex flex-col justify-center px-6 py-12 sm:px-10 lg:col-span-7 lg:px-12 lg:py-12">
          <div className="max-w-[620px]">
            <span className="inline-flex items-center rounded-full border border-[#f2dec0] bg-[#fcf2e2] px-3 py-1 text-[8.5px] font-extrabold uppercase tracking-[0.14em] text-[#8a5314]">
              {sectionContent.badge}
            </span>

            <h2 className="mt-3 text-3xl font-extrabold tracking-[-0.025em] text-[#0c1438] sm:text-[34px]">
              {sectionContent.heading}
            </h2>

            <p className="mt-2 max-w-[540px] text-[12px] leading-[1.6] text-[#4b5563]">
              {sectionContent.description}
            </p>

            {/* Disabled pre-launch postcode lookup bar */}
            <form
              onSubmit={(e) => e.preventDefault()}
              aria-label="Business site checker preview"
              className="mt-5 flex items-center justify-between gap-3 rounded-2xl border border-[#e5e8f2] bg-[#f8f9fc] p-1.5 pl-4"
            >
              <input
                type="text"
                disabled
                placeholder={sectionContent.placeholder}
                aria-label={sectionContent.placeholder}
                className="w-full cursor-not-allowed bg-transparent text-[11.5px] text-[#64748b] placeholder-[#94a3b8] focus:outline-none"
              />

              <button
                type="submit"
                disabled
                className="shrink-0 cursor-not-allowed rounded-xl bg-[#c9cde0] px-4 py-2 text-[11px] font-bold text-white"
              >
                {sectionContent.submitLabel}
              </button>
            </form>

            <p className="mt-2 text-[10px] text-[#64748b]">
              {sectionContent.helperNote}
            </p>

            {/* 2x2 site outcome status cards */}
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {siteOutcomes.map((outcome) => (
                <div
                  key={outcome.id}
                  className={`rounded-xl border px-3.5 py-3 ${outcome.cardClass}`}
                >
                  <div className="flex items-center gap-2">
                    <span
                      className={`h-2 w-2 shrink-0 rounded-full ${outcome.dotClass}`}
                      aria-hidden="true"
                    />
                    <h3 className="text-[11.5px] font-extrabold leading-snug text-[#0c1438]">
                      {outcome.title}
                    </h3>
                  </div>

                  <p className="mt-1 pl-4 text-[10px] leading-[1.45] text-[#4b5563]">
                    {outcome.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Bottom CTA link */}
            <div className="mt-5">
              <Link
                href={sectionContent.cta.href}
                className="inline-flex items-center gap-0.5 text-[11.5px] font-bold text-[#c81878] transition hover:underline"
              >
                <span>{sectionContent.cta.label}</span>
                <ChevronRight
                  className="h-3.5 w-3.5 shrink-0 stroke-[2.2]"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
