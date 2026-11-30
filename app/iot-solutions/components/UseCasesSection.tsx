import Image from "next/image";
import { Users } from "lucide-react";
import SectionHeading, { Accent } from "./SectionHeading";

const USE_CASES = [
  {
    label: "01 / Tracking",
    title: "Asset tracking",
    text: "Know where vehicles, trailers or equipment are — subject to device and coverage.",
    tags: ["GNSS", "Battery", "Mobility"],
    image: "/Images/iot-solutions/asset-tracking.webp",
    alt: "Warehouse aisles stacked with stock",
  },
  {
    label: "02 / Telemetry",
    title: "Sensors & telemetry",
    text: "Send readings from sensors on a schedule or when something changes.",
    tags: ["Data volume", "Power"],
    image: "/Images/iot-solutions/sensors-telemetry.webp",
    alt: "Close-up of a sensor circuit board",
  },
  {
    label: "03 / Fixed site",
    title: "Fixed-site monitoring",
    text: "Meters, kiosks and building systems in one place.",
    tags: ["Indoor signal", "Mains power"],
    image: "/Images/iot-solutions/fixed-site.webp",
    alt: "Glass office buildings seen from below",
  },
  {
    label: "04 / Equipment",
    title: "Connected equipment",
    text: "Machines that report status or need remote support.",
    tags: ["Criticality", "Security"],
    image: "/Images/iot-solutions/connected-equipment.webp",
    alt: "Engineer sketching beside a toolbox and equipment",
  },
] as const;

export default function UseCasesSection() {
  return (
    <section id="use-cases" className="w-full scroll-mt-24 bg-[#F4F5FB] py-16 md:py-20">
      <div className="mx-auto w-full max-w-[1300px] px-4 sm:px-6 lg:px-8">
        <SectionHeading
          number="02"
          eyebrow="Use cases"
          title={
            <>
              Start with <Accent>the task</Accent>
            </>
          }
          description="Examples only — not customer stories or proof of deployments."
        />

        <ul className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
          {USE_CASES.map((u) => (
            <li
              key={u.title}
              className="relative flex aspect-[287/380] flex-col justify-end overflow-hidden rounded-[16px] bg-[#141B5C] shadow-[0_14px_30px_-16px_rgba(20,27,92,0.45)]"
            >
              <Image
                src={u.image}
                alt={u.alt}
                fill
                sizes="(min-width: 1024px) 300px, (min-width: 640px) 50vw, 100vw"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0B1033] via-[#0B1033]/75 to-transparent"
              />
              <div className="relative px-5 pb-5">
                <p className="text-[9.5px] font-bold uppercase tracking-[0.1em] text-[#5EEAD4]">
                  {u.label}
                </p>
                <h3 className="mt-1.5 text-[17px] font-bold text-white">{u.title}</h3>
                <p className="mt-1.5 text-[12px] leading-[1.5] text-white/75">{u.text}</p>
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {u.tags.map((t) => (
                    <li
                      key={t}
                      className="rounded-full bg-white/15 px-2.5 py-1 text-[10px] font-semibold text-white"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ul>

        <p className="mt-6 flex items-start gap-3 rounded-[12px] border border-[#F5D98B] bg-[#FFF9E8] px-5 py-4 text-[12.5px] leading-[1.55] text-[#8A4A00]">
          <Users className="mt-0.5 h-4 w-4 shrink-0 text-[#7A5A00]" aria-hidden="true" />
          Tracking vehicles or equipment can reveal where people are. Monitoring
          staff isn’t a general feature — it needs its own privacy and legal
          review.
        </p>
      </div>
    </section>
  );
}
