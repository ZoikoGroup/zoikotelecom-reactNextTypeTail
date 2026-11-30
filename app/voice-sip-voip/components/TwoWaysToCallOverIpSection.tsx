import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

const sectionContent = {
  id: "compare-ip-calling",
  step: "01",
  eyebrow: "COMPARE",
  headingPrefix: "Two ways to ",
  headingAccent: "call over IP",
  description:
    "Plain-language definitions — no prices, brands or certification badges.",
  bottomPromptPrefix: "Not sure which fits? ",
  bottomPromptCta: "Talk it through with us",
  bottomPromptHref: "/contact?topic=sip-vs-voip",
} as const;

interface IpOptionMetaRow {
  label: string;
  value: string;
}

interface IpComparisonCardItem {
  id: "sip-trunking" | "hosted-voip";
  eyebrow: string;
  title: string;
  description: string;
  metaRows: readonly IpOptionMetaRow[];
  ctaLabel: string;
  href: string;
  image: string;
  alt: string;
}

const ipComparisonCards: readonly IpComparisonCardItem[] = [
  {
    id: "sip-trunking",
    eyebrow: "KEEP YOUR PHONE SYSTEM",
    title: "SIP trunking",
    description:
      "Connects a compatible phone system (PBX) you already have to IP-based calling.",
    metaRows: [
      { label: "BEST IF", value: "You have a PBX you want to keep" },
      { label: "DEPENDS ON", value: "PBX model and version, connectivity" },
      { label: "NEEDS REVIEW", value: "Tested compatibility with our team" },
    ],
    ctaLabel: "Discuss SIP trunking",
    href: "/contact?topic=sip-trunking",
    image: "/Images/sip/2.png",
    alt: "Close-up of a network switch with ethernet ports and active status lights",
  },
  {
    id: "hosted-voip",
    eyebrow: "LET A PROVIDER RUN IT",
    title: "Hosted VoIP",
    description:
      "Moves the calling platform to a provider, so you don’t manage the phone system yourself.",
    metaRows: [
      { label: "BEST IF", value: "You’d rather not run a PBX" },
      { label: "DEPENDS ON", value: "Users, devices and service scope" },
      { label: "NEEDS REVIEW", value: "Devices and number setup" },
    ],
    ctaLabel: "Discuss hosted VoIP",
    href: "/contact?topic=hosted-voip",
    image: "/Images/sip/3.png",
    alt: "Team members working on laptops around a wooden table in a modern office",
  },
] as const;

export default function TwoWaysToCallOverIpSection() {
  return (
    <section
      id={sectionContent.id}
      className="w-full bg-[#FFFFFF] px-4 py-14 sm:px-8 lg:px-12"
    >
      <div className="mx-auto max-w-[1120px]">
        {/* Centered section header */}
        <div className="text-center">
          <p className="flex items-center justify-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em]">
            <span className="italic text-[#e093b9]">{sectionContent.step}</span>
            <span className="text-[#9d175d]">{sectionContent.eyebrow}</span>
          </p>

          <h2 className="mt-2.5 text-3xl font-extrabold tracking-[-0.025em] text-[#0c1438] sm:text-[36px]">
            {sectionContent.headingPrefix}
            <span className="text-[#b81d78]">
              {sectionContent.headingAccent}
            </span>
          </h2>

          <p className="mt-1.5 text-[12px] leading-[1.55] text-[#4b5563]">
            {sectionContent.description}
          </p>
        </div>

        {/* Two-column comparison cards */}
        <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-2">
          {ipComparisonCards.map((card) => (
            <article
              key={card.id}
              className="flex flex-col overflow-hidden rounded-3xl border border-[#eaecf4] bg-white shadow-[0_10px_28px_rgba(15,23,42,0.045)]"
            >
              {/* Top photograph */}
              <div className="relative h-[200px] w-full overflow-hidden bg-[#1e293b] sm:h-[220px]">
                <Image
                  src={card.image}
                  alt={card.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover object-center"
                />
              </div>

              {/* Card body */}
              <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                <div>
                  <p className="text-[9.5px] font-extrabold uppercase tracking-[0.16em] text-[#9d175d]">
                    {card.eyebrow}
                  </p>

                  <h3 className="mt-1.5 text-[20px] font-extrabold leading-snug tracking-[-0.015em] text-[#0c1438]">
                    {card.title}
                  </h3>

                  <p className="mt-1.5 text-[12px] leading-[1.55] text-[#4b5563]">
                    {card.description}
                  </p>

                  {/* Key/value metadata rows */}
                  <dl className="mt-4 space-y-2">
                    {card.metaRows.map((row) => (
                      <div
                        key={row.label}
                        className="flex items-baseline gap-4 text-[11px] leading-[1.45]"
                      >
                        <dt className="w-[96px] shrink-0 text-[9px] font-extrabold uppercase tracking-[0.12em] text-[#64748b]">
                          {row.label}
                        </dt>
                        <dd className="font-medium text-[#334155]">
                          {row.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>

                {/* Action link */}
                <div className="mt-5">
                  <Link
                    href={card.href}
                    className="inline-flex items-center gap-1 text-[11.5px] font-bold text-[#c81878] transition hover:underline"
                  >
                    <span>{card.ctaLabel}</span>
                    <ChevronRight
                      className="h-3.5 w-3.5 stroke-[2.5]"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Centered consultation prompt */}
        <p className="mt-6 text-center text-[11px] text-[#64748b]">
          <span>{sectionContent.bottomPromptPrefix}</span>
          <Link
            href={sectionContent.bottomPromptHref}
            className="inline-flex items-center gap-0.5 font-bold text-[#c81878] transition hover:underline"
          >
            <span>{sectionContent.bottomPromptCta}</span>
            <ChevronRight className="h-3 w-3 stroke-[2.5]" aria-hidden="true" />
          </Link>
        </p>
      </div>
    </section>
  );
}
