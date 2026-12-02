import Image from "next/image";
import { Cog, Lock, ShieldCheck, Users, type LucideIcon } from "lucide-react";

const sectionContent = {
  id: "laptops-for-business",
  step: "06",
  eyebrow: "FOR BUSINESS",
  headingPrefix: "Laptops for ",
  headingAccent: "your team",
  description:
    "Tell us what you need — volumes, management and security services are confirmed separately.",
  bgImage: "/Images/laptops/7.jpg",
  bgAlt:
    "Team members working at desks with laptops in an open modern office under linear ceiling lights",
  securityNotice:
    "Never include device IDs, passwords or security keys in a public enquiry.",
} as const;

interface BusinessLaptopCardItem {
  id: "how-many-and-where" | "set-up-and-software" | "management-and-security";
  title: string;
  description: string;
  icon: LucideIcon;
  iconBgClass: string;
}

const businessLaptopCards: readonly BusinessLaptopCardItem[] = [
  {
    id: "how-many-and-where",
    title: "How many & where",
    description:
      "Number of devices, locations and the kind of work each team does.",
    icon: Users,
    iconBgClass: "bg-[#e1187d] text-white",
  },
  {
    id: "set-up-and-software",
    title: "Set-up & software",
    description:
      "Operating system, standard software and how devices should be set up.",
    icon: Cog,
    iconBgClass: "bg-[#7c3aed] text-white",
  },
  {
    id: "management-and-security",
    title: "Management & security",
    description:
      "Device management, encryption and repair expectations — discussed, not assumed.",
    icon: ShieldCheck,
    iconBgClass: "bg-[#2f6df6] text-white",
  },
] as const;

export default function LaptopsForYourTeamSection() {
  return (
    <section
      id={sectionContent.id}
      className="relative w-full overflow-hidden bg-[#1b152b] px-4 py-16 text-white sm:px-8 lg:px-12"
    >
      {/* Background office photo & dark plum-violet gradient overlay */}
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
        <div className="mx-auto max-w-[680px] text-center">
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

        {/* Three-column glass business cards */}
        <div className="mt-9 grid grid-cols-1 gap-6 md:grid-cols-3">
          {businessLaptopCards.map((card) => {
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

        {/* Bottom glass security notice strip */}
        <div className="mt-5 flex items-center gap-2.5 rounded-2xl border border-white/15 bg-white/[0.06] px-5 py-3.5 backdrop-blur-md">
          <Lock
            className="h-3.5 w-3.5 shrink-0 stroke-[2.2] text-[#e8b4d0]"
            aria-hidden="true"
          />
          <p className="text-[10.5px] font-medium leading-snug text-white/80">
            {sectionContent.securityNotice}
          </p>
        </div>
      </div>
    </section>
  );
}
