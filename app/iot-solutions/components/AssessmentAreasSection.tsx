import { AlertTriangle, Globe, Lightbulb, Smartphone, UserRound, type LucideIcon } from "lucide-react";
import SectionHeading, { Accent } from "./SectionHeading";

const AREAS: readonly {
  category: string;
  title: string;
  text: string;
  tags: string[];
  icon: LucideIcon;
  iconTint: string;
}[] = [
  {
    category: "Connection",
    title: "Where devices will operate",
    text: "Tell us the countries and sites. We’ll check availability with network partners — nothing is assumed from a map.",
    tags: ["UK", "Several countries", "Indoor", "Remote sites"],
    icon: Globe,
    iconTint: "bg-gradient-to-br from-[#14B8A6] to-[#1E40AF] text-white",
  },
  {
    category: "Device",
    title: "Device readiness",
    text: "Radio type, bands and SIM form all affect suitability. Every device starts as “needs review”.",
    tags: ["Radio / bands", "Removable SIM", "Soldered SIM", "eUICC"],
    icon: Smartphone,
    iconTint: "bg-gradient-to-br from-[#6366F1] to-[#3730A3] text-white",
  },
  {
    category: "Data",
    title: "Data & privacy",
    text: "What data devices send, and who is responsible for it. Please don’t share raw location or personal records here.",
    tags: ["Data types", "Roles", "Retention"],
    icon: UserRound,
    iconTint: "bg-[#F3E8FF] text-[#9333EA]",
  },
  {
    category: "Continuity",
    title: "Power, fallback & security",
    text: "How critical is the device, and what happens if power or signal is lost?",
    tags: ["Criticality", "Battery", "Fallback", "Updates"],
    icon: Lightbulb,
    iconTint: "bg-gradient-to-br from-[#FB923C] to-[#E6007E] text-white",
  },
];

export default function AssessmentAreasSection() {
  return (
    <section className="w-full bg-white py-16 md:py-20">
      <div className="mx-auto w-full max-w-[1300px] px-4 sm:px-6 lg:px-8">
        <SectionHeading
          number="03"
          eyebrow="What we’ll assess"
          title={
            <>
              Four areas <Accent>to think about</Accent>
            </>
          }
          description="“Not sure” is always a fine answer. We won’t ask for device IDs like IMEI or ICCID in a public form."
        />

        <ul className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
          {AREAS.map(({ category, title, text, tags, icon: Icon, iconTint }) => (
            <li
              key={title}
              className="flex flex-col gap-5 rounded-[16px] border border-[#ECEEF6] bg-white px-6 py-6 shadow-[0_12px_30px_-18px_rgba(20,27,92,0.25)] sm:flex-row sm:px-7"
            >
              <span className="relative flex h-16 w-16 shrink-0 items-center justify-center">
                <span aria-hidden="true" className="absolute bottom-0 h-2 w-12 rounded-full bg-[#141B5C]/10 blur-[2px]" />
                <span className={`relative flex h-12 w-12 items-center justify-center rounded-full ${iconTint}`}>
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
              </span>
              <div>
                <p className="text-[9.5px] font-bold uppercase tracking-[0.12em] text-[#16A36A]">
                  {category}
                </p>
                <h3 className="mt-1 text-[15px] font-bold text-[#141B5C]">{title}</h3>
                <p className="mt-1.5 text-[12.5px] leading-[1.6] text-[#4A5568]">{text}</p>
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {tags.map((t) => (
                    <li
                      key={t}
                      className="rounded-[5px] border border-[#CDEEDD] bg-[#F3FBF7] px-2 py-1 text-[10px] font-semibold text-[#118555]"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ul>

        <p className="mt-6 flex items-start gap-3 rounded-[12px] border border-[#F5D98B] bg-[#FFF9E8] px-5 py-4 text-[12.5px] leading-[1.55] text-[#6B5200]">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#D49A00]" aria-hidden="true" />
          <span>
            <strong className="font-bold">Older devices:</strong> some trackers
            and modems rely on 2G or 3G networks that are being switched off.
            Tell us the radio type so we can review it.
          </span>
        </p>
      </div>
    </section>
  );
}
