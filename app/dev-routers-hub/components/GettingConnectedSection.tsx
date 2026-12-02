import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

const sectionContent = {
  id: "getting-connected",
  step: "04",
  eyebrow: "SETUP & TROUBLESHOOTING",
  headingPrefix: "Getting ",
  headingAccent: "connected",
  description: "General steps — your equipment’s own guide always comes first.",
  cta: {
    label: "Get help with an existing connection",
    href: "/support/connection",
  },
} as const;

interface ConnectionStepCardItem {
  id: "find-your-socket" | "connect-and-power" | "set-up-and-test";
  stepNumber: string;
  badgeClass: string;
  title: string;
  description: string;
  image: string;
  alt: string;
}

const connectionStepCards: readonly ConnectionStepCardItem[] = [
  {
    id: "find-your-socket",
    stepNumber: "1",
    badgeClass: "bg-[#e1187d] text-white",
    title: "Find your socket",
    description:
      "Identify the ONT, router or phone-line socket your service uses.",
    image: "/Images/dev/2.png",
    alt: "Front exterior of a house with a porch surrounded by trees and a green lawn",
  },
  {
    id: "connect-and-power",
    stepNumber: "2",
    badgeClass: "bg-[#7c3aed] text-white",
    title: "Connect & power",
    description:
      "Plug the WAN or DSL cable into the right port and use stable power.",
    image: "/Images/dev/3.png",
    alt: "Close-up of numbered network switch ports with blue and white Ethernet patch cables",
  },
  {
    id: "set-up-and-test",
    stepNumber: "3",
    badgeClass: "bg-[#2f6df6] text-white",
    title: "Set up & test",
    description:
      "Join your Wi-Fi and test. Line problem or Wi-Fi problem? Check wired first.",
    image: "/Images/dev/4.png",
    alt: "Group of people standing together along a shoreline at sunset",
  },
] as const;

export default function GettingConnectedSection() {
  return (
    <section
      id={sectionContent.id}
      className="w-full bg-[#faf6f4] px-4 py-14 sm:px-8 lg:px-12"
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

        {/* Three-column numbered step cards */}
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {connectionStepCards.map((card) => (
            <article
              key={card.id}
              className="flex flex-col overflow-hidden rounded-[22px] border border-[#eceef6] bg-white shadow-[0_8px_24px_rgba(15,23,42,0.04)]"
            >
              {/* Top photograph with numbered badge */}
              <div className="relative h-[142px] w-full overflow-hidden bg-[#1e293b]">
                <Image
                  src={card.image}
                  alt={card.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover object-center"
                />

                <span
                  className={`relative z-10 mt-3 ml-3 inline-flex h-7 w-7 items-center justify-center rounded-lg text-[11px] font-extrabold shadow-xs ${card.badgeClass}`}
                >
                  {card.stepNumber}
                </span>
              </div>

              {/* Card body */}
              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-[14.5px] font-extrabold leading-snug tracking-[-0.015em] text-[#0c1438]">
                  {card.title}
                </h3>

                <p className="mt-1.5 text-[10.5px] leading-[1.55] text-[#4b5563]">
                  {card.description}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Centered bottom action link */}
        <div className="mt-7 text-center">
          <Link
            href={sectionContent.cta.href}
            className="inline-flex items-center gap-1 text-[11px] font-bold text-[#c81878] transition hover:underline"
          >
            <span>{sectionContent.cta.label}</span>
            <ChevronRight
              className="h-3.5 w-3.5 shrink-0 stroke-[2.2]"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
