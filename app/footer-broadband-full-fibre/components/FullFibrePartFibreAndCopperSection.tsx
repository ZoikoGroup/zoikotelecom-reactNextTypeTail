import Image from "next/image";

const sectionContent = {
  id: "full-fibre-part-fibre-copper",
  step: "01",
  eyebrow: "TECHNOLOGY",
  headingPrefix: "Full fibre, part fibre ",
  headingAccent: "& copper",
  description:
    "Pink lines are fibre, amber lines are copper. Ultrafast is a speed category — not a cable type.",
} as const;

interface TechnologyCardItem {
  id: "full-fibre" | "fibre-to-the-cabinet" | "copper-line";
  eyebrow: string;
  eyebrowClass: string;
  title: string;
  description: string;
  image: string;
  alt: string;
}

const technologyCards: readonly TechnologyCardItem[] = [
  {
    id: "full-fibre",
    eyebrow: "FTTP",
    eyebrowClass: "text-[#e1187d]",
    title: "Full fibre",
    description: "Fibre from the exchange all the way into your home.",
    image: "/Images/fibre/2.png",
    alt: "Close-up of fibre optic patch cables and connectors in a network rack",
  },
  {
    id: "fibre-to-the-cabinet",
    eyebrow: "PART FIBRE",
    eyebrowClass: "text-[#7c3aed]",
    title: "Fibre to the cabinet",
    description:
      "Fibre to the street cabinet, then a copper segment to your home.",
    image: "/Images/fibre/3.png",
    alt: "Street-side telecommunications cabinet beside a pavement and foliage",
  },
  {
    id: "copper-line",
    eyebrow: "COPPER",
    eyebrowClass: "text-[#c26a13]",
    title: "Copper line",
    description: "Copper for the whole route from the exchange.",
    image: "/Images/fibre/4.png",
    alt: "Bundle of copper wiring strands against a dark red-lit background",
  },
] as const;

export default function FullFibrePartFibreAndCopperSection() {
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

        {/* Three-column technology cards */}
        <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-3">
          {technologyCards.map((card) => (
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
      </div>
    </section>
  );
}
