const sectionContent = {
  id: "speed-words",
  step: "03",
  eyebrow: "SPEED WORDS",
  headingPrefix: "Advertised, estimated ",
  headingAccent: "or committed?",
  description:
    "Three different things — your quote will say which one each figure is.",
} as const;

interface SpeedWordCardItem {
  id: "advertised" | "estimated" | "committed";
  eyebrow: string;
  title: string;
  description: string;
  eyebrowClass: string;
  topBorderClass: string;
}

const speedWordCards: readonly SpeedWordCardItem[] = [
  {
    id: "advertised",
    eyebrow: "ADVERTISED",
    title: "The headline figure",
    description: "What a service is marketed with — not what every site gets.",
    eyebrowClass: "text-[#c81878]",
    topBorderClass: "border-t-[2.5px] border-t-[#e1187d]",
  },
  {
    id: "estimated",
    eyebrow: "ESTIMATED",
    title: "For your site",
    description:
      "An estimate for a specific premises, with its source and date.",
    eyebrowClass: "text-[#7c3aed]",
    topBorderClass: "border-t-[2.5px] border-t-[#7c3aed]",
  },
  {
    id: "committed",
    eyebrow: "COMMITTED",
    title: "Only if contracted",
    description: "Shown only where your contract actually commits to it.",
    eyebrowClass: "text-[#2563eb]",
    topBorderClass: "border-t-[2.5px] border-t-[#2f6df6]",
  },
] as const;

export default function AdvertisedEstimatedOrCommittedSection() {
  return (
    <section
      id={sectionContent.id}
      className="w-full bg-white px-4 py-14 sm:px-8 lg:px-12"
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
            <span className="font-normal italic text-[#b81d78]">
              {sectionContent.headingAccent}
            </span>
          </h2>

          <p className="mt-1.5 text-[12px] leading-[1.55] text-[#4b5563]">
            {sectionContent.description}
          </p>
        </div>

        {/* Three-column speed terminology cards */}
        <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-3">
          {speedWordCards.map((card) => (
            <article
              key={card.id}
              className={`flex flex-col rounded-[22px] border border-[#e5e8f2] bg-white p-6 shadow-[0_8px_24px_rgba(15,23,42,0.035)] ${card.topBorderClass}`}
            >
              <p
                className={`text-[9px] font-extrabold uppercase tracking-[0.16em] ${card.eyebrowClass}`}
              >
                {card.eyebrow}
              </p>

              <h3 className="mt-2 text-[15px] font-extrabold leading-snug tracking-[-0.015em] text-[#0c1438]">
                {card.title}
              </h3>

              <p className="mt-1.5 text-[11px] leading-[1.55] text-[#4b5563]">
                {card.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
