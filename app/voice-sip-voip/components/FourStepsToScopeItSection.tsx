import Link from "next/link";
import { Check, ChevronRight } from "lucide-react";

const sectionContent = {
  id: "assessment-scope",
  step: "02",
  eyebrow: "ASSESSMENT",
  headingPrefix: "Four steps to ",
  headingAccent: "scope it",
  description:
    "An online assessment is coming soon. It’s a requirement review — not an order or a compatibility decision. “Not sure” is always allowed.",
  comingSoonBadge: "COMING SOON",
  footerPrefix: "Until then, ",
  footerCta: "discuss your requirements",
  footerHref: "/contact?topic=ip-assessment",
} as const;

interface ScopeStepCardItem {
  id: "model-capacity" | "readiness" | "numbers" | "review";
  title: string;
  subtitle: string;
  checks: readonly string[];
  badgeClass: string;
  checkIconClass: string;
}

const scopeSteps: readonly ScopeStepCardItem[] = [
  {
    id: "model-capacity",
    title: "Model & capacity",
    subtitle: "SIP trunk, hosted or unsure.",
    checks: [
      "Estimated users",
      "Peak calls at once",
      "Existing PBX, if any",
      "Sites and remote users",
    ],
    badgeClass: "bg-[#2f6df6]",
    checkIconClass: "text-[#2f6df6]",
  },
  {
    id: "readiness",
    title: "Readiness",
    subtitle: "What an engineer needs to review.",
    checks: [
      "Connection type",
      "Backup power",
      "Caller location",
      "Critical systems",
    ],
    badgeClass: "bg-[#7c3aed]",
    checkIconClass: "text-[#7c3aed]",
  },
  {
    id: "numbers",
    title: "Numbers",
    subtitle: "New, keep existing, or both.",
    checks: [
      "How many numbers",
      "Geographic or not",
      "Current provider",
      "Preferred timing",
    ],
    badgeClass: "bg-[#931a6d]",
    checkIconClass: "text-[#931a6d]",
  },
  {
    id: "review",
    title: "Review",
    subtitle: "Check and send your request.",
    checks: [
      "Edit any step",
      "No passwords or configs",
      "Privacy notice",
      "Not an order",
    ],
    badgeClass: "bg-[#e1187d]",
    checkIconClass: "text-[#e1187d]",
  },
] as const;

export default function FourStepsToScopeItSection() {
  return (
    <section
      id={sectionContent.id}
      className="w-full bg-[#f5f6fb] px-4 py-14 sm:px-8 lg:px-12"
    >
      <div className="mx-auto max-w-[1120px]">
        {/* Left-aligned section header */}
        <div>
          <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em]">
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

        {/* Four-column assessment step cards */}
        <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {scopeSteps.map((card, index) => {
            const hasNext = index < scopeSteps.length - 1;

            return (
              <div key={card.id} className="relative flex">
                <article className="flex w-full flex-col rounded-3xl border border-[#eaecf4] bg-white p-6 shadow-[0_8px_24px_rgba(15,23,42,0.045)]">
                  <span
                    className={`h-8 w-8 rounded-lg ${card.badgeClass}`}
                    aria-hidden="true"
                  />

                  <h3 className="mt-4 text-[14.5px] font-extrabold leading-snug text-[#0c1438]">
                    {card.title}
                  </h3>

                  <p className="mt-1 text-[11px] leading-[1.45] text-[#64748b]">
                    {card.subtitle}
                  </p>

                  <ul className="mt-4 space-y-2">
                    {card.checks.map((check) => (
                      <li
                        key={check}
                        className="flex items-center gap-2 text-[11px] font-medium leading-[1.4] text-[#4b5563]"
                      >
                        <Check
                          className={`h-3 w-3 shrink-0 stroke-[2.5] ${card.checkIconClass}`}
                          aria-hidden="true"
                        />
                        <span>{check}</span>
                      </li>
                    ))}
                  </ul>
                </article>

                {hasNext && (
                  <ChevronRight
                    className="pointer-events-none absolute top-9 -right-3.5 z-10 hidden h-3.5 w-3.5 stroke-[2.2] text-[#cbd5e1] lg:block"
                    aria-hidden="true"
                  />
                )}
              </div>
            );
          })}
        </div>

        {/* Bottom coming-soon consultation bar */}
        <div className="mt-7 flex flex-wrap items-center justify-center gap-2.5 text-center">
          <span className="inline-flex items-center rounded-md bg-[#f8e7c4] px-2.5 py-1 text-[9px] font-extrabold uppercase tracking-[0.14em] text-[#b45309]">
            {sectionContent.comingSoonBadge}
          </span>
          <p className="text-[11px] text-[#4b5563]">
            <span>{sectionContent.footerPrefix}</span>
            <Link
              href={sectionContent.footerHref}
              className="inline-flex items-center gap-0.5 font-bold text-[#c81878] transition hover:underline"
            >
              <span>{sectionContent.footerCta}</span>
              <ChevronRight
                className="h-3 w-3 stroke-[2.5]"
                aria-hidden="true"
              />
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
