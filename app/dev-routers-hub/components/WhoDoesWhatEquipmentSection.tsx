import { ChevronRight } from "lucide-react";

const sectionContent = {
  id: "who-does-what",
  step: "01",
  eyebrow: "EQUIPMENT EXPLAINED",
  headingPrefix: "Who does ",
  headingAccent: "what",
  description: "Four boxes that often get confused.",
} as const;

type EquipmentCardId = "ont" | "router" | "hub" | "mesh";

interface EquipmentCardItem {
  id: EquipmentCardId;
  eyebrow: string;
  eyebrowClass: string;
  title: string;
  description: string;
  bannerBgClass: string;
}

const equipmentCards: readonly EquipmentCardItem[] = [
  {
    id: "ont",
    eyebrow: "ONT",
    eyebrowClass: "text-[#e1187d]",
    title: "Optical network terminal",
    description: "Ends the full-fibre line inside your home. It isn’t Wi-Fi.",
    bannerBgClass: "bg-[#fce7f3]",
  },
  {
    id: "router",
    eyebrow: "ROUTER",
    eyebrowClass: "text-[#2563eb]",
    title: "Your local network",
    description: "Connects your devices to each other and to the internet.",
    bannerBgClass: "bg-[#e8effd]",
  },
  {
    id: "hub",
    eyebrow: "HUB",
    eyebrowClass: "text-[#7c3aed]",
    title: "Combined box",
    description: "Often a router plus Wi-Fi, sometimes with a modem built in.",
    bannerBgClass: "bg-[#f1ebf9]",
  },
  {
    id: "mesh",
    eyebrow: "MESH",
    eyebrowClass: "text-[#9d174d]",
    title: "Extra Wi-Fi points",
    description: "Spreads Wi-Fi to more rooms — not more line speed.",
    bannerBgClass: "bg-[#fce7f3]",
  },
] as const;

interface SignalFlowNode {
  id:
    | "broadband-line"
    | "ont-or-modem"
    | "router-hub"
    | "mesh-optional"
    | "your-devices";
  label: string;
  dotClass: string;
}

const signalFlowNodes: readonly SignalFlowNode[] = [
  {
    id: "broadband-line",
    label: "Broadband line",
    dotClass: "bg-[#e1187d]",
  },
  {
    id: "ont-or-modem",
    label: "ONT or modem",
    dotClass: "bg-[#e1187d]",
  },
  {
    id: "router-hub",
    label: "Router / hub",
    dotClass: "bg-[#2f6df6]",
  },
  {
    id: "mesh-optional",
    label: "Mesh (optional)",
    dotClass: "bg-[#7c3aed]",
  },
  {
    id: "your-devices",
    label: "Your devices",
    dotClass: "bg-[#0c1438]",
  },
] as const;

