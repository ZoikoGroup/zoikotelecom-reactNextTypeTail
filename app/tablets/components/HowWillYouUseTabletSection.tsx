import Image from "next/image";
import { Info } from "lucide-react";

const sectionContent = {
  id: "how-will-you-use-it",
  step: "01",
  eyebrow: "WHAT IT’S FOR",
  headingPrefix: "How will ",
  headingAccent: "you use it?",
  description: "Illustrative uses — not stocked products.",
  notice:
    "Our online tablet shop isn’t live yet, so we don’t show brands, models, stock or prices here. Use this page to work out what you need, then ask us what’s available.",
} as const;

interface TabletUseCaseCardItem {
  id:
    | "streaming-and-browsing"
    | "school-and-study"
    | "drawing-and-notes"
    | "on-the-job";
  eyebrow: string;
  eyebrowClass: string;
  title: string;
  description: string;
  image: string;
  alt: string;
}

const tabletUseCaseCards: readonly TabletUseCaseCardItem[] = [
  {
    id: "streaming-and-browsing",
    eyebrow: "PERSONAL",
    eyebrowClass: "text-[#b81d78]",
    title: "Streaming & browsing",
    description: "Films, reading, calls and everyday apps.",
    image: "/Images/tablets/2.png",
    alt: "Bright modern living room with blue sofa, white chair, houseplants, and television",
  },
  {
    id: "school-and-study",
    eyebrow: "LEARNING",
    eyebrowClass: "text-[#7c3aed]",
    title: "School & study",
    description: "Course apps, notes and parental controls.",
    image: "/Images/tablets/3.png",
    alt: "Red apple resting on a stack of books beside colourful pencils and alphabet blocks",
  },
  {
    id: "drawing-and-notes",
    eyebrow: "CREATIVE",
    eyebrowClass: "text-[#2563eb]",
    title: "Drawing & notes",
    description: "Pen support depends on the exact model.",
    image: "/Images/tablets/4.png",
    alt: "Hands holding a tablet displaying home screen widgets and app icons",
  },
  {
    id: "on-the-job",
    eyebrow: "WORK",
    eyebrowClass: "text-[#9d175d]",
    title: "On the job",
    description: "Field work, sign-offs and managed devices.",
    image: "/Images/tablets/5.png",
    alt: "Colleagues working on laptops at long desks in an open industrial office",
  },
] as const;

export default function HowWillYouUseTabletSection() {
  return (
    <section
      id={sectionContent.id}
      className="w-full bg-white px-4 pb-12 sm:px-8 lg:px-12"
    >
      <div className="mx-auto max-w-[1120px]">
        {/* Top amber notice bar */}
        <div className="flex items-center gap-3 rounded-2xl border border-[#f2dec0] bg-[#fcf2e2] px-4 py-3 sm:px-5">
          <Info
            className="h-4 w-4 shrink-0 stroke-[2.2] text-[#8a5314]"
            aria-hidden="true"
          />
          <p className="text-[11px] font-medium leading-[1.5] text-[#5c3d16]">
            {sectionContent.notice}
          </p>
        </div>

        {/* Centered section header */}
        <div className="mt-9 text-center">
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

        {/* Four-column tablet use case cards */}
        <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {tabletUseCaseCards.map((card) => (
            <article
              key={card.id}
              className="flex flex-col overflow-hidden rounded-[22px] border border-[#eceef6] bg-white shadow-[0_8px_24px_rgba(15,23,42,0.045)]"
            >
              {/* Top photograph */}
              <div className="relative h-[138px] w-full overflow-hidden bg-[#1e293b]">
                <Image
                  src={card.image}
                  alt={card.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover object-center"
                />
              </div>

              {/* Card body */}
              <div className="flex flex-1 flex-col p-4">
                <p
                  className={`text-[8px] font-extrabold uppercase tracking-[0.16em] ${card.eyebrowClass}`}
                >
                  {card.eyebrow}
                </p>

                <h3 className="mt-1 text-[14.5px] font-extrabold leading-snug tracking-[-0.015em] text-[#0c1438]">
                  {card.title}
                </h3>

                <p className="mt-1 text-[10.5px] leading-[1.5] text-[#4b5563]">
                  {card.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
