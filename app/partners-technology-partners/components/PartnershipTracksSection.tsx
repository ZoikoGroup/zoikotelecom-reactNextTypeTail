"use client";

import { useState } from "react";
import Image from "next/image";

export type PartnershipTrack = {
  id: string;
  label: string;
  buttonLabel: string;
  icon: string;
  iconBg: string;
  summary: string;
  reviewPoints: readonly string[];
};

export const PARTNERSHIP_TRACKS: readonly PartnershipTrack[] = [
  {
    id: "network-wholesale",
    label: "Network & wholesale",
    buttonLabel: "Network &\nwholesale",
    icon: "/Images/partners-technology-partners/icons/track-network-wholesale.svg",
    iconBg: "#EAF1FF",
    summary:
      "Carrier interconnects, wholesale capacity, backhaul, and network resilience proposals.",
    reviewPoints: [
      "Geographic coverage, PoP availability, and interconnect standards.",
      "Operational SLAs, escalation paths, and fault-handling processes.",
      "Commercial alignment and regulatory compliance in target regions.",
    ],
  },
  {
    id: "devices-cpe",
    label: "Devices & CPE",
    buttonLabel: "Devices & CPE",
    icon: "/Images/partners-technology-partners/icons/track-devices-cpe.svg",
    iconBg: "#FCE7F1",
    summary:
      "Routers, ONTs, handsets, and customer-premises hardware compatibility or supply.",
    reviewPoints: [
      "Hardware certifications, firmware lifecycle, and remote management support.",
      "Supply lead times, warranty terms, and UK/EU compliance standards.",
      "Suitability for residential or business broadband and voice lines.",
    ],
  },
  {
    id: "iot-m2m",
    label: "IoT / M2M",
    buttonLabel: "IoT / M2M",
    icon: "/Images/partners-technology-partners/icons/track-iot-m2m.svg",
    iconBg: "#F3EEFA",
    summary:
      "Connected sensors, telemetry hardware, eUICC/SIM platforms, and vertical IoT solutions.",
    reviewPoints: [
      "Connectivity profile, roaming footprint, and power/data requirements.",
      "Device provisioning, fleet management, and security architecture.",
      "Target sectors and deployment readiness.",
    ],
  },
  {
    id: "cloud-ucaas",
    label: "Cloud & UCaaS",
    buttonLabel: "Cloud & UCaaS",
    icon: "/Images/partners-technology-partners/icons/track-cloud-ucaas.svg",
    iconBg: "#FCEAF4",
    summary:
      "Hosted voice, SIP trunking interoperability, collaboration tools, and cloud platforms.",
    reviewPoints: [
      "Interoperability scope, SIP/SBC standards, and call-routing resilience.",
      "Data residency, uptime history, and support handover boundaries.",
      "How the proposition complements Zoiko business services.",
    ],
  },
  {
    id: "systems-integrations",
    label: "Systems & integrations",
    buttonLabel: "Systems &\nintegrations",
    icon: "/Images/partners-technology-partners/icons/track-systems-integrations.svg",
    iconBg: "#EEF0F5",
    summary:
      "BSS/OSS tooling, provisioning workflows, billing connectors, and operational automation.",
    reviewPoints: [
      "Problem statement, workflow fit, and integration boundaries.",
      "Security posture, access controls, and maintainability.",
      "Implementation effort vs operational value (no public sandbox is assumed).",
    ],
  },
  {
    id: "security-monitoring",
    label: "Security & monitoring",
    buttonLabel: "Security &\nmonitoring",
    icon: "/Images/partners-technology-partners/icons/track-security-monitoring.svg",
    iconBg: "#FCE7F1",
    summary:
      "Network observability, DDoS mitigation, endpoint security, and compliance tooling.",
    reviewPoints: [
      "Threat model coverage, telemetry requirements, and privacy impact.",
      "Incident response workflows and regulatory alignment.",
      "Deployment footprint across customer or core environments.",
    ],
  },
  {
    id: "implementation-services",
    label: "Implementation services",
    buttonLabel: "Implementation\nservices",
    icon: "/Images/partners-technology-partners/icons/track-implementation-services.svg",
    iconBg: "#EAF1FF",
    summary:
      "Field engineering, structured cabling, site surveys, and managed rollout support.",
    reviewPoints: [
      "Geographic coverage, engineer accreditations, and scheduling capacity.",
      "Health & safety standards, QA sign-off, and handover documentation.",
      "Experience supporting multi-site business deployments.",
    ],
  },
  {
    id: "research-innovation",
    label: "Research & innovation",
    buttonLabel: "Research &\ninnovation",
    icon: "/Images/partners-technology-partners/icons/track-research-innovation.svg",
    iconBg: "#F3EEFA",
    summary:
      "Early-stage trials, academic or industry R&D, and emerging connectivity concepts.",
    reviewPoints: [
      "Clear hypothesis, trial scope, and realistic timeline.",
      "Resource needs, data governance, and non-commercial boundaries.",
      "Alignment with Zoiko’s future service roadmap.",
    ],
  },
  {
    id: "other",
    label: "Other / not sure",
    buttonLabel: "Other / not sure",
    icon: "/Images/partners-technology-partners/icons/track-other.svg",
    iconBg: "#EEF0F5",
    summary:
      "Proposals spanning multiple tracks or an idea that doesn’t fit one category cleanly.",
    reviewPoints: [
      "Plain-language outline of what you build or want to explore together.",
      "Who your customers are and where they are primarily based.",
      "What a successful first conversation would clarify.",
    ],
  },
] as const;

