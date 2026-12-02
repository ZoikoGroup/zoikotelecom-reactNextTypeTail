import { Info } from "lucide-react";

const sectionContent = {
  id: "connection-types",
  step: "02",
  eyebrow: "COMPARE CONNECTION TYPES",
  headingPrefix: "Shared fibre ",
  headingAccent: "or dedicated access?",
  description:
    "Different service models with different terms. There’s no default winner — it depends on your sites and needs.",
  notice:
    "Full fibre is a technology; a leased line is a service model. Anything we can’t confirm yet is shown as unknown — never as zero or a guarantee.",
} as const;

interface SpecRow {
  label: string;
  value: string;
  isPill?: boolean;
}

interface ConnectionModelCard {
  id: "shared-access" | "dedicated-access";
  eyebrow: string;
  title: string;
  headerGradientClass: string;
  diagramVariant: "shared" | "dedicated";
  specs: readonly SpecRow[];
}

const connectionModels: readonly ConnectionModelCard[] = [
  {
    id: "shared-access",
    eyebrow: "SHARED ACCESS",
    title: "Business fibre broadband",
    headerGradientClass:
      "bg-gradient-to-r from-[#d41279] via-[#a31d9b] to-[#7c3aed]",
    diagramVariant: "shared",
    specs: [
      {
        label: "Underlying access",
        value: "Full fibre (FTTP) or part fibre, depending on the site",
      },
      {
        label: "Capacity model",
        value: "Shares network capacity with other users",
      },
      {
        label: "Upload / download",
        value: "Often different upload and download speeds",
      },
      {
        label: "Care & repair",
        value: "Set out in the service schedule of your quote",
      },
      {
        label: "Installation",
        value: "Depends on the site — sometimes a survey or engineer visit",
      },
      {
        label: "Costs",
        value: "Shown in your quote",
        isPill: true,
      },
    ],
  },
  {
    id: "dedicated-access",
    eyebrow: "DEDICATED ACCESS",
    title: "Dedicated connectivity (leased line)",
    headerGradientClass:
      "bg-gradient-to-r from-[#0e1547] via-[#1b369b] to-[#2c66e8]",
    diagramVariant: "dedicated",
    specs: [
      {
        label: "Underlying access",
        value: "A dedicated fibre connection to your site",
      },
      {
        label: "Capacity model",
        value: "Capacity reserved for your site",
      },
      {
        label: "Upload / download",
        value: "Typically the same in both directions — confirmed per quote",
      },
      {
        label: "Care & repair",
        value: "Set out in the service schedule of your quote",
      },
      {
        label: "Installation",
        value: "Usually needs a site survey and longer lead time",
      },
      {
        label: "Costs",
        value: "Shown in your quote",
        isPill: true,
      },
    ],
  },
] as const;

