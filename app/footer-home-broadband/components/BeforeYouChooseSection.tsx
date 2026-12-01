import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

const sectionContent = {
  id: "switching-and-installation",
  step: "04",
  eyebrow: "SWITCHING & INSTALLATION",
  headingPrefix: "Before you ",
  headingAccent: "choose",
} as const;

interface ChoiceCardItem {
  id: "new-switching-or-moving" | "installation-and-permissions";
  title: string;
  description: string;
  ctaLabel: string;
  href: string;
  image: string;
  alt: string;
}

const choiceCards: readonly ChoiceCardItem[] = [
  {
    id: "new-switching-or-moving",
    title: "New, switching or moving?",
    description:
      "Check your current contract, exit fees and the new property’s availability. Existing customers upgrade through their account.",
    ctaLabel: "Ask about your situation",
    href: "/contact?topic=broadband-switching",
    image: "/Images/bb/2.png",
    alt: "Two people shaking hands across a table in a bright meeting room",
  },
  {
    id: "installation-and-permissions",
    title: "Installation & permissions",
    description:
      "Self-install, engineer or assessment — plus any landlord permission or phone and power needs.",
    ctaLabel: "Ask about installation",
    href: "/contact?topic=broadband-installation",
    image: "/Images/bb/3.png",
    alt: "Overhead view of technical diagrams, a yellow tool box, and hands working at a desk",
  },
] as const;

export default function BeforeYouChooseSection() {
  return (
    <section
      id={sectionContent.id}
      className="w-full bg-[#f5f6fb] px-4 py-14 sm:px-8 lg:px-12"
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

        {/* Two horizontal split cards */}
        <div className="mt-7 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {choiceCards.map((card) => (
            <article
              key={card.id}
              className="flex flex-col overflow-hidden rounded-3xl border border-[#eaecf4] bg-white shadow-[0_8px_24px_rgba(15,23,42,0.04)] sm:flex-row"
            >
              {/* Left image panel */}
              <div className="relative h-48 w-full shrink-0 overflow-hidden bg-[#1e293b] sm:h-auto sm:w-[168px]">
                <Image
                  src={card.image}
                  alt={card.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, 168px"
                  className="object-cover object-center"
                />
              </div>

              {/* Right content panel */}
              <div className="flex flex-1 flex-col justify-center p-6 sm:px-6 sm:py-6">
                <h3 className="text-[14px] font-extrabold leading-snug tracking-[-0.015em] text-[#0c1438]">
                  {card.title}
                </h3>

                <p className="mt-1.5 text-[11px] leading-[1.55] text-[#4b5563]">
                  {card.description}
                </p>

                <div className="mt-4">
                  <Link
                    href={card.href}
                    className="inline-flex items-center gap-0.5 text-[11px] font-bold text-[#c81878] transition hover:underline"
                  >
                    <span>{card.ctaLabel}</span>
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
