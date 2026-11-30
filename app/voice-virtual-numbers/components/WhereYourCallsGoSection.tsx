import Image from "next/image";
import {
  Clock,
  Eye,
  Link2,
  TriangleAlert,
  type LucideIcon,
} from "lucide-react";

const sectionContent = {
  id: "routing",
  eyebrow: "ROUTING",
  heading: "Where your calls go",
  description:
    "Routing will be set up with you, then previewed, validated and approved before it goes live.",
  image: "/Images/virtual/2.png",
  imageAlt:
    "Overhead flat-lay of multiple smartphones and a notebook on a light blue surface",
} as const;

interface RoutingRuleItem {
  id: "priority-routes" | "failover" | "caller-id" | "emergency-safety";
  title: string;
  description: string;
  icon: LucideIcon;
  iconBoxClass: string;
}

const routingRules: readonly RoutingRuleItem[] = [
  {
    id: "priority-routes",
    title: "Priority routes",
    description: "Order, destination and schedule",
    icon: Link2,
    iconBoxClass: "bg-[#2f6df6] text-white",
  },
  {
    id: "failover",
    title: "Failover",
    description: "What happens on no answer, busy or unavailable",
    icon: Clock,
    iconBoxClass: "bg-[#7c3aed] text-white",
  },
  {
    id: "caller-id",
    title: "Caller ID",
    description: "Only numbers assigned or authorised for you",
    icon: Eye,
    iconBoxClass: "bg-[#d81b76] text-white",
  },
  {
    id: "emergency-safety",
    title: "Emergency safety",
    description: "Inbound-only numbers can’t be relied on for emergency calls",
    icon: TriangleAlert,
    iconBoxClass: "bg-[#ffb732] text-[#1c0732]",
  },
] as const;

export default function WhereYourCallsGoSection() {
  return (
    <section
      id={sectionContent.id}
      className="w-full overflow-hidden bg-[#0c071c]"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left dark routing rules column */}
        <div className="flex flex-col justify-center bg-[#090414] px-6 py-12 text-white sm:px-10 lg:col-span-6 lg:px-14 lg:py-14">
          <div className="mx-auto w-full max-w-[490px]">
            <p className="text-[9.5px] font-bold uppercase tracking-[0.22em] text-[#e04892]">
              {sectionContent.eyebrow}
            </p>

            <h2 className="mt-2 text-3xl font-extrabold leading-[1.12] tracking-[-0.025em] text-white sm:text-[36px]">
              {sectionContent.heading}
            </h2>

            <p className="mt-2.5 text-[11.5px] leading-[1.58] text-white/65">
              {sectionContent.description}
            </p>

            <div className="mt-6 space-y-3">
              {routingRules.map((rule) => {
                const Icon = rule.icon;

                return (
                  <div
                    key={rule.id}
                    className="flex items-center gap-3.5 rounded-xl border border-white/10 bg-[#1a102b]/90 px-4 py-3 transition hover:border-white/20"
                  >
                    <div
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${rule.iconBoxClass}`}
                    >
                      <Icon
                        className="h-4 w-4 stroke-[2.2]"
                        aria-hidden="true"
                      />
                    </div>

                    <div className="min-w-0">
                      <h3 className="text-[12px] font-bold leading-snug text-white">
                        {rule.title}
                      </h3>
                      <p className="mt-0.5 text-[10.5px] leading-snug text-white/60">
                        {rule.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right full-bleed device photograph */}
        <div className="relative min-h-[280px] w-full overflow-hidden bg-[#a8ced4] sm:min-h-[380px] lg:col-span-6 lg:min-h-full">
          <Image
            src={sectionContent.image}
            alt={sectionContent.imageAlt}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover object-center"
          />
        </div>
      </div>
    </section>
  );
}
