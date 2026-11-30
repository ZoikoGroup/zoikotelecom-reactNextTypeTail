import { Lock, MapPin, Users, type LucideIcon } from "lucide-react";
import SectionHeading, { Accent } from "./SectionHeading";

const SAFEGUARDS: readonly {
  title: string;
  text: string;
  icon: LucideIcon;
  border: string;
  tint: string;
}[] = [
  {
    title: "Data roles",
    text: "Your legal team decides who controls and processes data, and whether a DPIA is needed.",
    icon: Users,
    border: "border-[#E6007E]",
    tint: "bg-[#FDE6F2] text-[#E6007E]",
  },
  {
    title: "Worker & location privacy",
    text: "Location data that identifies people needs a clear purpose and notices.",
    icon: MapPin,
    border: "border-[#8B5CF6]",
    tint: "bg-[#F0E8FF] text-[#7C3AED]",
  },
  {
    title: "Device updates & credentials",
    text: "Secure updates and credential handling are reviewed before deployment.",
    icon: Lock,
    border: "border-[#3D6BF0]",
    tint: "bg-[#E6EEFF] text-[#3D6BF0]",
  },
];

export default function BoundariesSection() {
  return (
    <section className="w-full bg-[#F4F5FB] py-16 md:py-20">
      <div className="mx-auto w-full max-w-[1300px] px-4 sm:px-6 lg:px-8">
        <SectionHeading
          align="center"
          number="04"
          eyebrow="Boundaries"
          title={
            <>
              Privacy, security <Accent>&amp; delivery</Accent>
            </>
          }
          description="These are design safeguards — not evidence of audits."
        />

        <ul className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {SAFEGUARDS.map(({ title, text, icon: Icon, border, tint }) => (
            <li
              key={title}
              className={`rounded-[14px] border-[1.5px] bg-white px-6 py-6 shadow-[0_10px_28px_-16px_rgba(20,27,92,0.2)] ${border}`}
            >
              <span className={`flex h-9 w-9 items-center justify-center rounded-[10px] ${tint}`}>
                <Icon className="h-4 w-4" aria-hidden="true" />
              </span>
              <h3 className="mt-4 text-[14.5px] font-bold text-[#141B5C]">{title}</h3>
              <p className="mt-1.5 text-[12.5px] leading-[1.55] text-[#64748B]">{text}</p>
            </li>
          ))}
        </ul>

        <p className="mt-6 flex flex-wrap items-center justify-center gap-2.5 text-center text-[12.5px] text-[#4A5568]">
          <span className="rounded-[5px] bg-[#EEF0F8] px-2 py-1 text-[9.5px] font-bold uppercase tracking-[0.08em] text-[#4B5480]">
            Not live
          </span>
          Pilots and live device dashboards are future features, each needing
          separate approval.
        </p>
      </div>
    </section>
  );
}
