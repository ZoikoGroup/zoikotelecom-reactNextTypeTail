import {
  ArrowUp,
  FileText,
  Shield,
  Users,
  type LucideIcon,
} from "lucide-react";

const sectionContent = {
  id: "from-quote-to-live",
  step: "04",
  eyebrow: "FROM QUOTE TO LIVE",
  headingPrefix: "Separate stages, ",
  headingAccent: "clear checks",
} as const;

interface StageItem {
  id: "written-quote" | "authorised-signer" | "readiness-checks" | "activation";
  title: string;
  description: string;
  icon: LucideIcon;
  iconClass: string;
  dotClass: string;
}

const stages: readonly StageItem[] = [
  {
    id: "written-quote",
    title: "Written quote",
    description: "Charges, term, usage and tax — with a version and expiry.",
    icon: FileText,
    iconClass: "text-[#2f6df6]",
    dotClass: "bg-[#2f6df6]",
  },
  {
    id: "authorised-signer",
    title: "Authorised signer",
    description: "Someone with authority confirms the scope.",
    icon: Users,
    iconClass: "text-[#7c3aed]",
    dotClass: "bg-[#7c3aed]",
  },
  {
    id: "readiness-checks",
    title: "Readiness checks",
    description: "Location, testing, porting and continuity all pass.",
    icon: Shield,
    iconClass: "text-[#931a6d]",
    dotClass: "bg-[#931a6d]",
  },
  {
    id: "activation",
    title: "Activation",
    description: "Confirmed only when it’s actually live.",
    icon: ArrowUp,
    iconClass: "text-[#e1187d]",
    dotClass: "bg-[#e1187d]",
  },
] as const;

export default function SeparateStagesClearChecksSection() {
  return (
    <section
      id={sectionContent.id}
      className="w-full bg-[#f5f6fb] px-4 py-14 sm:px-8 lg:px-12"
    >
      <div className="mx-auto max-w-[1120px]">
        {/* Centered section header */}
        <div className="text-center">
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
        </div>

        {/* Four-stage horizontal timeline */}
        <div className="relative mt-9 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {/* Dashed connector line across desktop */}
          <div
            className="pointer-events-none absolute top-7 right-[12.5%] left-[12.5%] hidden border-t border-dashed border-[#d8d3ea] lg:block"
            aria-hidden="true"
          />

          {stages.map((stage) => {
            const Icon = stage.icon;

            return (
              <div
                key={stage.id}
                className="relative z-10 flex flex-col items-center text-center"
              >
                <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl border border-[#eaecf4] bg-white shadow-[0_8px_22px_rgba(15,23,42,0.05)]">
                  <Icon
                    className={`h-5 w-5 stroke-[2] ${stage.iconClass}`}
                    aria-hidden="true"
                  />
                  <span
                    className={`absolute -top-1 -right-1 h-3.5 w-3.5 rounded-full ring-2 ring-[#f5f6fb] ${stage.dotClass}`}
                    aria-hidden="true"
                  />
                </div>

                <h3 className="mt-4 text-[13px] font-extrabold leading-snug text-[#0c1438]">
                  {stage.title}
                </h3>

                <p className="mt-1.5 max-w-[215px] text-[11px] leading-[1.55] text-[#4b5563]">
                  {stage.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
