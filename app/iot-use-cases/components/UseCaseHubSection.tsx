"use client";

import { useState } from "react";
import Image from "next/image";
import { Activity, Gauge, LayoutGrid, MapPin, Minus, Plus, type LucideIcon } from "lucide-react";
import SectionHeading, { Accent } from "./SectionHeading";

type Category = "track" | "monitor" | "measure";

const FILTERS: readonly { id: Category | "all"; label: string; icon: LucideIcon }[] = [
  { id: "all", label: "All examples", icon: LayoutGrid },
  { id: "track", label: "Track", icon: MapPin },
  { id: "monitor", label: "Monitor", icon: Activity },
  { id: "measure", label: "Measure", icon: Gauge },
];

const CATEGORY_STYLE: Record<Category, { badge: string; chip: string }> = {
  track: { badge: "bg-[#FDE6F2] text-[#C0168C]", chip: "bg-[#FDF0F7] text-[#C0168C]" },
  monitor: { badge: "bg-[#EEE8FF] text-[#6D28D9]", chip: "bg-[#F5F0FF] text-[#6D28D9]" },
  measure: { badge: "bg-[#E6EEFF] text-[#2F5BD8]", chip: "bg-[#EEF3FF] text-[#2F5BD8]" },
};

const EXAMPLES: readonly {
  id: string;
  category: Category;
  title: string;
  text: string;
  tags: string[];
  consider: string[];
  image: string;
  alt: string;
}[] = [
  {
    id: "fleet",
    category: "track",
    title: "Fleet & mobile assets",
    text: "Location and status for vehicles and movable equipment.",
    tags: ["Vehicles", "Trailers", "Movable assets"],
    consider: [
      "Which countries and routes devices travel through",
      "Power source — wired in or battery",
      "Driver and worker privacy before any data is collected",
    ],
    image: "fleet-mobile",
    alt: "Lorry driving on an open road",
  },
  {
    id: "facilities",
    category: "monitor",
    title: "Facilities & smart buildings",
    text: "Sensors that watch conditions across a site.",
    tags: ["Temperature", "HVAC diagnostics", "Leak alerts"],
    consider: [
      "Indoor signal in basements and plant rooms",
      "Separation between building systems and IT networks",
      "Who responds when an alert is raised",
    ],
    image: "facilities",
    alt: "Glass office towers seen from below",
  },
  {
    id: "utilities",
    category: "measure",
    title: "Utilities & metering",
    text: "Meters that report readings at set intervals.",
    tags: ["Meter reads", "Intervals", "Power budget"],
    consider: [
      "Reading frequency and the data volume it creates",
      "Battery life over many years in the field",
      "Device placement in cupboards or underground",
    ],
    image: "utilities",
    alt: "Electricity pylons at sunset",
  },
  {
    id: "industrial",
    category: "monitor",
    title: "Industrial & equipment",
    text: "Read-only monitoring of machines and their condition.",
    tags: ["Condition", "Maintenance", "Environment"],
    consider: [
      "Read-only access — no remote control of machines",
      "Security of the gateway and its updates",
      "What happens if the connection drops",
    ],
    image: "industrial",
    alt: "Engineer working beside industrial test equipment",
  },
  {
    id: "logistics",
    category: "measure",
    title: "Logistics & cold chain",
    text: "Temperature and handling readings as goods move.",
    tags: ["Temperature", "Excursions", "Custody"],
    consider: [
      "Whether readings are stored and sent later when offline",
      "Coverage inside vehicles, containers and warehouses",
      "How long records must be kept",
    ],
    image: "logistics",
    alt: "Warehouse aisles stacked with stock",
  },
  {
    id: "agriculture",
    category: "measure",
    title: "Agriculture & remote sites",
    text: "Sensors in fields and remote places.",
    tags: ["Soil", "Weather", "Water"],
    consider: [
      "Rural coverage — checked per site, never assumed",
      "Low-power networks for infrequent readings",
      "Weatherproofing and solar or battery power",
    ],
    image: "agriculture",
    alt: "Fields at sunrise",
  },
  {
    id: "healthcare",
    category: "monitor",
    title: "Healthcare-adjacent",
    text: "Non-clinical devices around care settings, such as environment sensors.",
    tags: ["Room conditions", "Equipment status"],
    consider: [
      "Non-clinical use only — not medical devices",
      "No patient records or health data sent through the device",
      "Approvals needed from the care setting first",
    ],
    image: "healthcare",
    alt: "Clinician holding a phone",
  },
];