export default function SharedFibreOrDedicatedAccessSection() {
  return (
    <section
      id={sectionContent.id}
      className="w-full bg-[#f5f6fb] px-4 py-14 sm:px-8 lg:px-12"
    >
      <div className="mx-auto max-w-[1120px]">
        {/* Centered section header */}
        <div className="mx-auto max-w-[600px] text-center">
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

          <p className="mt-2 text-[12px] leading-[1.55] text-[#4b5563]">
            {sectionContent.description}
          </p>
        </div>

        {/* Two-column comparison cards */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {connectionModels.map((model) => (
            <article
              key={model.id}
              className="flex flex-col overflow-hidden rounded-[24px] border border-[#eaecf4] bg-white shadow-[0_8px_28px_rgba(15,23,42,0.045)]"
            >
              {/* Gradient top banner with embedded topology diagram */}
              <div
                className={`px-6 pb-5 pt-6 text-white ${model.headerGradientClass}`}
              >
                <p className="text-[9px] font-extrabold uppercase tracking-[0.16em] text-white/80">
                  {model.eyebrow}
                </p>

                <h3 className="mt-1 text-[17px] font-extrabold tracking-[-0.015em] text-white">
                  {model.title}
                </h3>

                {/* Topology diagram */}
                <div className="mt-4">
                  {model.diagramVariant === "shared" ? (
                    <svg
                      viewBox="0 0 420 96"
                      className="h-auto w-full"
                      role="img"
                      aria-label="Diagram showing shared network capacity splitting from Network to Your site and other users"
                    >
                      {/* Network box */}
                      <rect
                        x="38"
                        y="26"
                        width="58"
                        height="38"
                        rx="9"
                        fill="rgba(255,255,255,0.16)"
                      />
                      <text
                        x="67"
                        y="48.5"
                        textAnchor="middle"
                        fill="#ffffff"
                        fontSize="9.5"
                        fontWeight="700"
                      >
                        Network
                      </text>

                      {/* Branching lines */}
                      <path
                        d="M 96 45 C 165 45, 225 14, 308 14"
                        fill="none"
                        stroke="rgba(255,255,255,0.45)"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                      />
                      <line
                        x1="96"
                        y1="45"
                        x2="308"
                        y2="45"
                        stroke="#ffffff"
                        strokeWidth="2.8"
                        strokeLinecap="round"
                      />
                      <path
                        d="M 96 45 C 165 45, 225 76, 308 76"
                        fill="none"
                        stroke="rgba(255,255,255,0.45)"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                      />

                      {/* Shared capacity label */}
                      <text
                        x="202"
                        y="86"
                        textAnchor="middle"
                        fill="rgba(255,255,255,0.85)"
                        fontSize="8.5"
                        fontWeight="600"
                      >
                        shared network capacity
                      </text>

                      {/* Right peer & Your site pills */}
                      <rect
                        x="308"
                        y="4"
                        width="64"
                        height="20"
                        rx="6"
                        fill="rgba(255,255,255,0.22)"
                      />
                      <rect
                        x="308"
                        y="35"
                        width="64"
                        height="20"
                        rx="6"
                        fill="#ffffff"
                      />
                      <text
                        x="340"
                        y="48"
                        textAnchor="middle"
                        fill="#0c1438"
                        fontSize="8.5"
                        fontWeight="800"
                      >
                        Your site
                      </text>
                      <rect
                        x="308"
                        y="66"
                        width="64"
                        height="20"
                        rx="6"
                        fill="rgba(255,255,255,0.22)"
                      />
                    </svg>
                  ) : (
                    <svg
                      viewBox="0 0 420 96"
                      className="h-auto w-full"
                      role="img"
                      aria-label="Diagram showing one dedicated line directly from Network to Your site"
                    >
                      {/* Network box */}
                      <rect
                        x="38"
                        y="26"
                        width="58"
                        height="38"
                        rx="9"
                        fill="rgba(255,255,255,0.16)"
                      />
                      <text
                        x="67"
                        y="48.5"
                        textAnchor="middle"
                        fill="#ffffff"
                        fontSize="9.5"
                        fontWeight="700"
                      >
                        Network
                      </text>

                      {/* Label above dedicated line */}
                      <text
                        x="202"
                        y="33"
                        textAnchor="middle"
                        fill="rgba(255,255,255,0.92)"
                        fontSize="8.5"
                        fontWeight="700"
                      >
                        one dedicated line
                      </text>

                      {/* Thick direct line */}
                      <line
                        x1="96"
                        y1="45"
                        x2="308"
                        y2="45"
                        stroke="#ffffff"
                        strokeWidth="4.5"
                        strokeLinecap="round"
                      />

                      {/* Your site box */}
                      <rect
                        x="308"
                        y="26"
                        width="64"
                        height="38"
                        rx="9"
                        fill="#ffffff"
                      />
                      <text
                        x="340"
                        y="48.5"
                        textAnchor="middle"
                        fill="#0c1438"
                        fontSize="8.5"
                        fontWeight="800"
                      >
                        Your site
                      </text>
                    </svg>
                  )}
                </div>
              </div>

              {/* Specification rows */}
              <div className="divide-y divide-[#f1f3f9] px-6 py-2">
                {model.specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="grid grid-cols-[125px_1fr] items-baseline gap-4 py-3.5 sm:grid-cols-[140px_1fr]"
                  >
                    <span className="text-[11px] font-bold text-[#0c1438]">
                      {spec.label}
                    </span>

                    <div>
                      {spec.isPill ? (
                        <span className="inline-flex items-center rounded-full border border-[#f2dec0] bg-[#fcf2e2] px-3 py-0.5 text-[10px] font-bold text-[#8a5314]">
                          {spec.value}
                        </span>
                      ) : (
                        <span className="text-[11px] leading-[1.5] text-[#4b5563]">
                          {spec.value}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>

        {/* Bottom amber regulatory note */}
        <div className="mt-5 flex items-center gap-3 rounded-2xl border border-[#f2dec0] bg-[#fcf2e2] px-4 py-3.5 sm:px-5">
          <Info
            className="h-4 w-4 shrink-0 stroke-[2.2] text-[#8a5314]"
            aria-hidden="true"
          />
          <p className="text-[11px] font-medium leading-[1.5] text-[#5c3d16]">
            {sectionContent.notice}
          </p>
        </div>
      </div>
    </section>
  );
}
