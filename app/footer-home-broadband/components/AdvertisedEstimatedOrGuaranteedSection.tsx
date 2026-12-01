import { Info } from "lucide-react";

const sectionContent = {
  id: "speed-words",
  step: "03",
  eyebrow: "SPEED WORDS",
  headingPrefix: "Advertised, estimated ",
  headingAccent: "or guaranteed?",
  notice:
    "Online plan listings and address checking aren’t ready on this page. Every cost — monthly stages, one-off fees and any price change dates — will be shown before you agree.",
} as const;

interface SpeedWordCardItem {
  id: "advertised" | "estimated" | "guaranteed";
  eyebrow: string;
  eyebrowClass: string;
  title: string;
  description: string;
  borderTopClass: string;
  borderSideClass: string;
}

const speedWordCards: readonly SpeedWordCardItem[] = [
  {
    id: "advertised",
    eyebrow: "ADVERTISED",
    eyebrowClass: "text-[#d91b78]",
    title: "The headline figure",
    description: "What a plan is marketed with — not what every home gets.",
    borderTopClass: "border-t-[#e1187d]",
    borderSideClass: "border-x-[#f4c6dc] border-b-[#f4c6dc]",
  },
  {
    id: "estimated",
    eyebrow: "ESTIMATED",
    eyebrowClass: "text-[#7c3aed]",
    title: "For your address",
    description: "An estimate for your exact property, shown before you order.",
    borderTopClass: "border-t-[#7c3aed]",
    borderSideClass: "border-x-[#ddd1fa] border-b-[#ddd1fa]",
  },
  {
    id: "guaranteed",
    eyebrow: "GUARANTEED",
    eyebrowClass: "text-[#2563eb]",
    title: "Only if stated",
    description: "Shown only where a verified guarantee is actually offered.",
    borderTopClass: "border-t-[#2f6df6]",
    borderSideClass: "border-x-[#c7dafc] border-b-[#c7dafc]",
  },
] as const;

export default function AdvertisedEstimatedOrGuaranteedSection() {
  return (
    <section
      id={sectionContent.id}
      className="w-full bg-[#FFFFFF] px-4 py-14 sm:px-8 lg:px-12"
    >
      <div className="mx-auto max-w-[1120px]">
        {/* Section header */}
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

        {/* Three-column speed definitions */}
        <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-3">
          {speedWordCards.map((card) => (
            <article
              key={card.id}
              className={`rounded-3xl border border-t-2 bg-white p-6 shadow-[0_8px_24px_rgba(15,23,42,0.04)] ${card.borderTopClass} ${card.borderSideClass}`}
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

        {/* Bottom notice banner */}
        <div className="mt-5 flex items-center gap-3 rounded-2xl border border-[#f2dec0] bg-[#fcf2e2] px-4 py-3.5 sm:px-5">
          <Info
            className="h-4 w-4 shrink-0 stroke-[2.2] text-[#8a5314]"
            aria-hidden="true"
          />
          <p className="text-[11px] font-medium leading-[1.5] text-[#5c3d16]">
            {sectionContent.notice}
          </p>
        </div>
      </div>
    </section>
  );
}
