import { AlertTriangle, Bell, Layers, Wrench, type LucideIcon } from "lucide-react";
import SectionHeading, { Accent } from "./SectionHeading";

const FEATURES: readonly { title: string; text: string; icon: LucideIcon }[] = [
  { title: "Tracking dashboard", text: "An authenticated asset list for your organisation only.", icon: Layers },
  { title: "Geofences & alerts", text: "With accuracy thresholds, dwell time and human review to avoid false alarms.", icon: Bell },
  { title: "Installation", text: "Installer booking and tested device activation.", icon: Wrench },
];

export default function PlannedFeaturesSection() {
  return (
    <section className="w-full bg-[#F4F5FB] py-16 md:py-20">
      <div className="mx-auto w-full max-w-[1300px] px-4 sm:px-6 lg:px-8">
        <SectionHeading
          align="center"
          number="05"
          eyebrow="Future features"
          title={
            <>
              Planned, <Accent>not live</Accent>
            </>
          }
          description="Each will only launch after its own approvals and testing."
        />

        <ul className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {FEATURES.map(({ title, text, icon: Icon }) => (
            <li
              key={title}
              className="rounded-[14px] border border-[#ECEEF6] bg-white px-6 py-6 shadow-[0_10px_28px_-16px_rgba(20,27,92,0.2)]"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-[10px] bg-[#F1EEFF] text-[#6D5CE8]">
                <Icon className="h-4 w-4" aria-hidden="true" />
              </span>
              <h3 className="mt-4 text-[14.5px] font-bold text-[#141B5C]">{title}</h3>
              <p className="mt-1.5 text-[12.5px] leading-[1.55] text-[#64748B]">{text}</p>
              <span className="mt-4 inline-block rounded-[5px] bg-[#EEF0F8] px-2 py-1 text-[9.5px] font-bold uppercase tracking-[0.08em] text-[#4B5480]">
                Not live
              </span>
            </li>
          ))}
        </ul>

        <p className="mt-6 flex items-start gap-3 rounded-[12px] border border-[#F5D98B] bg-[#FFF9E8] px-5 py-4 text-[12.5px] leading-[1.55] text-[#6B5200]">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#D49A00]" aria-hidden="true" />
          <span>
            <strong className="font-bold">Older trackers:</strong> some rely on
            2G or 3G networks that are being switched off. We’ll review your
            devices before anything changes.
          </span>
        </p>
      </div>
    </section>
  );
}
