import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const sectionContent = {
  id: "more-landlines-and-voice",
  step: "05",
  eyebrow: "KEEP EXPLORING",
  headingPrefix: "More ",
  headingAccent: "landlines & voice",
} as const;

interface ExploreCardItem {
  id: "virtual-numbers" | "call-features" | "unified-communications";
  eyebrow: string;
  title: string;
  description: string;
  ctaLabel: string;
  href: string;
  image: string;
  alt: string;
}

const exploreCards: readonly ExploreCardItem[] = [
  {
    id: "virtual-numbers",
    eyebrow: "LANDLINES & VOICE",
    title: "Virtual Numbers",
    description: "Business numbers that route where you need.",
    ctaLabel: "Explore",
    href: "/virtual-numbers",
    image: "/Images/sip/5.png",
    alt: "Business professional in a dark suit jacket and white shirt",
  },
  {
    id: "call-features",
    eyebrow: "LANDLINES & VOICE",
    title: "Call Features",
    description: "Forwarding, voicemail, caller ID and more.",
    ctaLabel: "Explore",
    href: "/call-features",
    image: "/Images/sip/6.png",
    alt: "Hands holding a smartphone above an open laptop on a wooden desk",
  },
  {
    id: "unified-communications",
    eyebrow: "BUSINESS",
    title: "Unified Communications",
    description: "Calling, meetings and messaging.",
    ctaLabel: "Explore",
    href: "/unified-communications",
    image: "/Images/sip/7.png",
    alt: "Team members collaborating during a meeting with laptops and sticky notes on a wall",
  },
] as const;

export default function MoreLandlinesAndVoiceSection() {
  return (
    <section
      id={sectionContent.id}
      className="w-full bg-[#FFFFFF] px-4 py-14 sm:px-8 lg:px-12"
    >
      <div className="mx-auto max-w-[1120px]">
        {/* Left-aligned section header */}
        <div>
          <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em]">
            <span className="italic text-[#e093b9]">{sectionContent.step}</span>
            <span className="text-[#9d175d]">{sectionContent.eyebrow}</span>
          </p>

          <h2 className="mt-2.5 text-3xl font-extrabold tracking-[-0.025em] text-[#0c1438] sm:text-[36px]">
            {sectionContent.headingPrefix}
            <span className="text-[#b81d78]">
              {sectionContent.headingAccent}
            </span>
          </h2>
        </div>

        {/* Three-column exploration cards */}
        <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-3">
          {exploreCards.map((card) => (
            <article
              key={card.id}
              className="flex flex-col overflow-hidden rounded-3xl border border-[#eaecf4] bg-white shadow-[0_8px_24px_rgba(15,23,42,0.045)]"
            >
              {/* Top photograph */}
              <div className="relative h-[165px] w-full overflow-hidden bg-[#1e293b]">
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
                  <p className="text-[9px] font-extrabold uppercase tracking-[0.16em] text-[#9d175d]">
                    {card.eyebrow}
                  </p>

                  <h3 className="mt-1.5 text-[15px] font-extrabold leading-snug tracking-[-0.015em] text-[#0c1438]">
                    {card.title}
                  </h3>

                  <p className="mt-1 text-[11px] leading-[1.5] text-[#4b5563]">
                    {card.description}
                  </p>
                </div>

                <div className="mt-5">
                  <Link
                    href={card.href}
                    className="inline-flex items-center gap-1 text-[11px] font-bold text-[#c81878] transition hover:underline"
                  >
                    <span>{card.ctaLabel}</span>
                    <ArrowRight
                      className="h-3 w-3 stroke-[2.2]"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
