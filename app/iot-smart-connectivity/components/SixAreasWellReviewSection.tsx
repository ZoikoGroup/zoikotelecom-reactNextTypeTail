import Image from "next/image";
import {
  Cpu,
  Layers,
  MapPin,
  Plug,
  Power,
  Server,
  type LucideIcon,
} from "lucide-react";

const sectionContent = {
  id: "requirements",
  step: "03",
  eyebrow: "REQUIREMENTS",
  headingPrefix: "Six areas ",
  headingAccent: "we’ll review",
  badgeLabel: "ASSESSMENT · COMING SOON",
  image: "/Images/it/1.png",
  imageAlt:
    "Server rack with structured network cabling and status indicators in a dark equipment room",
  overlayTitle: "A model name isn’t compatibility",
  overlayDescription:
    "Protocol, firmware, band, power and security are all checked before reuse.",
} as const;

interface RequirementAreaItem {
  id:
    | "device-estate"
    | "interfaces"
    | "gateway-pattern"
    | "broad-geography"
    | "fallback-outages"
    | "data-integration";
  title: string;
  description: string;
  tags?: readonly string[];
  icon: LucideIcon;
  iconBoxClass: string;
  iconClass: string;
}

const requirementAreas: readonly RequirementAreaItem[] = [
  {
    id: "device-estate",
    title: "Device estate",
    description: "Existing or new devices, and rough numbers.",
    tags: ["Mains", "Battery", "Harvested"],
    icon: Cpu,
    iconBoxClass: "bg-[#fcebf3]",
    iconClass: "text-[#e1187d]",
  },
  {
    id: "interfaces",
    title: "Interfaces",
    description: "How devices connect — reuse needs checking.",
    tags: ["Serial", "Ethernet", "BLE", "Digital I/O"],
    icon: Plug,
    iconBoxClass: "bg-[#f2ebfc]",
    iconClass: "text-[#7c3aed]",
  },
  {
    id: "gateway-pattern",
    title: "Gateway pattern",
    description: "Direct to network, or through an edge gateway.",
    icon: Server,
    iconBoxClass: "bg-[#e9effd]",
    iconClass: "text-[#2f6df6]",
  },
  {
    id: "broad-geography",
    title: "Broad geography",
    description: "Regions only — no exact sensitive site details.",
    icon: MapPin,
    iconBoxClass: "bg-[#fcebf3]",
    iconClass: "text-[#d9267a]",
  },
  {
    id: "fallback-outages",
    title: "Fallback & outages",
    description: "Buffering, backup power or alternate backhaul.",
    icon: Power,
    iconBoxClass: "bg-[#fdf0e6]",
    iconClass: "text-[#d97706]",
  },
  {
    id: "data-integration",
    title: "Data & integration",
    description:
      "Events, alerts or history — to your cloud, on-site or vendor platform.",
    icon: Layers,
    iconBoxClass: "bg-[#eef0f7]",
    iconClass: "text-[#475569]",
  },
] as const;

export default function SixAreasWellReviewSection() {
  return (
    <section
      id={sectionContent.id}
      className="w-full bg-[#FFFFFF] px-4 py-14 sm:px-8 lg:px-12"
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
        </div>

        {/* Left six requirement rows + Right equipment photography */}
        <div className="mt-7 grid grid-cols-1 items-stretch gap-7 lg:grid-cols-12 lg:gap-8">
          <div className="space-y-3 lg:col-span-6">
            {requirementAreas.map((area) => {
              const Icon = area.icon;

              return (
                <div
                  key={area.id}
                  className="flex items-start gap-3.5 rounded-2xl border border-[#eaecf4] bg-white px-4 py-3.5 shadow-[0_6px_20px_rgba(15,23,42,0.03)] transition hover:border-[#d7dced]"
                >
                  <div
                    className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${area.iconBoxClass}`}
                  >
                    <Icon
                      className={`h-4 w-4 stroke-[2.2] ${area.iconClass}`}
                      aria-hidden="true"
                    />
                  </div>

                  <div className="min-w-0">
                    <h3 className="text-[12px] font-extrabold leading-snug text-[#0c1438]">
                      {area.title}
                    </h3>
                    <p className="mt-0.5 text-[10.5px] leading-snug text-[#4b5563]">
                      {area.description}
                    </p>

                    {area.tags && area.tags.length > 0 && (
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {area.tags.map((tag) => (
                          <span
                            key={tag}
                            className="inline-flex items-center rounded-md border border-[#e6e9f2] bg-[#f8f9fc] px-2 py-0.5 text-[9px] font-semibold text-[#334155]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="lg:col-span-6">
            <div className="relative flex h-full min-h-[380px] w-full flex-col justify-between overflow-hidden rounded-[28px] border border-[#eaecf4] bg-[#17191f] p-5 shadow-[0_14px_34px_rgba(15,23,42,0.08)] sm:min-h-[480px] sm:p-6">
              <Image
                src={sectionContent.image}
                alt={sectionContent.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center"
              />

              <div className="relative z-10 flex justify-start">
                <span className="inline-flex items-center rounded-md border border-[#ebd5a2] bg-[#f9edd0]/95 px-2.5 py-1 text-[8.5px] font-extrabold uppercase tracking-[0.14em] text-[#8a5314] shadow-sm">
                  {sectionContent.badgeLabel}
                </span>
              </div>

              <div className="relative z-10 rounded-2xl border border-white/60 bg-white/95 px-4 py-3.5 shadow-[0_10px_24px_rgba(15,23,42,0.14)] backdrop-blur-sm sm:px-5">
                <h3 className="text-[12px] font-extrabold leading-snug text-[#0c1438]">
                  {sectionContent.overlayTitle}
                </h3>
                <p className="mt-0.5 text-[10.5px] leading-[1.5] text-[#4b5563]">
                  {sectionContent.overlayDescription}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
