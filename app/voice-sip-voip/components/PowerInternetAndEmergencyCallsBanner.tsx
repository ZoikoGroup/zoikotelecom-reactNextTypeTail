import { AlertTriangle, Check } from "lucide-react";

const bannerContent = {
  id: "power-internet-emergency-calls",
  heading: "Power, internet and emergency calls",
  description:
    "IP calling depends on power and an internet connection. If either fails, calls can stop — including calls to emergency services. We review this with you before any migration.",
} as const;

interface ReviewCheckpointPill {
  id: string;
  label: string;
}

const reviewCheckpoints: readonly ReviewCheckpointPill[] = [
  { id: "backup-power", label: "Backup power" },
  { id: "alternative-way-to-call", label: "Alternative way to call" },
  { id: "emergency-location-per-site", label: "Emergency location per site" },
  { id: "alarms-and-telecare", label: "Alarms & telecare" },
] as const;

export default function PowerInternetAndEmergencyCallsBanner() {
  return (
    <section
      id={bannerContent.id}
      className="w-full bg-gradient-to-r from-[#1c0732] via-[#170933] to-[#111547] px-4 py-8 text-white sm:px-8 lg:px-12"
    >
      <div className="mx-auto flex max-w-[1120px] items-start gap-4 sm:gap-5">
        {/* Left amber warning badge */}
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#ffc25c] text-[#1c0732] shadow-[0_6px_18px_rgba(255,194,92,0.22)]">
          <AlertTriangle className="h-5 w-5 stroke-[2.2]" aria-hidden="true" />
        </div>

        {/* Right heading, safety notice & review pills */}
        <div className="min-w-0 flex-1">
          <h2 className="text-[16px] font-extrabold leading-snug tracking-[-0.015em] text-white sm:text-[17px]">
            {bannerContent.heading}
          </h2>

          <p className="mt-1 max-w-[780px] text-[11.5px] leading-[1.55] text-white/75 sm:text-[12px]">
            {bannerContent.description}
          </p>

          <ul className="mt-3.5 flex flex-wrap items-center gap-2">
            {reviewCheckpoints.map((item) => (
              <li
                key={item.id}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#2a1c4d]/85 px-3 py-1 text-[10px] font-semibold text-white/90"
              >
                <Check
                  className="h-3 w-3 shrink-0 stroke-[2.5] text-[#f59e0b]"
                  aria-hidden="true"
                />
                <span>{item.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
