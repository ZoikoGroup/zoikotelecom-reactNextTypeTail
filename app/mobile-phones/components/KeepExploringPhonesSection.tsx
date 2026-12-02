import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const sectionContent = {
  id: "keep-exploring-phones",
  step: "07",
  eyebrow: "RELATED",
  headingPrefix: "Keep ",
  headingAccent: "exploring",
} as const;

interface RelatedPhoneCardItem {
  id: "sim-only-plans" | "esim" | "accessories";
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

const relatedPhoneCards: readonly RelatedPhoneCardItem[] = [
  {
    id: "sim-only-plans",
    eyebrow: "MOBILE",
    title: "SIM-only plans",
    description: "Mobile service without a new handset.",
    image: "/Images/phones/9.png",
    alt: "Close-up of a smartphone screen held outdoors against a soft blurred sky and water background",
    cta: {
      label: "See plans",
      href: "/plans",
    },
  },
  {
    id: "esim",
    eyebrow: "MOBILE",
    title: "eSIM",
    description: "How eSIM works and what you need.",
    image: "/Images/phones/10.png",
    alt: "Angled close-up of a smartphone screen displaying app icons on a light surface",
    cta: {
      label: "About eSIM",
      href: "/esim",
    },
  },
  {
    id: "accessories",
    eyebrow: "DEVICES",
    title: "Accessories",
    description: "Chargers, cases, audio and compatibility.",
    image: "/Images/phones/11.png",
    alt: "Over-ear headphones, smartphone, smartwatch, and laptop arranged on a clean surface",
    cta: {
      label: "Explore accessories",
      href: "/devices/accessories",
    },
  },
] as const;

export default function KeepExploringPhonesSection() {
  return (
    <section
      id={sectionContent.id}
      className="w-full bg-[#faf6f4] px-4 py-14 sm:px-8 lg:px-12"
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

        {/* Three-column related mobile cards */}
        <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-3">
          {relatedPhoneCards.map((card) => (
            <article
              key={card.id}
              className="flex flex-col overflow-hidden rounded-3xl border border-[#eceef6] bg-white shadow-[0_8px_24px_rgba(15,23,42,0.045)]"
            >
              {/* Top photograph */}
              <div className="relative h-[165px] w-full overflow-hidden">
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
