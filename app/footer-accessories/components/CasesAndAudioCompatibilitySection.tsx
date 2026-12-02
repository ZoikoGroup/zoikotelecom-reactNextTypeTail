import Image from "next/image";
import Link from "next/link";
import { Check, ChevronRight } from "lucide-react";

const sectionContent = {
  id: "cases-and-audio-compatibility",
} as const;

interface AccessoryDetailCard {
  id: "cases-and-protectors" | "audio-and-headsets";
  badge: string;
  heading: string;
  description: string;
  image: string;
  alt: string;
  imagePosition: "left" | "right";
  checklist: readonly string[];
  cta?: {
    label: string;
    href: string;
  };
}

const accessoryDetailCards: readonly AccessoryDetailCard[] = [
  {
    id: "cases-and-protectors",
    badge: "CASES & PROTECTORS",
    heading: "A fit for one model isn’t a fit for all",
    description:
      "Phones that look alike can have different camera, button and port layouts between generations.",
    image: "/Images/acc/6.png",
    alt: "Smartphones in clear cases, a magnetic ring case, and a tempered glass screen protector on a soft lilac surface",
    imagePosition: "left",
    checklist: [
      "Exact device model and generation",
      "Camera, port and biometric cut-outs",
      "Magnetic accessories and wireless charging",
      "Drop-protection claims need evidence",
    ],
  },
  {
    id: "audio-and-headsets",
    badge: "AUDIO & HEADSETS",
    heading: "Sound that works with your device",
    description:
      "The Bluetooth version and supported codecs matter more than a logo.",
    image: "/Images/acc/7.png",
    alt: "Over-ear headphones with cable resting on a clean light studio surface",
    imagePosition: "right",
    checklist: [
      "Bluetooth version and codec support",
      "Headphone socket, USB-C audio or an adapter",
      "Microphone quality for calls",
      "Hearing-aid and accessibility needs",
    ],
    cta: {
      label: "Ask about accessible audio",
      href: "/contact?topic=accessories&focus=accessible-audio",
    },
  },
] as const;

export default function CasesAndAudioCompatibilitySection() {
  return (
    <section
      id={sectionContent.id}
      className="w-full bg-white px-4 py-12 sm:px-8 lg:px-12"
    >
      <div className="mx-auto max-w-[1120px] space-y-6">
        {accessoryDetailCards.map((card) => {
          const isImageLeft = card.imagePosition === "left";

          return (
            <article
              key={card.id}
              className="grid grid-cols-1 overflow-hidden rounded-[26px] border border-[#eceef6] bg-white shadow-[0_10px_28px_rgba(15,23,42,0.04)] lg:grid-cols-12"
            >
              {/* Image column */}
              <div
                className={`relative min-h-[240px] w-full bg-[#f1f3f9] sm:min-h-[290px] lg:col-span-6 ${
                  isImageLeft ? "lg:order-1" : "lg:order-2"
                }`}
              >
                <Image
                  src={card.image}
                  alt={card.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center"
                />
              </div>

              {/* Content column */}
              <div
                className={`flex flex-col justify-center p-6 sm:p-8 lg:col-span-6 lg:px-10 lg:py-9 ${
                  isImageLeft ? "lg:order-2" : "lg:order-1"
                }`}
              >
                <div>
                  <span className="inline-flex items-center rounded-full border border-[#f8d7e8] bg-[#fdf2f8] px-3 py-1 text-[8px] font-extrabold uppercase tracking-[0.15em] text-[#b81d78]">
                    {card.badge}
                  </span>

                  <h2 className="mt-3 text-2xl font-extrabold tracking-[-0.025em] text-[#0c1438] sm:text-[28px] sm:leading-[1.18]">
                    {card.heading}
                  </h2>

                  <p className="mt-2 max-w-[440px] text-[11px] leading-[1.55] text-[#4b5563]">
                    {card.description}
                  </p>

                  <ul className="mt-4 space-y-2">
                    {card.checklist.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-[11px] font-medium leading-[1.45] text-[#334155]"
                      >
                        <Check
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 stroke-[2.5] text-[#e1187d]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  {card.cta && (
                    <div className="mt-4">
                      <Link
                        href={card.cta.href}
                        className="inline-flex items-center gap-1 text-[11px] font-bold text-[#c81878] transition hover:underline"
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
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
