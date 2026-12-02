import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

const sectionContent = {
  id: "service-and-support-terms",
  step: "07",
  eyebrow: "SERVICE & SUPPORT TERMS",
  headingLine1Prefix: "Set out in your quote — ",
  headingLine1Accent: "not",
  headingLine2Accent: "assumed",
  description:
    "We don’t promise repair times, uptime, IPs or backup on this page.",
} as const;

interface TermHighlightPill {
  title: string;
  subtitle: string;
}

interface ServiceTermCardItem {
  id:
    | "fault-response-vs-restoration"
    | "static-ip-addresses"
    | "backup-and-continuity";
  title: string;
  description: string;
  image: string;
  alt: string;
  pills?: readonly TermHighlightPill[];
  cta?: {
    label: string;
    href: string;
  };
}

const serviceTermCards: readonly ServiceTermCardItem[] = [
  {
    id: "fault-response-vs-restoration",
    title: "Fault response vs restoration",
    description:
      "Two different commitments — shown separately with operating hours and exclusions.",
    image: "/Images/prob/7.png",
    alt: "Overhead view of technical diagrams, a yellow toolbox, and hands working at a desk",
    pills: [
      {
        title: "First response",
        subtitle: "Target in schedule",
      },
      {
        title: "Restoration",
        subtitle: "Only if contracted",
      },
    ],
  },
  {
    id: "static-ip-addresses",
    title: "Static IP addresses",
    description:
      "Not included by default. If you need them, the exact number and cost appear in your quote.",
    image: "/Images/sites/14.png",
    alt: "Close-up of dark server rack cabling and illuminated network switch ports",
    cta: {
      label: "Add to your requirements",
      href: "/contact?topic=business-fibre&requirement=static-ip",
    },
  },
  {
    id: "backup-and-continuity",
    title: "Backup & continuity",
    description:
      "Tell us what you need. Any failover option is verified as independent before it’s quoted.",
    image: "/Images/fibre/18.png",
    alt: "Close-up of blue and grey Ethernet patch cables plugged into a numbered network patch panel",
    cta: {
      label: "Ask about resilience",
      href: "/contact?topic=business-fibre&requirement=resilience",
    },
  },
] as const;

export default function ServiceSupportTerms() {
  return (
    <section
      id={sectionContent.id}
      className="w-full bg-[#f5f6fb] px-4 py-14 sm:px-8 lg:px-12"
    >
      <div className="mx-auto max-w-[1120px]">
        {/* Centered section header */}
        <div className="mx-auto max-w-[640px] text-center">
          <p className="flex items-center justify-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em]">
            <span className="italic text-[#e093b9]">{sectionContent.step}</span>
            <span className="text-[#9d175d]">{sectionContent.eyebrow}</span>
          </p>

          <h2 className="mt-2.5 text-3xl font-extrabold tracking-[-0.025em] text-[#0c1438] sm:text-[36px] sm:leading-[1.15]">
            {sectionContent.headingLine1Prefix}
            <span className="text-[#b81d78]">
              {sectionContent.headingLine1Accent}
            </span>
            <br />
            <span className="text-[#b81d78]">
              {sectionContent.headingLine2Accent}
            </span>
          </h2>

          <p className="mt-2 text-[12px] leading-[1.55] text-[#4b5563]">
            {sectionContent.description}
          </p>
        </div>

        {/* Three-column service & support term cards */}
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {serviceTermCards.map((card) => (
            <article
              key={card.id}
              className="flex flex-col overflow-hidden rounded-3xl border border-[#eaecf4] bg-white shadow-[0_8px_24px_rgba(15,23,42,0.045)]"
            >
              {/* Top photograph */}
              <div className="relative h-[160px] w-full overflow-hidden bg-[#1e293b]">
                <Image
                  src={card.image}
                  alt={card.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover object-center"
                />
              </div>

              {/* Card body */}
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <h3 className="text-[14.5px] font-extrabold leading-snug tracking-[-0.015em] text-[#0c1438]">
                    {card.title}
                  </h3>

                  <p className="mt-1.5 text-[11px] leading-[1.55] text-[#4b5563]">
                    {card.description}
                  </p>
                </div>

                {card.pills && (
                  <div className="mt-4 grid grid-cols-2 gap-2.5">
                    {card.pills.map((pill) => (
                      <div
                        key={pill.title}
                        className="rounded-xl border border-[#eef0f7] bg-[#f6f7fb] px-3 py-2"
                      >
                        <p className="text-[10.5px] font-extrabold leading-tight text-[#0c1438]">
                          {pill.title}
                        </p>
                        <p className="mt-0.5 text-[9.5px] leading-tight text-[#64748b]">
                          {pill.subtitle}
                        </p>
                      </div>
                    ))}
                  </div>
                )}

                {card.cta && (
                  <div className="mt-4">
                    <Link
                      href={card.cta.href}
                      className="inline-flex items-center gap-0.5 text-[11px] font-bold text-[#c81878] transition hover:underline"
                    >
                      <span>{card.cta.label}</span>
                      <ChevronRight
                        className="h-3.5 w-3.5 shrink-0 stroke-[2.2]"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
