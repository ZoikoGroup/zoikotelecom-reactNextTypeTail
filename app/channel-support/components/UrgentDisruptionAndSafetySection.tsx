import Image from "next/image";
import { AlertTriangle, Heart, Phone, type LucideIcon } from "lucide-react";

const sectionContent = {
  id: "urgent-disruption-and-safety",
  step: "05",
  eyebrow: "URGENT IMPACT",
  headingPrefix: "Urgent disruption ",
  headingAccent: "& safety",
  description: "When services are down or people could be at risk.",
  bgImage: "/Images/channel/2.jpg",
  bgAlt:
    "Earth horizon at night illuminated by city lights under a dark violet and magenta glow",
} as const;

interface UrgentSafetyCardItem {
  id:
    | "tell-us-the-impact-first"
    | "telecare-or-999-reliance"
    | "in-an-emergency-call-999";
  title: string;
  description: string;
  icon: LucideIcon;
  iconBgClass: string;
}

const urgentSafetyCards: readonly UrgentSafetyCardItem[] = [
  {
    id: "tell-us-the-impact-first",
    title: "Tell us the impact first",
    description:
      "Network, SIM, voice, security or provisioning — and how many users are affected. A person sets the severity.",
    icon: AlertTriangle,
    iconBgClass: "bg-[#e1187d] text-white",
  },
  {
    id: "telecare-or-999-reliance",
    title: "Telecare or 999 reliance",
    description:
      "If anyone relies on the service for telecare or emergency calls, say so straight away so it’s reviewed by a person.",
    icon: Heart,
    iconBgClass: "bg-[#7c3aed] text-white",
  },
  {
    id: "in-an-emergency-call-999",
    title: "In an emergency, call 999",
    description:
      "This support route isn’t an emergency service. If someone is in danger, call 999.",
    icon: Phone,
    iconBgClass: "bg-[#2f6df6] text-white",
  },
] as const;

export default function UrgentDisruptionAndSafetySection() {
  return (
    <section
      id={sectionContent.id}
      className="relative w-full overflow-hidden bg-[#120b24] px-4 py-16 text-white sm:px-8 lg:px-12"
    >
      {/* Background Earth night photo & dark violet-magenta gradient overlay */}
      <div className="absolute inset-0">
        <Image
          src={sectionContent.bgImage}
          alt={sectionContent.bgAlt}
          fill
          sizes="100vw"
          className="object-cover object-center opacity-65"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#130d2e]/85 via-[#1e123b]/70 to-[#591548]/80" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0f0a24]/75 via-transparent to-[#130c29]/85" />
      </div>

      <div className="relative mx-auto max-w-[1120px]">
        {/* Centered section header */}
        <div className="mx-auto max-w-[660px] text-center">
          <p className="flex items-center justify-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em]">
            <span className="italic text-[#e093b9]">{sectionContent.step}</span>
            <span className="text-[#e8b4d0]">{sectionContent.eyebrow}</span>
          </p>

          <h2 className="mt-2.5 text-3xl font-extrabold tracking-[-0.025em] text-white sm:text-4xl lg:text-[40px] lg:leading-[1.14]">
            {sectionContent.headingPrefix}
            <span className="text-[#f472b6]">
              {sectionContent.headingAccent}
            </span>
          </h2>

          <p className="mt-2 text-[12px] leading-[1.55] text-white/80">
            {sectionContent.description}
          </p>
        </div>

        {/* Three-column glass cards */}
        <div className="mt-9 grid grid-cols-1 gap-6 md:grid-cols-3">
          {urgentSafetyCards.map((card) => {
            const Icon = card.icon;

            return (
              <article
                key={card.id}
                className="flex flex-col rounded-[24px] border border-white/15 bg-white/[0.08] p-6 shadow-[0_12px_32px_rgba(10,8,24,0.3)] backdrop-blur-md"
              >
                <span
                  className={`inline-flex h-9 w-9 items-center justify-center rounded-xl shadow-sm ${card.iconBgClass}`}
                >
                  <Icon className="h-4 w-4 stroke-[2.2]" aria-hidden="true" />
                </span>

                <h3 className="mt-4 text-[15px] font-extrabold leading-snug tracking-[-0.015em] text-white">
                  {card.title}
                </h3>

                <p className="mt-2 text-[11px] leading-[1.6] text-white/80">
                  {card.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
