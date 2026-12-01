import Image from "next/image";
import { Lock, TriangleAlert, Users, type LucideIcon } from "lucide-react";

const sectionContent = {
  boundaries: {
    id: "built-in-boundaries",
    eyebrow: "SAFETY · PRIVACY · SECURITY",
    heading: "Built-in boundaries",
    description:
      "Safety-critical uses are out of scope, and personal data needs its own review.",
    image: "/Images/smart/3.png",
    imageAlt:
      "Glowing purple and magenta security shield with a central lock emblem over layered glass plates on a dark background",
  },
  deviceStates: {
    id: "honest-status",
    step: "04",
    eyebrow: "HONEST STATUS",
    headingPrefix: "Device states, ",
    headingAccent: "clearly named",
    description:
      "If dashboards are offered in future, these states stay distinct — with event time and received time shown.",
    statusBadge: "NOT LIVE",
    statusNote:
      "Live device dashboards, provisioning and alerting aren’t available.",
  },
} as const;

interface BoundaryItem {
  id: "security-baseline" | "personal-data" | "not-safety-critical";
  title: string;
  description: string;
  icon: LucideIcon;
}

const boundaryItems: readonly BoundaryItem[] = [
  {
    id: "security-baseline",
    title: "Security baseline",
    description:
      "Unique device identities, credential rotation and signed updates",
    icon: Lock,
  },
  {
    id: "personal-data",
    title: "Personal data",
    description: "Occupancy, staff or patient inference needs assessment",
    icon: Users,
  },
  {
    id: "not-safety-critical",
    title: "Not for safety-critical control",
    description:
      "Actuation, alarms, life safety and process control are excluded",
    icon: TriangleAlert,
  },
] as const;

interface DeviceStateItem {
  id: "online" | "stale" | "offline" | "maintenance" | "unknown";
  label: string;
  description: string;
  dotClass: string;
}

const deviceStates: readonly DeviceStateItem[] = [
  {
    id: "online",
    label: "Online",
    description: "Recently reporting",
    dotClass: "bg-[#10b981]",
  },
  {
    id: "stale",
    label: "Stale",
    description: "Reports are late",
    dotClass: "bg-[#f59e0b]",
  },
  {
    id: "offline",
    label: "Offline",
    description: "Not reporting",
    dotClass: "bg-[#94a3b8]",
  },
  {
    id: "maintenance",
    label: "Maintenance",
    description: "Expected downtime",
    dotClass: "bg-[#7c3aed]",
  },
  {
    id: "unknown",
    label: "Unknown",
    description: "Can’t be confirmed",
    dotClass: "bg-[#cbd5e1]",
  },
] as const;

export default function BuiltInBoundariesAndDeviceStatesSection() {
  return (
    <section
      aria-labelledby="built-in-boundaries-heading"
      className="w-full bg-[#f5f6fb] px-4 py-14 sm:px-8 lg:px-12"
    >
      <div className="mx-auto max-w-[1120px]">
        {/* Top split card: Built-in boundaries */}
        <div
          id={sectionContent.boundaries.id}
          className="grid grid-cols-1 overflow-hidden rounded-[28px] bg-[#12071d] shadow-[0_14px_34px_rgba(15,23,42,0.08)] lg:grid-cols-12"
        >
          {/* Left security shield visual */}
          <div className="relative min-h-[240px] w-full overflow-hidden bg-[#160724] sm:min-h-[300px] lg:col-span-6 lg:min-h-full">
            <Image
              src={sectionContent.boundaries.image}
              alt={sectionContent.boundaries.imageAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-center"
            />
          </div>

          {/* Right dark boundaries list */}
          <div className="flex flex-col justify-center bg-[#12071d] px-6 py-9 text-white sm:px-9 lg:col-span-6 lg:px-11 lg:py-10">
            <p className="text-[9px] font-bold uppercase tracking-[0.22em] text-[#e04892]">
              {sectionContent.boundaries.eyebrow}
            </p>

            <h2
              id="built-in-boundaries-heading"
              className="mt-2 text-2xl font-extrabold leading-[1.15] tracking-[-0.02em] text-white sm:text-[28px]"
            >
              {sectionContent.boundaries.heading}
            </h2>

            <p className="mt-2 text-[11px] leading-[1.55] text-white/65">
              {sectionContent.boundaries.description}
            </p>

            <div className="mt-5 space-y-3.5">
              {boundaryItems.map((item) => {
                const Icon = item.icon;

                return (
                  <div key={item.id} className="flex items-start gap-3">
                    <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[#e1187d]/25 bg-[#2a1232] text-[#f0529c]">
                      <Icon
                        className="h-3.5 w-3.5 stroke-[2.2]"
                        aria-hidden="true"
                      />
                    </div>

                    <div className="min-w-0">
                      <h3 className="text-[11.5px] font-bold leading-snug text-white">
                        {item.title}
                      </h3>
                      <p className="mt-0.5 text-[10px] leading-snug text-white/60">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom block: 04 HONEST STATUS — Device states, clearly named */}
        <div id={sectionContent.deviceStates.id} className="mt-12">
          <div>
            <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em]">
              <span className="italic text-[#e093b9]">
                {sectionContent.deviceStates.step}
              </span>
              <span className="text-[#9d175d]">
                {sectionContent.deviceStates.eyebrow}
              </span>
            </p>

            <h2 className="mt-2 text-3xl font-extrabold tracking-[-0.025em] text-[#0c1438] sm:text-[34px]">
              {sectionContent.deviceStates.headingPrefix}
              <span className="text-[#b81d78]">
                {sectionContent.deviceStates.headingAccent}
              </span>
            </h2>

            <p className="mt-1.5 text-[11.5px] leading-[1.55] text-[#4b5563]">
              {sectionContent.deviceStates.description}
            </p>
          </div>

          {/* Five-column device state cards */}
          <div className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-5">
            {deviceStates.map((state) => (
              <div
                key={state.id}
                className="rounded-2xl border border-[#eaecf4] bg-white px-4 py-3.5 shadow-[0_6px_18px_rgba(15,23,42,0.03)]"
              >
                <div className="flex items-center gap-2">
                  <span
                    className={`h-2 w-2 shrink-0 rounded-full ${state.dotClass}`}
                    aria-hidden="true"
                  />
                  <h3 className="text-[12px] font-extrabold leading-snug text-[#0c1438]">
                    {state.label}
                  </h3>
                </div>

                <p className="mt-1 text-[10.5px] leading-snug text-[#4b5563]">
                  {state.description}
                </p>
              </div>
            ))}
          </div>

          {/* Bottom NOT LIVE availability note */}
          <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5 text-center">
            <span className="inline-flex items-center rounded-md bg-[#eceff7] px-2.5 py-1 text-[8px] font-extrabold uppercase tracking-[0.14em] text-[#52607a]">
              {sectionContent.deviceStates.statusBadge}
            </span>
            <p className="text-[10.5px] text-[#64748b]">
              {sectionContent.deviceStates.statusNote}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
