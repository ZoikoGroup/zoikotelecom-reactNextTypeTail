import Image from "next/image";
import { Check } from "lucide-react";

const sectionContent = {
  id: "where-its-used",
  step: "02",
  eyebrow: "WHERE IT’S USED",
  headingPrefix: "Three kinds ",
  headingAccent: "of setting",
  description: "Each comes with its own constraints.",
} as const;

interface SettingCardItem {
  id: "facilities" | "industrial-sites" | "remote-utility-sites";
  eyebrow: string;
  eyebrowClass: string;
  title: string;
  points: readonly string[];
  checkClass: string;
  image: string;
  alt: string;
}

const settingCards: readonly SettingCardItem[] = [
  {
    id: "facilities",
    eyebrow: "BUILDINGS",
    eyebrowClass: "text-[#7c3aed]",
    title: "Facilities",
    points: ["Basements and plant rooms", "Occupancy data needs governance"],
    checkClass: "text-[#7c3aed]",
    image: "/Images/smart/2.png",
    alt: "Upward view of modern glass and steel high-rise commercial buildings against a bright sky",
  },
  {
    id: "industrial-sites",
    eyebrow: "INDUSTRIAL",
    eyebrowClass: "text-[#e1187d]",
    title: "Industrial sites",
    points: ["Harsh or enclosed spaces", "Machine health, not control"],
    checkClass: "text-[#e1187d]",
    image: "/Images/pvt/2.png",
    alt: "Engineer working on a laptop beside automated industrial machinery and wiring",
  },
  {
    id: "remote-utility-sites",
    eyebrow: "UTILITIES & REMOTE",
    eyebrowClass: "text-[#2f6df6]",
    title: "Remote & utility sites",
    points: ["Battery or harvested power", "Rural signal needs testing"],
    checkClass: "text-[#2f6df6]",
    image: "/Images/pvt/8.png",
    alt: "High-voltage electricity transmission towers silhouetted against a warm sunset sky",
  },
] as const;

export default function ThreeKindsOfSettingSection() {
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

        {/* Three-column setting cards */}
        <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-3">
          {settingCards.map((card) => (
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
      </div>
    </section>
  );
}
