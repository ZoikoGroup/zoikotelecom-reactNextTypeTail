import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

const sectionContent = {
  id: "how-checking-will-work",
  eyebrow: "AVAILABILITY",
  heading: "How checking will work",
  image: "/Images/fibre/5.png",
  alt: "Bright modern living room with herringbone wooden floor, white media console, houseplants, and large windows",
  ctaLabel: "Ask about availability now",
  ctaHref: "/contact?topic=full-fibre-availability",
} as const;

interface CheckingStepItem {
  id: "postcode" | "exact-address" | "honest-result";
  stepNumber: string;
  badgeBgClass: string;
  title: string;
  subtitle: string;
  statusLabel: string;
}

const checkingSteps: readonly CheckingStepItem[] = [
  {
    id: "postcode",
    stepNumber: "1",
    badgeBgClass: "bg-[#E1187D]",
    title: "Postcode",
    subtitle: "No location permission needed",
    statusLabel: "SOON",
  },
  {
    id: "exact-address",
    stepNumber: "2",
    badgeBgClass: "bg-[#7C3AED]",
    title: "Your exact address",
    subtitle: "Choose your flat or unit — missing? We’ll help",
    statusLabel: "SOON",
  },
  {
    id: "honest-result",
    stepNumber: "3",
    badgeBgClass: "bg-[#2F6DF6]",
    title: "Honest result",
    subtitle: "Full fibre and orderability shown separately",
    statusLabel: "SOON",
  },
] as const;

const outcomePills: readonly string[] = [
  "Available to order",
  "Planned — no date implied",
  "Survey needed",
  "Unknown — not “unavailable”",
] as const;

export default function HowCheckingWillWorkSection() {
  return (
    <section
      id={sectionContent.id}
      className="w-full overflow-hidden bg-[#0a0924] text-white"
    >
      <div className="grid w-full grid-cols-1 lg:grid-cols-12">
        {/* Left full-bleed living room photograph */}
        <div className="relative min-h-[280px] w-full sm:min-h-[360px] lg:col-span-6 lg:min-h-[440px]">
          <Image
            src={sectionContent.image}
            alt={sectionContent.alt}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover object-center"
          />
        </div>

        {/* Right dark navy content column */}
        <div className="flex flex-col justify-center px-6 py-12 sm:px-10 lg:col-span-6 lg:px-12 lg:py-12">
          <div className="max-w-[560px]">
            <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#e85da0]">
              {sectionContent.eyebrow}
            </p>

            <h2 className="mt-2 text-2xl font-extrabold tracking-[-0.025em] text-white sm:text-3xl lg:text-[32px]">
              {sectionContent.heading}
            </h2>

            {/* Three stacked step cards */}
            <div className="mt-6 space-y-3">
              {checkingSteps.map((step) => (
                <div
                  key={step.id}
                  className="flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-[#1a1936]/90 px-4 py-3.5"
                >
                  <div className="flex items-center gap-3.5">
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[12px] font-extrabold text-white ${step.badgeBgClass}`}
                    >
                      {step.stepNumber}
                    </span>

                    <div>
                      <h3 className="text-[12.5px] font-bold leading-snug text-white">
                        {step.title}
                      </h3>
                      <p className="mt-0.5 text-[10.5px] leading-snug text-white/55">
                        {step.subtitle}
                      </p>
                    </div>
                  </div>

                  <span className="shrink-0 rounded-full border border-[#f2dec0] bg-[#fcf2e2] px-3 py-1 text-[8.5px] font-extrabold uppercase tracking-[0.12em] text-[#8a5314]">
                    {step.statusLabel}
                  </span>
                </div>
              ))}
            </div>

            {/* Outcome status pills */}
            <div className="mt-4 flex flex-wrap gap-2">
              {outcomePills.map((pill) => (
                <span
                  key={pill}
                  className="inline-flex items-center rounded-full border border-white/10 bg-[#1d1c38] px-3 py-1.5 text-[10px] font-semibold text-white/85"
                >
                  {pill}
                </span>
              ))}
            </div>

            {/* Bottom action link */}
            <div className="mt-5">
              <Link
                href={sectionContent.ctaHref}
                className="inline-flex items-center gap-1 text-[11.5px] font-bold text-[#e1187d] transition hover:text-[#f472b6] hover:underline"
              >
                <span>{sectionContent.ctaLabel}</span>
                <ChevronRight
                  className="h-3.5 w-3.5 shrink-0 stroke-[2.3]"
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
