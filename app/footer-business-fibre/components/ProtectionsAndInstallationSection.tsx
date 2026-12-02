import Image from "next/image";
import { Shield } from "lucide-react";

const sectionContent = {
  id: "protections-and-installation",
  step: "08",
  eyebrow: "BEFORE YOU SWITCH",
  headingPrefix: "Protections ",
  headingAccent: "& installation",
  featuredCard: {
    title: "Small business? Extra protections may apply",
    paragraphs: [
      "If your business has 10 or fewer employees, you may be entitled to a contract summary and other pre-contract information before you agree, as well as rules on contract terms and renewal.",
      "Which protections apply is confirmed in the contract information you receive — we won’t assume your category.",
    ],
  },
} as const;

interface InstallationCardItem {
  id:
    | "site-survey"
    | "landlord-permission"
    | "voice-and-numbers"
    | "install-date";
  title: string;
  description: string;
  image: string;
  alt: string;
}

const installationCards: readonly InstallationCardItem[] = [
  {
    id: "site-survey",
    title: "Site survey",
    description: "Some sites need a survey before installation.",
    image: "/Images/fibre/19.png",
    alt: "Exterior view of a two-storey building with front porch and manicured lawn",
  },
  {
    id: "landlord-permission",
    title: "Landlord permission",
    description: "Wayleave or landlord consent may be needed.",
    image: "/Images/fibre/20.png",
    alt: "Close-up of two people shaking hands in an indoor office setting",
  },
  {
    id: "voice-and-numbers",
    title: "Voice & numbers",
    description: "Migration and number continuity are reviewed first.",
    image: "/Images/fibre/21.png",
    alt: "Business support specialists working with headsets and laptops at a table",
  },
  {
    id: "install-date",
    title: "Install date",
    description: "Only confirmed after acceptance — never instant.",
    image: "/Images/fibre/22.png",
    alt: "Overhead view of technical diagrams, tools, and hands working at a desk",
  },
] as const;

export default function ProtectionsAndInstallationSection() {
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
            <span className="text-[#b81d78]">
              {sectionContent.headingAccent}
            </span>
          </h2>
        </div>

        {/* Main 12-column grid: left featured gradient card + right 2x2 photo cards */}
        <div className="mt-7 grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Left featured small business protection card */}
          <article className="flex flex-col rounded-[24px] border border-[#ebd8f2] bg-gradient-to-br from-[#fae8f4] via-[#f5ebf9] to-[#ebeefc] p-7 shadow-[0_8px_24px_rgba(15,23,42,0.03)] lg:col-span-6">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#e1187d] text-white shadow-[0_6px_16px_rgba(225,24,125,0.3)]">
              <Shield className="h-5 w-5 stroke-[2]" aria-hidden="true" />
            </div>

            <h3 className="mt-5 text-[16.5px] font-extrabold leading-snug tracking-[-0.015em] text-[#0c1438]">
              {sectionContent.featuredCard.title}
            </h3>

            <div className="mt-3 space-y-3 text-[11.5px] leading-[1.6] text-[#4b5563]">
              {sectionContent.featuredCard.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </article>

          {/* Right 2x2 grid of installation & prerequisite cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-6">
            {installationCards.map((card) => (
              <article
                key={card.id}
                className="flex flex-col overflow-hidden rounded-[20px] border border-[#eaecf4] bg-white shadow-[0_6px_20px_rgba(15,23,42,0.04)]"
              >
                <div className="relative h-[104px] w-full overflow-hidden bg-[#1e293b]">
                  <Image
                    src={card.image}
                    alt={card.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, 25vw"
                    className="object-cover object-center"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-center px-4 py-3.5">
                  <h3 className="text-[12.5px] font-extrabold leading-snug tracking-[-0.01em] text-[#0c1438]">
                    {card.title}
                  </h3>

                  <p className="mt-1 text-[10.5px] leading-[1.45] text-[#4b5563]">
                    {card.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
