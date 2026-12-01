import { Cpu, Globe, Link2, Plug, Wifi, type LucideIcon } from "lucide-react";

const sectionContent = {
  id: "technology-options",
  step: "01",
  eyebrow: "TECHNOLOGY OPTIONS",
  headingPrefix: "One size ",
  headingAccent: "doesn’t fit every site",
  description: "Examples to assess — not verified Zoiko offers.",
  footnote:
    "What varies: coverage, site conditions, support model, battery life and integration.",
} as const;

interface TechnologyOptionItem {
  id: "4g-5g" | "lte-m" | "nb-iot" | "wi-fi" | "wired" | "local-radio";
  title: string;
  description: string;
  icon: LucideIcon;
  iconBoxClass: string;
  iconClass: string;
}

const technologyOptions: readonly TechnologyOptionItem[] = [
  {
    id: "4g-5g",
    title: "4G / 5G",
    description: "Mobile broadband",
    icon: Wifi,
    iconBoxClass: "bg-[#fcebf3]",
    iconClass: "text-[#e1187d]",
  },
  {
    id: "lte-m",
    title: "LTE-M",
    description: "Low-power mobile",
    icon: Cpu,
    iconBoxClass: "bg-[#f2ebfc]",
    iconClass: "text-[#7c3aed]",
  },
  {
    id: "nb-iot",
    title: "NB-IoT",
    description: "Small, infrequent data",
    icon: Globe,
    iconBoxClass: "bg-[#e9effd]",
    iconClass: "text-[#2f6df6]",
  },
  {
    id: "wi-fi",
    title: "Wi-Fi",
    description: "Local wireless",
    icon: Wifi,
    iconBoxClass: "bg-[#fcebf3]",
    iconClass: "text-[#c02680]",
  },
  {
    id: "wired",
    title: "Wired",
    description: "Ethernet or serial",
    icon: Plug,
    iconBoxClass: "bg-[#eef0f7]",
    iconClass: "text-[#334155]",
  },
  {
    id: "local-radio",
    title: "Local radio",
    description: "Short range",
    icon: Link2,
    iconBoxClass: "bg-[#fdf0e6]",
    iconClass: "text-[#d97706]",
  },
] as const;

export default function OneSizeDoesntFitEverySiteSection() {
  return (
    <section
      id={sectionContent.id}
      className="w-full bg-[#FFFFFF] px-4 py-14 sm:px-8 lg:px-12"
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

        {/* Six-column technology option cards */}
        <div className="mt-7 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {technologyOptions.map((option) => {
            const Icon = option.icon;

            return (
              <article
                key={option.id}
                className="flex flex-col items-center rounded-3xl border border-[#eaecf4] bg-white px-4 py-6 text-center shadow-[0_8px_24px_rgba(15,23,42,0.035)]"
              >
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-xl ${option.iconBoxClass}`}
                >
                  <Icon
                    className={`h-4 w-4 stroke-[2.2] ${option.iconClass}`}
                    aria-hidden="true"
                  />
                </div>

                <h3 className="mt-3.5 text-[13px] font-extrabold leading-snug text-[#0c1438]">
                  {option.title}
                </h3>

                <p className="mt-1 text-[10.5px] leading-[1.45] text-[#4b5563]">
                  {option.description}
                </p>
              </article>
            );
          })}
        </div>

        {/* Bottom caveat footnote */}
        <p className="mt-6 text-center text-[11px] leading-[1.5] text-[#64748b]">
          {sectionContent.footnote}
        </p>
      </div>
    </section>
  );
}
