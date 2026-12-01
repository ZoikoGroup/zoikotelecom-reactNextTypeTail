import Image from "next/image";
import {
  Shield,
  TriangleAlert,
  Users,
  Wrench,
  type LucideIcon,
} from "lucide-react";

const sectionContent = {
  id: "safeguards",
  eyebrow: "SECURITY · PRIVACY · OPERATIONS",
  heading: "Safeguards come first",
  description:
    "Service targets only follow a measured design, contract and tests.",
  image: "/Images/pvt/5.png",
  imageAlt: "Engineering team collaborating on laptops around a wooden table",
} as const;

interface SafeguardItem {
  id: "it-ot-separation" | "vendors-updates" | "worker-data" | "life-safety";
  title: string;
  description: string;
  icon: LucideIcon;
}

const safeguardItems: readonly SafeguardItem[] = [
  {
    id: "it-ot-separation",
    title: "IT / OT separation",
    description: "Firewalls, least privilege and a protected control plane",
    icon: Shield,
  },
  {
    id: "vendors-updates",
    title: "Vendors & updates",
    description:
      "Supplier risk, signed updates, patch lifetime, incident handling",
    icon: Wrench,
  },
  {
    id: "worker-data",
    title: "Worker data",
    description: "Purpose, minimisation, transparency and DPIA consideration",
    icon: Users,
  },
  {
    id: "life-safety",
    title: "Not approved for life safety",
    description: "Safety-critical uses need dedicated engineering",
    icon: TriangleAlert,
  },
] as const;

export default function SafeguardsComeFirstSection() {
  return (
    <section
      id={sectionContent.id}
      className="w-full overflow-hidden bg-[#12071d]"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left full-bleed team photograph */}
        <div className="relative min-h-[280px] w-full overflow-hidden bg-[#1e1a24] sm:min-h-[380px] lg:col-span-6 lg:min-h-full">
          <Image
            src={sectionContent.image}
            alt={sectionContent.imageAlt}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover object-center"
          />
        </div>

        {/* Right dark safeguards column */}
        <div className="flex flex-col justify-center bg-[#12071d] px-6 py-12 text-white sm:px-10 lg:col-span-6 lg:px-14 lg:py-16">
          <div className="mx-auto w-full max-w-[490px]">
            <p className="text-[9.5px] font-bold uppercase tracking-[0.22em] text-[#e04892]">
              {sectionContent.eyebrow}
            </p>

            <h2 className="mt-2.5 text-3xl font-extrabold leading-[1.12] tracking-[-0.025em] text-white sm:text-[36px]">
              {sectionContent.heading}
            </h2>

            <p className="mt-2.5 text-[11.5px] leading-[1.58] text-white/65">
              {sectionContent.description}
            </p>

            <div className="mt-6 space-y-4">
              {safeguardItems.map((item) => {
                const Icon = item.icon;

                return (
                  <div key={item.id} className="flex items-start gap-3.5">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#e1187d]/25 bg-[#2a1232] text-[#f0529c]">
                      <Icon
                        className="h-3.5 w-3.5 stroke-[2.2]"
                        aria-hidden="true"
                      />
                    </div>

                    <div className="min-w-0">
                      <h3 className="text-[12px] font-bold leading-snug text-white">
                        {item.title}
                      </h3>
                      <p className="mt-0.5 text-[10.5px] leading-snug text-white/60">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
