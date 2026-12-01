import Image from "next/image";
import {
  Link2,
  Server,
  Smartphone,
  Wifi,
  type LucideIcon,
} from "lucide-react";

const sectionContent = {
  id: "architecture",
  step: "04",
  eyebrow: "ARCHITECTURE",
  headingTop: "What a private network",
  headingAccent: "involves",
  description:
    "Options are proposals for discussion — not Zoiko inventory.",
  image: "/Images/pvt/4.png",
  imageAlt:
    "Network access point hardware with status indicators and external antennas",
  overlayTitle: "No universal compatibility",
  overlayDescription:
    "Existing devices and SIMs may be reusable — but only after testing.",
} as const;

interface ArchitectureLayerItem {
  id: "radio-and-edge" | "core" | "backhaul" | "devices-and-sims";
  title: string;
  description: string;
  icon: LucideIcon;
  iconBoxClass: string;
  iconClass: string;
}

const architectureLayers: readonly ArchitectureLayerItem[] = [
  {
    id: "radio-and-edge",
    title: "Radio & edge",
    description: "Radio units, antennas, local routing and edge needs.",
    icon: Wifi,
    iconBoxClass: "bg-[#fcebf3]",
    iconClass: "text-[#e1187d]",
  },
  {
    id: "core",
    title: "Core",
    description: "On-site, managed or hybrid.",
    icon: Server,
    iconBoxClass: "bg-[#f2ebfc]",
    iconClass: "text-[#7c3aed]",
  },
  {
    id: "backhaul",
    title: "Backhaul",
    description: "Internet or private links, failover and firewall boundaries.",
    icon: Link2,
    iconBoxClass: "bg-[#e9effd]",
    iconClass: "text-[#2f6df6]",
  },
  {
    id: "devices-and-sims",
    title: "Devices & SIMs",
    description:
      "Band support, firmware, certification, SIM/eSIM profiles and handover.",
    icon: Smartphone,
    iconBoxClass: "bg-[#fcebf3]",
    iconClass: "text-[#e1187d]",
  },
] as const;

export default function WhatAPrivateNetworkInvolvesSection() {
  return (
    <section
      id={sectionContent.id}
      className="w-full bg-[#f5f6fb] px-4 py-14 sm:px-8 lg:px-12"
    >
      <div className="mx-auto grid max-w-[1120px] grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Left heading & four architecture layer rows */}
        <div className="flex flex-col justify-between lg:col-span-6">
          <div>
            <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em]">
              <span className="italic text-[#e093b9]">{sectionContent.step}</span>
              <span className="text-[#9d175d]">{sectionContent.eyebrow}</span>
            </p>

            <h2 className="mt-2.5 text-3xl font-extrabold leading-[1.12] tracking-[-0.025em] text-[#0c1438] sm:text-[36px]">
              <span className="block">{sectionContent.headingTop}</span>
              <span className="block text-[#b81d78]">
                {sectionContent.headingAccent}
              </span>
            </h2>

            <p className="mt-2 text-[12px] leading-[1.55] text-[#4b5563]">
              {sectionContent.description}
            </p>
          </div>

          <div className="mt-6 space-y-3">
            {architectureLayers.map((layer) => {
              const Icon = layer.icon;

              return (
                <div
                  key={layer.id}
                  className="flex items-center gap-3.5 rounded-2xl border border-[#eaecf4] bg-white px-4 py-3 shadow-[0_6px_20px_rgba(15,23,42,0.03)] transition hover:border-[#d7dced]"
                >
                  <div
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${layer.iconBoxClass}`}
                  >
                    <Icon
                      className={`h-4 w-4 stroke-[2.2] ${layer.iconClass}`}
                      aria-hidden="true"
                    />
                  </div>

                  <div className="min-w-0">
                    <h3 className="text-[12px] font-extrabold leading-snug text-[#0c1438]">
                      {layer.title}
                    </h3>
                    <p className="mt-0.5 text-[10.5px] leading-snug text-[#4b5563]">
                      {layer.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right rounded hardware photograph with compatibility callout */}
        <div className="lg:col-span-6">
          <div className="relative flex min-h-[340px] h-full w-full flex-col justify-end overflow-hidden rounded-[28px] border border-[#eaecf4] bg-[#262b2c] p-5 shadow-[0_14px_34px_rgba(15,23,42,0.08)] sm:min-h-[420px] sm:p-6">
            <Image
              src={sectionContent.image}
              alt={sectionContent.imageAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-center"
            />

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
    </section>
  );
}