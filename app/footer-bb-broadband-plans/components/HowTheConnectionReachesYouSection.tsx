import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

const sectionContent = {
  id: "how-the-connection-reaches-you",
  step: "03",
  eyebrow: "TECHNOLOGY",
  headingPrefix: "How the connection ",
  headingAccent: "reaches you",
} as const;

interface ConnectionPathCardItem {
  id: "full-fibre" | "part-fibre" | "other-connections";
  title: string;
  description: string;
  image: string;
  alt: string;
  cta?: {
    label: string;
    href: string;
  };
}

const connectionPathCards: readonly ConnectionPathCardItem[] = [
  {
    id: "full-fibre",
    title: "Full fibre",
    description: "Fibre-optic cable all the way to your property.",
    image: "/Images/plans/2.png",
    alt: "Close-up of cyan and white fibre-optic patch cables connected into network ports",
    cta: {
      label: "About full fibre",
      href: "/full-fibre",
    },
  },
  {
    id: "part-fibre",
    title: "Part fibre",
    description: "Fibre to a street cabinet, then copper to your home.",
    image: "/Images/plans/3.png",
    alt: "Glowing amber and violet fibre-optic strands with light points inside translucent cables",
  },
  {
    id: "other-connections",
    title: "Other connections",
    description: "Copper or cable for more of the route — where that applies.",
    image: "/Images/plans/4.png",
    alt: "Blue network cables routed into a rack switch with status indicators",
  },
] as const;

export default function HowTheConnectionReachesYouSection() {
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
        </div>

        {/* Three-column connection path cards */}
        <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-3">
          {connectionPathCards.map((card) => (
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
                  <h3 className="text-[15px] font-extrabold leading-snug tracking-[-0.015em] text-[#0c1438]">
                    {card.title}
                  </h3>

                  <p className="mt-1.5 text-[11px] leading-[1.55] text-[#4b5563]">
                    {card.description}
                  </p>
                </div>

                {card.cta && (
                  <div className="mt-4">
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
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