export default function UseCaseHubSection() {
  const [filter, setFilter] = useState<Category | "all">("all");
  const [openId, setOpenId] = useState<string | null>(null);
  const visible = EXAMPLES.filter((e) => filter === "all" || e.category === filter);

  return (
    <section id="examples" className="w-full scroll-mt-24 bg-white py-16 md:py-20">
      <div className="mx-auto w-full max-w-[1300px] px-4 sm:px-6 lg:px-8">
        <SectionHeading
          number="01"
          eyebrow="Use-case hub"
          title={
            <>
              Seven settings, <Accent>seven sets of questions</Accent>
            </>
          }
          description="Filter by what you want to do. Open any card to see what to consider."
        />

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <div role="group" aria-label="Filter examples" className="flex flex-wrap gap-2">
            {FILTERS.map(({ id, label, icon: Icon }) => {
              const active = filter === id;
              return (
                <button
                  key={id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(id)}
                  className={`inline-flex h-9 items-center gap-1.5 rounded-full border px-4 text-[12px] font-bold transition-colors ${
                    active
                      ? "border-[#141B5C] bg-[#141B5C] text-white"
                      : "border-[#E2E5F0] bg-white text-[#141B5C] hover:border-[#C8CDE0]"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  {label}
                </button>
              );
            })}
          </div>
          <p aria-live="polite" className="text-[11.5px] text-[#7A82A0]">
            {visible.length} {visible.length === 1 ? "example" : "examples"} shown
          </p>
        </div>

        <ul className="mt-6 grid grid-cols-1 items-start gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((e) => {
            const style = CATEGORY_STYLE[e.category];
            const isOpen = openId === e.id;
            const panelId = `consider-${e.id}`;
            return (
              <li
                key={e.id}
                className="overflow-hidden rounded-[14px] border border-[#ECEEF6] bg-white shadow-[0_10px_28px_-16px_rgba(20,27,92,0.22)]"
              >
                <div className="relative aspect-[385/190] w-full">
                  <Image
                    src={`/Images/iot-use-cases/${e.image}.webp`}
                    alt={e.alt}
                    fill
                    sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
                    className="object-cover"
                  />
                  <div className="absolute bottom-0 left-4 flex translate-y-1/2 gap-1.5">
                    <span className={`rounded-[4px] px-1.5 py-0.5 text-[8.5px] font-bold uppercase tracking-[0.08em] ${style.badge}`}>
                      {e.category}
                    </span>
                    <span className="rounded-[4px] bg-white px-1.5 py-0.5 text-[8.5px] font-bold uppercase tracking-[0.08em] text-[#4B5480] shadow-sm">
                      Illustrative
                    </span>
                  </div>
                </div>
                <div className="px-5 pb-5 pt-6">
                  <h3 className="text-[15px] font-bold text-[#141B5C]">{e.title}</h3>
                  <p className="mt-1.5 text-[12.5px] leading-[1.5] text-[#64748B]">{e.text}</p>
                  <ul className="mt-3 flex flex-wrap gap-1.5">
                    {e.tags.map((t) => (
                      <li key={t} className={`rounded-full px-2.5 py-1 text-[10px] font-semibold ${style.chip}`}>
                        {t}
                      </li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenId(isOpen ? null : e.id)}
                    className="mt-4 inline-flex items-center gap-1 text-[12px] font-bold text-[#E6007E] hover:underline"
                  >
                    What to consider
                    {isOpen ? (
                      <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                  </button>
                  {isOpen && (
                    <ul id={panelId} className="mt-3 space-y-1.5 border-t border-[#F1F2F8] pt-3">
                      {e.consider.map((c) => (
                        <li key={c} className="flex gap-2 text-[12px] leading-[1.5] text-[#4A5568]">
                          <span aria-hidden="true" className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-[#E6007E]" />
                          {c}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
