import Image from "next/image";
import {
  Check,
  CreditCard,
  FileText,
  Lock,
  Search,
  Truck,
  type LucideIcon,
} from "lucide-react";

const sectionContent = {
  id: "inspection-shipping-and-payout",
  step: "04",
  eyebrow: "IF A PROGRAMME GOES LIVE",
  headingPrefix: "Inspection, shipping ",
  headingAccent: "& payout",
  description:
    "How a future programme would need to work — none of these steps is live today.",
  bgImage: "/Images/trade/6.jpg",
  bgAlt:
    "Display of colourful gaming figurines under soft violet and magenta lighting",
  securityNotice:
    "Never send bank details, card numbers or your IMEI through a general contact form.",
} as const;

interface ProgrammeStepItem {
  id:
    | "estimate"
    | "send-safely"
    | "inspection"
    | "accept-or-decline"
    | "cash-or-credit";
  title: string;
  description: string;
  icon: LucideIcon;
  circleClass: string;
}

const programmeSteps: readonly ProgrammeStepItem[] = [
  {
    id: "estimate",
    title: "Estimate",
    description: "Based on what you tell us — not guaranteed.",
    icon: FileText,
    circleClass: "bg-[#e1187d] text-white ring-8 ring-[#e1187d]/20",
  },
  {
    id: "send-safely",
    title: "Send safely",
    description: "Approved carrier, safe packaging and battery rules.",
    icon: Truck,
    circleClass: "bg-[#7c3aed] text-white ring-8 ring-[#7c3aed]/20",
  },
  {
    id: "inspection",
    title: "Inspection",
    description: "Condition checked, with evidence for any change.",
    icon: Search,
    circleClass: "bg-[#2563eb] text-white ring-8 ring-[#2563eb]/20",
  },
  {
    id: "accept-or-decline",
    title: "Accept or decline",
    description: "Revised offer? You choose — with agreed return terms.",
    icon: Check,
    circleClass: "bg-[#9d1777] text-white ring-8 ring-[#9d1777]/20",
  },
  {
    id: "cash-or-credit",
    title: "Cash or credit",
    description: "Payment type, expiry and terms set out first.",
    icon: CreditCard,
    circleClass: "bg-[#f59e0b] text-white ring-8 ring-[#f59e0b]/20",
  },
] as const;

export default function InspectionShippingAndPayoutSection() {
  return (
    <section
      id={sectionContent.id}
      className="relative w-full overflow-hidden bg-[#1e1233] px-4 py-16 text-white sm:px-8 lg:px-12"
    >
      {/* Background image & dark plum-magenta gradient overlay */}
      <div className="absolute inset-0">
        <Image
          src={sectionContent.bgImage}
          alt={sectionContent.bgAlt}
          fill
          sizes="100vw"
          className="object-cover object-center opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#24143f]/80 via-[#3b194f]/72 to-[#6d1653]/78" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1a0f2e]/65 via-transparent to-[#170c29]/80" />
      </div>

      <div className="relative mx-auto max-w-[1120px]">
        {/* Centered header */}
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

        {/* 5-step horizontal process timeline */}
        <div className="relative mt-11">
          {/* Connecting track behind icons on desktop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-6 right-[10%] left-[10%] hidden h-[2px] bg-gradient-to-r from-[#e1187d] via-[#3b82f6] to-[#f59e0b] opacity-80 lg:block"
          />

          <div className="relative z-10 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4">
            {programmeSteps.map((step) => {
              const Icon = step.icon;

              return (
                <div
                  key={step.id}
                  className="flex flex-col items-center text-center"
                >
                  <span
                    className={`flex h-12 w-12 items-center justify-center rounded-full shadow-md ${step.circleClass}`}
                  >
                    <Icon className="h-5 w-5 stroke-[2.2]" aria-hidden="true" />
                  </span>

                  <h3 className="mt-4 text-[13.5px] font-extrabold leading-snug tracking-[-0.01em] text-white">
                    {step.title}
                  </h3>

                  <p className="mt-1.5 max-w-[185px] text-[10.5px] leading-[1.5] text-white/75">
                    {step.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom glass security warning bar */}
        <div className="mt-10 flex items-center gap-3 rounded-2xl border border-white/15 bg-white/[0.07] px-5 py-3.5 backdrop-blur-md">
          <Lock
            className="h-4 w-4 shrink-0 stroke-[2.2] text-white/75"
            aria-hidden="true"
          />
          <p className="text-[11px] font-medium leading-snug text-white/85">
            {sectionContent.securityNotice}
          </p>
        </div>
      </div>
    </section>
  );
}
