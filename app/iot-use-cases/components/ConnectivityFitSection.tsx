import { AlertTriangle, Building, Globe, Smartphone, type LucideIcon } from "lucide-react";
import SectionHeading, { Accent } from "./SectionHeading";

const OPTIONS: readonly {
  type: string;
  title: string;
  text: string;
  goodFor: string;
  check: string;
  icon: LucideIcon;
  iconTint: string;
  label: string;
}[] = [
  {
    type: "Cellular",
    title: "Mobile networks",
    text: "For devices that move or sit where there’s mobile signal.",
    goodFor: "Moving assets, wide areas",
    check: "Bands, coverage, power",
    icon: Smartphone,
    iconTint: "bg-gradient-to-b from-[#A21CAF] to-[#E6007E] text-white",
    label: "text-[#E6007E]",
  },
  {
    type: "LPWAN",
    title: "Low-power wide-area",
    text: "For small, infrequent readings on long battery life.",
    goodFor: "Meters, remote sensors",
    check: "Gateways, data volume",
    icon: Globe,
    iconTint: "bg-gradient-to-br from-[#6366F1] to-[#7C3AED] text-white",
    label: "text-[#6D28D9]",
  },
  {
    type: "Wired",
    title: "Fixed connections",
    text: "For devices that stay put near existing infrastructure.",
    goodFor: "Buildings, plant rooms",
    check: "Cabling, site access",
    icon: Building,
    iconTint: "bg-gradient-to-br from-[#3D6BF0] to-[#1E40AF] text-white",
    label: "text-[#2F5BD8]",
  },
];

export default function ConnectivityFitSection() {
  return (
    <section className="w-full bg-[#F4F5FB] py-16 md:py-20">
      <div className="mx-auto w-full max-w-[1300px] px-4 sm:px-6 lg:px-8">
        <SectionHeading
          align="center"
          number="02"
          eyebrow="Connectivity fit"
          title={
            <>
              Which kind of <Accent>connection?</Accent>
            </>
          }
          description="A guided checklist, not a live network checker — no technology or device is auto-approved."
        />

        <ul className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {OPTIONS.map(({ type, title, text, goodFor, check, icon: Icon, iconTint, label }) => (
            <li
              key={title}
              className="rounded-[14px] border border-[#ECEEF6] bg-white px-6 py-6 shadow-[0_10px_28px_-16px_rgba(20,27,92,0.2)]"
            >
              <span className="relative flex h-14 w-14 items-center justify-center">
                <span aria-hidden="true" className="absolute bottom-0 h-2 w-11 rounded-full bg-[#141B5C]/10 blur-[2px]" />
                <span className={`relative flex h-11 w-11 items-center justify-center rounded-[12px] ${iconTint}`}>
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
              </span>
              <p className={`mt-4 text-[9.5px] font-bold uppercase tracking-[0.12em] ${label}`}>{type}</p>
              <h3 className="mt-1 text-[15px] font-bold text-[#141B5C]">{title}</h3>
              <p className="mt-1.5 text-[12.5px] leading-[1.55] text-[#64748B]">{text}</p>
              <dl className="mt-4 grid grid-cols-[80px_1fr] gap-y-1.5 text-[11.5px]">
                <dt className="text-[9.5px] font-bold uppercase tracking-[0.1em] text-[#7A82A0]">Good for</dt>
                <dd className="text-[#3B4466]">{goodFor}</dd>
                <dt className="text-[9.5px] font-bold uppercase tracking-[0.1em] text-[#7A82A0]">Check</dt>
                <dd className="text-[#3B4466]">{check}</dd>
              </dl>
            </li>
          ))}
        </ul>

        <div className="mt-6 flex items-start gap-4 rounded-[14px] bg-gradient-to-r from-[#141B5C] to-[#2A1A6E] px-5 py-5 sm:items-center sm:px-6">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] bg-[#FBBF24] text-[#141B5C]">
            <AlertTriangle className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <p className="text-[14px] font-bold text-white">Older networks are changing</p>
            <p className="mt-0.5 text-[12.5px] leading-[1.5] text-white/70">
              UK 3G has been switched off, and plans for 2G need reviewing. If
              your devices rely on either, tell us the radio type and module so
              we can check.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
