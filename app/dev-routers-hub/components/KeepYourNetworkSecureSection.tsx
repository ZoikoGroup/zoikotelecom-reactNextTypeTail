import Image from "next/image";
import { Lock, ShieldCheck, Wifi, type LucideIcon } from "lucide-react";

const sectionContent = {
  id: "keep-your-network-secure",
  step: "05",
  eyebrow: "SECURITY",
  headingPrefix: "Keep your network ",
  headingAccent: "secure",
  description: "Simple steps that make a real difference.",
  bgImage: "/Images/dev/5.jpg",
  bgAlt:
    "Server rack and structured network cabling under dark violet and magenta lighting",
} as const;

interface SecurityCardItem {
  id: "unique-admin-password" | "wpa2-wpa3-guest-wifi" | "firmware-updates";
  title: string;
  description: string;
  icon: LucideIcon;
  iconBgClass: string;
}

const securityCards: readonly SecurityCardItem[] = [
  {
    id: "unique-admin-password",
    title: "Unique admin password",
    description:
      "Change any default router admin password, and use two-step verification if the app offers it.",
    icon: Lock,
    iconBgClass: "bg-[#e1187d] text-white",
  },
  {
    id: "wpa2-wpa3-guest-wifi",
    title: "WPA2 / WPA3 & guest Wi-Fi",
    description:
      "Use WPA2 or WPA3 encryption, and a separate guest network for visitors and smart devices.",
    icon: Wifi,
    iconBgClass: "bg-[#7c3aed] text-white",
  },
  {
    id: "firmware-updates",
    title: "Firmware updates",
    description:
      "Keep firmware up to date and check how long the maker supports your exact model.",
    icon: ShieldCheck,
    iconBgClass: "bg-[#2f6df6] text-white",
  },
] as const;

export default function KeepYourNetworkSecureSection() {
  return (
    <section
      id={sectionContent.id}
      className="relative w-full overflow-hidden bg-[#1b152b] px-4 py-16 text-white sm:px-8 lg:px-12"
    >
      {/* Background rack photo & dark plum-violet gradient overlay */}
      <div className="absolute inset-0">
        <Image
          src={sectionContent.bgImage}
          alt={sectionContent.bgAlt}
          fill
          sizes="100vw"
          className="object-cover object-center opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#191432]/85 via-[#22183b]/75 to-[#5e174b]/80" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#16112b]/70 via-transparent to-[#140f26]/80" />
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

        {/* Three-column glass security cards */}
        <div className="mt-9 grid grid-cols-1 gap-6 md:grid-cols-3">
          {securityCards.map((card) => {
            const Icon = card.icon;

            return (
              <article
                key={card.id}
                className="flex flex-col rounded-[24px] border border-white/15 bg-white/[0.08] p-6 shadow-[0_12px_32px_rgba(10,8,24,0.28)] backdrop-blur-md"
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
