import Image from "next/image";
import { AlertTriangle } from "lucide-react";

const sectionContent = {
  id: "installation",
  step: "03",
  eyebrow: "INSTALLATION",
  headingPrefix: "Getting ",
  headingAccent: "connected",
  description: "What happens depends on your property and existing equipment.",
  notice:
    "Rely on your phone line or a telecare device? Talk to our team before you switch — we’ll check continuity with you.",
} as const;

interface InstallationCardItem {
  id: "existing-ont" | "engineer-visit" | "survey" | "phone-and-telecare";
  title: string;
  description: string;
  image: string;
  alt: string;
}

const installationCards: readonly InstallationCardItem[] = [
  {
    id: "existing-ont",
    title: "Existing ONT",
    description: "A fibre box may already be on your wall.",
    image: "/Images/fibre/6.png",
    alt: "Close-up of blue and grey network cables plugged into numbered ports on a patch panel",
  },
  {
    id: "engineer-visit",
    title: "Engineer visit",
    description: "Sometimes an engineer installs the line.",
    image: "/Images/fibre/7.png",
    alt: "Overhead view of technical diagrams, a yellow tool box, and hands working at a desk",
  },
  {
    id: "survey",
    title: "Survey",
    description: "Some properties need a survey first.",
    image: "/Images/fibre/8.png",
    alt: "Exterior view of a two-storey house with a front porch and green lawn under a clear sky",
  },
  {
    id: "phone-and-telecare",
    title: "Phone & telecare",
    description: "Tell us about phone lines or care alarms before switching.",
    image: "/Images/fibre/9.png",
    alt: "Modern bright kitchen with white cabinets, stainless steel appliances, and a breakfast bar",
  },
] as const;

export default function GettingConnectedSection() {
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

        {/* Four-column installation cards */}
        <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {installationCards.map((card) => (
            <article
              key={card.id}
              className="flex flex-col overflow-hidden rounded-3xl border border-[#eaecf4] bg-white shadow-[0_8px_24px_rgba(15,23,42,0.045)]"
            >
              {/* Top photograph */}
              <div className="relative h-[145px] w-full overflow-hidden bg-[#1e293b]">
                <Image
                  src={card.image}
                  alt={card.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover object-center"
                />
              </div>

              {/* Card body */}
              <div className="flex flex-1 flex-col justify-start p-5">
                <h3 className="text-[14px] font-extrabold leading-snug tracking-[-0.015em] text-[#0c1438]">
                  {card.title}
                </h3>

                <p className="mt-1.5 text-[11px] leading-[1.55] text-[#4b5563]">
                  {card.description}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom amber warning banner */}
        <div className="mt-5 flex items-center gap-3 rounded-2xl border border-[#f2dec0] bg-[#fcf2e2] px-4 py-3.5 sm:px-5">
          <AlertTriangle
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
