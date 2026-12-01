import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

const sectionContent = {
  id: "ultrafast-household-guide",
  step: "02",
  eyebrow: "HOUSEHOLD GUIDE",
  headingPrefix: "Could ultrafast ",
  headingAccent: "help your household?",
  description:
    "Illustrative only — not a personal recommendation, availability or speed promise.",
  footerPromptPrefix: "Try the interactive version: ",
  footerLinkLabel: "Home broadband household guide",
  footerLinkHref: "/home-broadband#household-guide",
} as const;

interface HouseholdScenarioCardItem {
  id:
    | "lots-of-people-online-at-once"
    | "streaming-and-big-downloads"
    | "browsing-and-calls";
  eyebrow: string;
  eyebrowClass: string;
  title: string;
  description: string;
  image: string;
  alt: string;
}

const householdCards: readonly HouseholdScenarioCardItem[] = [
  {
    id: "lots-of-people-online-at-once",
    eyebrow: "MANY PEOPLE",
    eyebrowClass: "text-[#e1187d]",
    title: "Lots of people online at once",
    description: "Five or more people using the connection at the same time.",
    image: "/Images/bb/5.png",
    alt: "Group of people standing together using smartphones in a bright indoor space",
  },
  {
    id: "streaming-and-big-downloads",
    eyebrow: "HEAVY USE",
    eyebrowClass: "text-[#7c3aed]",
    title: "Streaming and big downloads",
    description:
      "High-quality streaming alongside large file transfers or game downloads.",
    image: "/Images/bb/6.png",
    alt: "Hand holding a television remote control in front of a large living room TV screen",
  },
  {
    id: "browsing-and-calls",
    eyebrow: "LIGHTER USE",
    eyebrowClass: "text-[#2f6df6]",
    title: "Browsing and calls",
    description:
      "Everyday use may be well served by superfast — upload and latency matter too.",
    image: "/Images/bb/7.png",
    alt: "Desk setup featuring a laptop, external monitor, desk lamp, and indoor plant",
  },
] as const;

export default function CouldUltrafastHelpYourHouseholdSection() {
  return (
    <section
      id={sectionContent.id}
      className="w-full bg-[#f5f6fb] px-4 py-14 sm:px-8 lg:px-12"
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

          <p className="mt-1.5 text-[12px] leading-[1.55] text-[#4b5563]">
            {sectionContent.description}
          </p>
        </div>

        {/* Three-column household scenario cards */}
        <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-3">
          {householdCards.map((card) => (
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
                  <p
                    className={`text-[9px] font-extrabold uppercase tracking-[0.16em] ${card.eyebrowClass}`}
                  >
                    {card.eyebrow}
                  </p>

                  <h3 className="mt-1.5 text-[15px] font-extrabold leading-snug tracking-[-0.015em] text-[#0c1438]">
                    {card.title}
                  </h3>

                  <p className="mt-1.5 text-[11px] leading-[1.55] text-[#4b5563]">
                    {card.description}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom interactive guide link */}
        <p className="mt-6 text-center text-[11px] font-medium text-[#4b5563]">
          <span>{sectionContent.footerPromptPrefix}</span>
          <Link
            href={sectionContent.footerLinkHref}
            className="inline-flex items-center gap-0.5 font-bold text-[#c81878] transition hover:underline"
          >
            <span>{sectionContent.footerLinkLabel}</span>
            <ChevronRight
              className="h-3.5 w-3.5 shrink-0 stroke-[2.2]"
              aria-hidden="true"
            />
          </Link>
        </p>
      </div>
    </section>
  );
}
