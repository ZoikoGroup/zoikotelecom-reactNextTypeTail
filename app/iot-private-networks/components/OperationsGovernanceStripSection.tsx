import { Eye, FileText, Users, type LucideIcon } from "lucide-react";

const sectionContent = {
  id: "operations-governance",
} as const;

type GovernanceStatusTone = "neutral" | "amber";

interface GovernanceCardItem {
  id:
    | "site-radio-core-health"
    | "spectrum-change-governance"
    | "ownership-escalation";
  title: string;
  description: string;
  badge: string;
  badgeTone: GovernanceStatusTone;
  icon: LucideIcon;
}

const governanceCards: readonly GovernanceCardItem[] = [
  {
    id: "site-radio-core-health",
    title: "Site radio & core health",
    description: "Future monitoring views.",
    badge: "NOT LIVE",
    badgeTone: "neutral",
    icon: Eye,
  },
  {
    id: "spectrum-change-governance",
    title: "Spectrum & change governance",
    description: "Future change approvals.",
    badge: "NOT LIVE",
    badgeTone: "neutral",
    icon: FileText,
  },
  {
    id: "ownership-escalation",
    title: "Ownership & escalation",
    description:
      "Agreed responsibilities between customer, vendor and managed service.",
    badge: "BY DESIGN REVIEW",
    badgeTone: "amber",
    icon: Users,
  },
] as const;

const badgeToneClasses: Record<GovernanceStatusTone, string> = {
  neutral: "bg-[#eceff7] text-[#52607a]",
  amber: "bg-[#f8e7c4] text-[#9a5b13]",
};

export default function OperationsGovernanceStripSection() {
  return (
    <section
      id={sectionContent.id}
      className="w-full bg-[#FFFFFF] px-4 py-12 sm:px-8 lg:px-12"
    >
      <div className="mx-auto max-w-[1120px]">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {governanceCards.map((card) => {
            const Icon = card.icon;

            return (
              <article
                key={card.id}
                className="flex flex-col items-start rounded-3xl border border-[#eaecf4] bg-[#F7F8FC] p-6 shadow-[0_8px_24px_rgba(15,23,42,0.04)] sm:p-7"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-[#7c3aed] shadow-[0_2px_8px_rgba(15,23,42,0.04)]">
                  <Icon className="h-4 w-4 stroke-[2.2]" aria-hidden="true" />
                </div>

                <h3 className="mt-4 text-[14px] font-extrabold leading-snug tracking-[-0.015em] text-[#0c1438]">
                  {card.title}
                </h3>

                <p className="mt-1 text-[11px] leading-[1.55] text-[#4b5563]">
                  {card.description}
                </p>

                <span
                  className={`mt-4 inline-flex items-center rounded-md px-2.5 py-1 text-[8px] font-extrabold uppercase tracking-[0.12em] ${badgeToneClasses[card.badgeTone]}`}
                >
                  {card.badge}
                </span>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
