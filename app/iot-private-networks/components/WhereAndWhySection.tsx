import Image from "next/image";
import { ArrowRight, Check } from "lucide-react";

const sectionContent = {
  id: "your-site",
  step: "02",
  eyebrow: "YOUR SITE",
  headingPrefix: "Where and ",
  headingAccent: "why",
  evidenceStatusLabel: "RADIO SURVEY EVIDENCE STATUS",
} as const;

interface SiteContextCard {
  id: "factories-logistics" | "campuses-venues" | "what-it-is-for";
  eyebrow: string;
  eyebrowClass: string;
  title: string;
  points: readonly string[];
  checkClass: string;
  image: string;
  alt: string;
}

const siteContextCards: readonly SiteContextCard[] = [
  {
    id: "factories-logistics",
    eyebrow: "ENVIRONMENT",
    eyebrowClass: "text-[#e1187d]",
    title: "Factories & logistics hubs",
    points: ["Metal, walls and interference", "Indoor depth and obstructions"],
    checkClass: "text-[#e1187d]",
    image: "/Images/pvt/2.png",
    alt: "Engineer working at an industrial machinery and automation line with a laptop",
  },
  {
    id: "campuses-venues",
    eyebrow: "ENVIRONMENT",
    eyebrowClass: "text-[#7c3aed]",
    title: "Campuses & venues",
    points: ["Indoor and outdoor extent", "Occupancy and capacity"],
    checkClass: "text-[#7c3aed]",
    image: "/Images/pvt/3.png",
    alt: "Modern conference and collaboration room with large windows and a wooden table",
  },
  {
    id: "what-it-is-for",
    eyebrow: "OBJECTIVE",
    eyebrowClass: "text-[#2f6df6]",
    title: "What it’s for",
    points: [
      "Mobile robotics or monitoring",
      "Workforce tools, sensors or data",
    ],
    checkClass: "text-[#2f6df6]",
    image: "/Images/virtual/2.png",
    alt: "Rolled banknotes secured with a red band on a dark matte surface",
  },
] as const;

const surveyStages: readonly string[] = [
  "Not assessed",
  "Simulation",
  "Field measurement",
  "Approved",
] as const;

export default function WhereAndWhySection() {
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
        </div>

        {/* Three-column site & objective cards */}
        <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-3">
          {siteContextCards.map((card) => (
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

                  <ul className="mt-3 space-y-2">
                    {card.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-center gap-2 text-[11px] font-medium leading-[1.45] text-[#4b5563]"
                      >
                        <Check
                          className={`h-3 w-3 shrink-0 stroke-[2.5] ${card.checkClass}`}
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom radio survey evidence status stepper */}
        <div className="mt-5 flex flex-wrap items-center gap-2">
          {surveyStages.map((stage, index) => (
            <div key={stage} className="flex items-center gap-2">
              <span className="inline-flex h-7 items-center rounded-lg border border-[#e6e9f2] bg-white px-3 text-[10px] font-bold text-[#0c1438] shadow-[0_2px_6px_rgba(15,23,42,0.025)]">
                {stage}
              </span>

              {index < surveyStages.length - 1 && (
                <ArrowRight
                  className="h-3 w-3 shrink-0 stroke-[2] text-[#cbd5e1]"
                  aria-hidden="true"
                />
              )}
            </div>
          ))}

          <span className="inline-flex h-7 items-center rounded-lg bg-[#eceff7] px-3 text-[8.5px] font-extrabold uppercase tracking-[0.12em] text-[#64748b]">
            {sectionContent.evidenceStatusLabel}
          </span>
        </div>
      </div>
    </section>
  );
}