function EquipmentDiagram({ id }: { id: EquipmentCardId }) {
  if (id === "ont") {
    return (
      <svg
        viewBox="0 0 240 68"
        className="h-[64px] w-full max-w-[230px] overflow-visible"
        fill="none"
        aria-hidden="true"
      >
        {/* Left dashed fibre line */}
        <line
          x1="14"
          y1="34"
          x2="96"
          y2="34"
          stroke="#e1187d"
          strokeWidth="2.4"
          strokeDasharray="4 4"
        />
        {/* Centre ONT box */}
        <rect
          x="98"
          y="10"
          width="44"
          height="48"
          rx="8"
          fill="white"
          stroke="#e1187d"
          strokeWidth="2.4"
        />
        <circle cx="120" cy="25" r="4" fill="#e1187d" />
        <line
          x1="110"
          y1="44"
          x2="130"
          y2="44"
          stroke="#cbd5e1"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        {/* Right solid line */}
        <line
          x1="144"
          y1="34"
          x2="226"
          y2="34"
          stroke="#2f6df6"
          strokeWidth="2.4"
        />
      </svg>
    );
  }

  if (id === "router") {
    return (
      <svg
        viewBox="0 0 240 68"
        className="h-[64px] w-full max-w-[230px] overflow-visible"
        fill="none"
        aria-hidden="true"
      >
        {/* Left & right antennas */}
        <line
          x1="92"
          y1="14"
          x2="92"
          y2="29"
          stroke="#2f6df6"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <line
          x1="148"
          y1="14"
          x2="148"
          y2="29"
          stroke="#2f6df6"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        {/* Router chassis */}
        <rect
          x="74"
          y="29"
          width="92"
          height="24"
          rx="8"
          fill="white"
          stroke="#2f6df6"
          strokeWidth="2.4"
        />
        {/* Status indicator dots */}
        <circle cx="94" cy="41" r="2.2" fill="#2f6df6" />
        <circle cx="106" cy="41" r="2.2" fill="#2f6df6" />
        <circle cx="118" cy="41" r="2.2" fill="#2f6df6" />
        <circle cx="130" cy="41" r="2.2" fill="#2f6df6" />
      </svg>
    );
  }

  if (id === "hub") {
    return (
      <svg
        viewBox="0 0 240 68"
        className="h-[64px] w-full max-w-[230px] overflow-visible"
        fill="none"
        aria-hidden="true"
      >
        {/* Combined hub box */}
        <rect
          x="93"
          y="10"
          width="54"
          height="48"
          rx="12"
          fill="white"
          stroke="#7c3aed"
          strokeWidth="2.4"
        />
        {/* Wi-Fi arcs + dot */}
        <path
          d="M108 31C114.6 25.6 125.4 25.6 132 31"
          stroke="#7c3aed"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M113 37C117.1 33.6 122.9 33.6 127 37"
          stroke="#7c3aed"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <circle cx="120" cy="43" r="2.4" fill="#7c3aed" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 240 68"
      className="h-[64px] w-full max-w-[230px] overflow-visible"
      fill="none"
      aria-hidden="true"
    >
      {/* Left mesh point */}
      <rect
        x="52"
        y="17"
        width="34"
        height="34"
        rx="8"
        fill="white"
        stroke="#9d174d"
        strokeWidth="2.4"
      />
      <circle cx="69" cy="34" r="3.4" fill="#9d174d" />

      {/* Dashed wireless link */}
      <line
        x1="88"
        y1="34"
        x2="152"
        y2="34"
        stroke="#b81d78"
        strokeWidth="2.2"
        strokeDasharray="4 4"
      />

      {/* Right mesh point */}
      <rect
        x="154"
        y="17"
        width="34"
        height="34"
        rx="8"
        fill="white"
        stroke="#9d174d"
        strokeWidth="2.4"
      />
      <circle cx="171" cy="34" r="3.4" fill="#9d174d" />
    </svg>
  );
}

export default function WhoDoesWhatEquipmentSection() {
  return (
    <section
      id={sectionContent.id}
      className="w-full bg-white px-4 py-14 sm:px-8 lg:px-12"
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

        {/* Four-column equipment cards */}
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {equipmentCards.map((card) => (
            <article
              key={card.id}
              className="flex flex-col rounded-[22px] border border-[#eceef6] bg-white p-4 shadow-[0_8px_24px_rgba(15,23,42,0.035)]"
            >
              {/* Top tinted schematic container */}
              <div
                className={`flex h-[108px] w-full items-center justify-center rounded-2xl px-3 ${card.bannerBgClass}`}
              >
                <EquipmentDiagram id={card.id} />
              </div>

              {/* Card text */}
              <div className="pt-4 pb-1">
                <p
                  className={`text-[8px] font-extrabold uppercase tracking-[0.16em] ${card.eyebrowClass}`}
                >
                  {card.eyebrow}
                </p>

                <h3 className="mt-1 text-[14.5px] font-extrabold leading-snug tracking-[-0.015em] text-[#0c1438]">
                  {card.title}
                </h3>

                <p className="mt-1 text-[10.5px] leading-[1.5] text-[#4b5563]">
                  {card.description}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom connection chain strip */}
        <div className="mt-5 rounded-[18px] bg-[#f4f5f9] px-4 py-3.5 sm:px-6">
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5">
            {signalFlowNodes.map((node, index) => (
              <div key={node.id} className="flex items-center gap-2 sm:gap-2.5">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#e5e8f2] bg-white px-3.5 py-1.5 text-[10px] font-bold text-[#0c1438] shadow-[0_1px_3px_rgba(15,23,42,0.03)]">
                  <span
                    className={`h-2 w-2 shrink-0 rounded-full ${node.dotClass}`}
                    aria-hidden="true"
                  />
                  <span>{node.label}</span>
                </span>

                {index < signalFlowNodes.length - 1 && (
                  <ChevronRight
                    className="h-3.5 w-3.5 shrink-0 stroke-[2.2] text-[#94a3b8]"
                    aria-hidden="true"
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
