import { Check, Globe, Wifi, type LucideIcon } from "lucide-react";

const sectionContent = {
  id: "connectivity",
  step: "02",
  eyebrow: "CONNECTIVITY",
  headingPrefix: "Wi-Fi only ",
  headingAccent: "or cellular?",
  description: "Wi-Fi isn’t the same as 4G or 5G — here’s the difference.",
  separatorLabel: "vs",
} as const;

interface ConnectivityOptionCard {
  id: "wifi-only" | "wifi-cellular";
  eyebrow: string;
  eyebrowClass: string;
  title: string;
  icon: LucideIcon;
  iconBgClass: string;
  checklist: readonly string[];
}

const connectivityOptions: readonly ConnectivityOptionCard[] = [
  {
    id: "wifi-only",
    eyebrow: "WI-FI ONLY",
    eyebrowClass: "text-[#2f6df6]",
    title: "Connects over Wi-Fi",
    icon: Wifi,
    iconBgClass: "bg-[#2f6df6] text-white",
    checklist: [
      "Uses home, work or public Wi-Fi",
      "No mobile data plan needed",
      "Can use your phone’s hotspot, if your plan allows it",
      "Usually the simpler option",
    ],
  },
  {
    id: "wifi-cellular",
    eyebrow: "WI-FI + CELLULAR",
    eyebrowClass: "text-[#c81878]",
    title: "Connects on the move",
    icon: Globe,
    iconBgClass: "bg-[#e1187d] text-white",
    checklist: [
      "Needs a compatible mobile data plan",
      "Physical SIM or eSIM — depends on the exact model",
      "4G or 5G support varies by model and region",
      "Coverage where you use it matters",
    ],
  },
] as const;

export default function WifiOnlyOrCellularSection() {
  const [wifiOption, cellularOption] = connectivityOptions;

  return (
    <section
      id={sectionContent.id}
      className="w-full bg-[#faf6f4] px-4 py-14 sm:px-8 lg:px-12"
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

          <p className="mt-1.5 text-[12px] leading-[1.55] text-[#4b5563]">
            {sectionContent.description}
          </p>
        </div>

        {/* Two-column comparison cards with centered "vs" */}
        <div className="mt-8 grid grid-cols-1 items-center gap-4 lg:grid-cols-[1fr_auto_1fr] lg:gap-5">
          {[wifiOption, cellularOption].map((option, index) => {
            const Icon = option.icon;

            return (
              <>
                <article
                  key={option.id}
                  className="flex h-full flex-col rounded-[24px] border border-[#e8ebf4] bg-white p-6 shadow-[0_8px_24px_rgba(15,23,42,0.03)] sm:p-7"
                >
                  {/* Top icon + eyebrow + title row */}
                  <div className="flex items-center gap-4">
                    <span
                      className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl shadow-xs ${option.iconBgClass}`}
                    >
                      <Icon
                        className="h-5 w-5 stroke-[2.2]"
                        aria-hidden="true"
                      />
                    </span>

                    <div>
                      <p
                        className={`text-[8.5px] font-extrabold uppercase tracking-[0.16em] ${option.eyebrowClass}`}
                      >
                        {option.eyebrow}
                      </p>
                      <h3 className="mt-0.5 text-[17px] font-extrabold leading-snug tracking-[-0.015em] text-[#0c1438]">
                        {option.title}
                      </h3>
                    </div>
                  </div>

                  {/* Checklist */}
                  <ul className="mt-5 space-y-2.5">
                    {option.checklist.map((item) => (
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
                </article>

                {index === 0 && (
                  <div
                    key="vs-divider"
                    className="flex items-center justify-center py-1 text-[12px] font-extrabold tracking-wide text-[#8b93a7] lg:px-1"
                  >
                    {sectionContent.separatorLabel}
                  </div>
                )}
              </>
            );
          })}
        </div>
      </div>
    </section>
  );
}
