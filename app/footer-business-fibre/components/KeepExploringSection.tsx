import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const sectionContent = {
  id: "keep-exploring",
  step: "10",
  eyebrow: "RELATED",
  headingPrefix: "Keep ",
  headingAccent: "exploring",
} as const;

interface RelatedCardItem {
  id: "full-fibre" | "connectivity-and-cloud" | "unified-communications";
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  cta: {
    label: string;
    href: string;
  };
}

const relatedCards: readonly RelatedCardItem[] = [
  {
    id: "full-fibre",
    eyebrow: "TECHNOLOGY",
    title: "Full Fibre",
    description: "How fibre to the premises works.",
    image: "/Images/fibre/23.png",
    alt: "Exterior of a grey two-storey house with white porch and green front lawn",
    cta: {
      label: "About full fibre",
      href: "/full-fibre",
    },
  },
  {
    id: "connectivity-and-cloud",
    eyebrow: "BUSINESS",
    title: "Connectivity & Cloud",
    description: "Wider connectivity for your organisation.",
    image: "/Images/fibre/24.png",
    alt: "Aerial view of tall urban skyscrapers along a waterfront skyline",
    cta: {
      label: "Explore",
      href: "/business/connectivity-cloud",
    },
  },
  {
    id: "unified-communications",
    eyebrow: "BUSINESS",
    title: "Unified Communications",
    description: "Voice, video and messaging for teams.",
    image: "/Images/fibre/25.png",
    alt: "Presenter speaking in front of a screen while team members sit in a brick-walled room",
    cta: {
      label: "Explore",
      href: "/business/unified-communications",
    },
  },
] as const;

export default function KeepExploringSection() {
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

        {/* Three-column related cards */}
        <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-3">
          {relatedCards.map((card) => (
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
                  <p className="text-[8.5px] font-extrabold uppercase tracking-[0.16em] text-[#b81d78]">
                    {card.eyebrow}
                  </p>

                  <h3 className="mt-1.5 text-[15px] font-extrabold leading-snug tracking-[-0.015em] text-[#0c1438]">
                    {card.title}
                  </h3>

                  <p className="mt-1 text-[11px] leading-[1.55] text-[#4b5563]">
                    {card.description}
                  </p>
                </div>

                <div className="mt-4">
                  <Link
                    href={card.cta.href}
                    className="inline-flex items-center gap-1 text-[11px] font-bold text-[#c81878] transition hover:underline"
                  >
                    <span>{card.cta.label}</span>
                    <ArrowRight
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
