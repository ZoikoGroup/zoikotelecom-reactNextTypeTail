import Image from "next/image";
import { Clock, FileText, Lock, Users, type LucideIcon } from "lucide-react";

const CHECKS: readonly { title: string; text: string; icon: LucideIcon }[] = [
  { title: "A clear, legitimate purpose", text: "Why you need the data, written down", icon: FileText },
  { title: "Notices for workers", text: "People know what’s collected and why — no consent shortcuts", icon: Users },
  { title: "Off-duty and private use", text: "Tracking paused where policy and law require", icon: Clock },
  { title: "Limited access & retention", text: "Only the right roles see data, for as long as needed", icon: Lock },
];

export default function PrivacyFirstSection() {
  return (
    <section className="grid w-full grid-cols-1 bg-[#0F1640] lg:grid-cols-[47.5%_52.5%]">
      <div className="relative min-h-[300px] sm:min-h-[380px]">
        <Image
          src="/Images/fleet-asset-tracking/privacy-team.webp"
          alt="Team discussing a plan around sticky notes on a wall"
          fill
          sizes="(min-width: 1024px) 48vw, 100vw"
          className="object-cover"
        />
      </div>

      <div className="px-6 py-14 sm:px-10 lg:px-12 lg:py-16">
        <div className="max-w-[560px]">
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#F472B6]">
            Privacy first
          </p>
          <h2 className="mt-3 text-[26px] font-extrabold leading-[1.2] tracking-[-0.02em] text-white sm:text-[30px]">
            Tracking assets can track people
          </h2>
          <p className="mt-3 text-[14px] leading-[1.6] text-white/75">
            Vehicle and equipment location can identify drivers and workers.
            These checks come before any data is collected.
          </p>

          <ul className="mt-7 space-y-5">
            {CHECKS.map(({ title, text, icon: Icon }) => (
              <li key={title} className="flex gap-4">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-white/10 text-[#F472B6]">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-[14px] font-bold text-white">{title}</h3>
                  <p className="mt-0.5 text-[12.5px] leading-[1.5] text-white/65">{text}</p>
                </div>
              </li>
            ))}
          </ul>

          <p className="mt-8 border-t border-white/10 pt-5 text-[12px] text-white/55">
            No driver rankings or personal scores are offered by default.
          </p>
        </div>
      </div>
    </section>
  );
}
