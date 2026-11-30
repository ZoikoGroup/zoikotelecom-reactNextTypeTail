import { Cpu, LocateFixed, Layers, Shield, Wifi, type LucideIcon } from "lucide-react";
import SectionHeading, { Accent } from "./SectionHeading";

const PARTS: readonly {
  title: string;
  text: string;
  icon: LucideIcon;
  tint: string;
}[] = [
  { title: "Tracker hardware", text: "The device fitted to the asset", icon: Cpu, tint: "bg-[#E3F8EE] text-[#16A36A]" },
  { title: "Positioning", text: "GNSS, cell, BLE or RFID", icon: LocateFixed, tint: "bg-[#E6EEFF] text-[#3D6BF0]" },
  { title: "Connectivity", text: "The SIM and network", icon: Wifi, tint: "bg-[#F0E8FF] text-[#8B5CF6]" },
  { title: "Platform", text: "Where data is viewed", icon: Layers, tint: "bg-[#FDE6F2] text-[#E6007E]" },
  { title: "Governance", text: "Privacy, roles and retention", icon: Shield, tint: "bg-[#FFEEDF] text-[#F07A1A]" },
];

export default function FivePartsSection() {
  return (
    <section className="w-full bg-white py-16 md:py-20">
      <div className="mx-auto w-full max-w-[1300px] px-4 sm:px-6 lg:px-8">
        <SectionHeading
          align="center"
          number="01"
          eyebrow="What tracking needs"
          title={
            <>
              Five parts <Accent>working together</Accent>
            </>
          }
          description="A SIM alone doesn’t track anything. Tracking depends on all five."
        />

        <ol className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
          {PARTS.map(({ title, text, icon: Icon, tint }, i) => (
            <li
              key={title}
              className="relative flex flex-col items-center rounded-[16px] border border-[#ECEEF6] bg-white px-4 py-7 text-center shadow-[0_10px_28px_-14px_rgba(20,27,92,0.18)]"
            >
              <span className={`flex h-11 w-11 items-center justify-center rounded-[12px] ${tint}`}>
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="mt-4 text-[14px] font-bold text-[#141B5C]">{title}</h3>
              <p className="mt-1 text-[12px] leading-[1.5] text-[#64748B]">{text}</p>
              {i < PARTS.length - 1 && (
                <span
                  aria-hidden="true"
                  className="absolute -right-[19px] top-1/2 hidden -translate-y-1/2 text-[18px] font-light text-[#C3C8DA] lg:block"
                >
                  +
                </span>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