export default function PartnershipTracksSection() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selectedTrack =
    PARTNERSHIP_TRACKS.find((t) => t.id === selectedId) ?? null;

  return (
    <section
      id="tracks"
      className="mx-auto w-full max-w-[1248px] px-6 py-[50px]"
    >
      {/* Section Header */}
      <div className="flex flex-col gap-[9px]">
        <p className="flex items-center gap-3">
          <span
            className="text-[28px] font-medium italic uppercase leading-none text-[#E8C9D8]"
            style={{ fontFamily: "var(--font-poppins), sans-serif" }}
          >
            01
          </span>
          <span
            className="text-[12.5px] font-bold uppercase tracking-[0.22em] text-[#A3237D]"
            style={{ fontFamily: "var(--font-poppins), sans-serif" }}
          >
            Partnership tracks
          </span>
        </p>

        <h2
          className="pt-px text-[32px] font-extrabold leading-[1.12] tracking-[-0.01em] text-[#0A1446] sm:text-[42px] sm:leading-[47px]"
          style={{ fontFamily: "var(--font-poppins), sans-serif" }}
        >
          Eight ways{" "}
          <span className="text-[#A3237D]">to collaborate</span>
        </h2>

        <p className="pt-[3px] text-[17px] leading-[27.2px] text-[#1E1B2E]">
          Pick a track to see what we’d review. Tracks aren’t exclusive — and
          “not sure” is fine.
        </p>
      </div>

      {/* Interactive Split Grid */}
      <div className="mt-7 grid grid-cols-1 items-start gap-[22px] lg:grid-cols-[1.1fr_1fr]">
        {/* Left 3x3 Track Selector Grid */}
        <div
          role="group"
          aria-label="Partnership tracks"
          className="grid grid-cols-1 gap-[10px] sm:grid-cols-2 md:grid-cols-3"
        >
          {PARTNERSHIP_TRACKS.map((track) => {
            const isSelected = selectedId === track.id;

            return (
              <button
                key={track.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() =>
                  setSelectedId((prev) => (prev === track.id ? null : track.id))
                }
                className={`flex min-h-[68px] cursor-pointer items-center gap-3 rounded-[18px] border px-[14px] py-[12px] text-left transition ${
                  isSelected
                    ? "border-[#E0127C] bg-[#FFF7FB] shadow-[0_6px_18px_rgba(224,18,124,0.12)]"
                    : "border-[#E3E8F4] bg-white hover:border-[#C7CFE6] hover:bg-[#FAFBFD]"
                }`}
              >
                <span
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px]"
                  style={{ backgroundColor: track.iconBg }}
                >
                  <Image
                    src={track.icon}
                    alt=""
                    width={18}
                    height={18}
                    className="h-[18px] w-[18px]"
                  />
                </span>
                <span
                  className="whitespace-pre-line text-[14px] font-bold leading-[1.28] text-[#0A1446]"
                  style={{ fontFamily: "var(--font-poppins), sans-serif" }}
                >
                  {track.buttonLabel}
                </span>
              </button>
            );
          })}
        </div>

        {/* Right Track Details Dark Card */}
        <div
          aria-live="polite"
          className="flex min-h-[276px] flex-col justify-between rounded-[30px] p-7 text-white"
          style={{
            background:
              "linear-gradient(170deg, #2A0A28 0%, #12081F 65%, #1B2A6B 100%)",
          }}
        >
          <div>
            <p
              className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#FF8FC4]"
              style={{ fontFamily: "var(--font-poppins), sans-serif" }}
            >
              Track details
            </p>

            <h3
              className="mt-1.5 text-[24px] font-extrabold leading-[1.2] tracking-[-0.01em] text-white"
              style={{ fontFamily: "var(--font-poppins), sans-serif" }}
            >
              {selectedTrack ? selectedTrack.label : "Choose a track"}
            </h3>

            <p className="mt-2 pb-3.5 text-[13.5px] leading-[21.6px] text-white/80">
              {selectedTrack
                ? selectedTrack.summary
                : "Pick one on the left."}
            </p>

            <div className="rounded-[14px] border border-dashed border-white/20 px-3 py-[11px]">
              {selectedTrack ? (
                <ul className="space-y-1.5 text-[13px] leading-[1.5] text-white/85">
                  {selectedTrack.reviewPoints.map((point) => (
                    <li key={point} className="flex items-start gap-2">
                      <span
                        aria-hidden="true"
                        className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF8FC4]"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-[13.5px] leading-[21.6px] text-white/70">
                  Details appear here.
                </p>
              )}
            </div>
          </div>

          <a
            href="#brief"
            className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-[12px] py-[12.5px] text-[15px] font-semibold text-white shadow-[0_10px_26px_rgba(224,18,124,0.4)] transition hover:brightness-110"
            style={{
              fontFamily: "var(--font-poppins), sans-serif",
              background:
                "linear-gradient(90deg, #F0168A 0%, #E0127C 50%, #C8106E 100%)",
            }}
          >
            <span>Build your enquiry brief</span>
            <Image
              src="/Images/partners-technology-partners/icons/btn-arrow-right.svg"
              alt=""
              width={16}
              height={16}
              className="h-4 w-4 shrink-0"
            />
          </a>
        </div>
      </div>
    </section>
  );
}
