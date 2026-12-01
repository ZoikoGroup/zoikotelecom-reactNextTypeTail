import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

const sectionContent = {
  id: "before-you-switch",
  step: "04",
  eyebrow: "BEFORE YOU SWITCH",
  headingPrefix: "Switching ",
  headingAccent: "& installation",
} as const;

interface SwitchGuideCardItem {
  id: "switching-provider" | "installation";
  title: string;
  description: string;
  image: string;
  alt: string;
  cta: {
    label: string;
    href: string;
  };
}

const switchGuideCards: readonly SwitchGuideCardItem[] = [
  {
    id: "switching-provider",
    title: "Switching provider",
    description:
      "Check your current contract and any exit fees before you commit.",
    image: "/Images/plans/5.png",
    alt: "Close-up of two people shaking hands in an indoor office setting",
    cta: {
      label: "Ask about switching",
      href: "/contact?topic=switching-provider",
    },
  },
  {
    id: "installation",
    title: "Installation",
    description:
      "Timing and engineer visits are confirmed only through a verified order.",
    image: "/Images/plans/6.png",
    alt: "Overhead view of technical diagrams, a yellow toolbox, and hands working at a desk",
    cta: {
      label: "Ask about installation",
      href: "/contact?topic=installation",
    },
  },
] as const;

export default function SwitchingAndInstallationSection() {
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

        {/* Two-column horizontal cards */}
        <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-2">
          {switchGuideCards.map((card) => (
            <article
              key={card.id}
              className="flex flex-col overflow-hidden rounded-3xl border border-[#eaecf4] bg-white shadow-[0_8px_24px_rgba(15,23,42,0.045)] sm:flex-row"
            >
              {/* Left photograph */}
              <div className="relative h-44 w-full shrink-0 overflow-hidden bg-[#1e293b] sm:h-auto sm:w-[165px]">
                <Image
                  src={card.image}
                  alt={card.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, 165px"
                  className="object-cover object-center"
                />
              </div>

              {/* Right content */}
              <div className="flex flex-1 flex-col justify-center p-6">
                <h3 className="text-[14.5px] font-extrabold leading-snug tracking-[-0.015em] text-[#0c1438]">
                  {card.title}
                </h3>

                <p className="mt-1.5 text-[11.5px] leading-[1.55] text-[#4b5563]">
                  {card.description}
                </p>

                <div className="mt-3.5">
                  <Link
                    href={card.cta.href}
                    className="inline-flex items-center gap-0.5 text-[11px] font-bold text-[#c81878] transition hover:underline"
                  >
                    <span>{card.cta.label}</span>
                    <ChevronRight
                      className="h-3.5 w-3.5 shrink-0 stroke-[2.2]"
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
