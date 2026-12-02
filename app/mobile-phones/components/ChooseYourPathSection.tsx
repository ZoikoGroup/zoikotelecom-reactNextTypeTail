import Image from "next/image";
import Link from "next/link";
import { ChevronRight, Info } from "lucide-react";

const sectionContent = {
  id: "choose-your-path",
  step: "01",
  eyebrow: "WHERE TO START",
  headingPrefix: "Choose ",
  headingAccent: "your path",
  description:
    "Advice for personal and business buyers — and support if you already have a phone with us.",
  notice:
    "Our online phone shop isn’t live yet, so we don’t show models, stock or prices here. Use this page to understand your options, then ask us what’s currently available.",
} as const;

interface PhonePathCardItem {
  id: "personal" | "business" | "existing-customer";
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  overlayClass: string;
  cta: {
    label: string;
    href: string;
  };
}

const phonePathCards: readonly PhonePathCardItem[] = [
  {
    id: "personal",
    eyebrow: "PERSONAL",
    title: "Choosing a phone for you",
    description: "Tell us what you need and ask what’s available right now.",
    image: "/Images/phones/2.png",
    alt: "Close-up of a smartphone held outdoors against a soft blurred sky and water background",
    overlayClass:
      "bg-gradient-to-t from-[#d41279]/95 via-[#7c1d6f]/55 to-[#1e1b38]/20",
    cta: {
      label: "Ask about a phone",
      href: "/contact?topic=mobile-phones&segment=personal",
    },
  },
  {
    id: "business",
    eyebrow: "BUSINESS",
    title: "Phones for your team",
    description:
      "Talk to us about handsets and support — no assumed bulk pricing or stock.",
    image: "/Images/phones/3.png",
    alt: "Team members collaborating with laptops around a table in a wooden workspace",
    overlayClass:
      "bg-gradient-to-t from-[#1d4ed8]/95 via-[#1e3a8a]/55 to-[#172554]/20",
    cta: {
      label: "Business enquiry",
      href: "/contact?topic=mobile-phones&segment=business",
    },
  },
  {
    id: "existing-customer",
    eyebrow: "EXISTING CUSTOMER",
    title: "Help with your phone",
    description:
      "Device or account help goes to our support team, not a sales form.",
    image: "/Images/phones/4.png",
    alt: "Angled close-up of a smartphone home screen with app icons on a table",
    overlayClass:
      "bg-gradient-to-t from-[#090829]/95 via-[#0f172a]/60 to-[#090829]/25",
    cta: {
      label: "Get support",
      href: "/support/devices",
    },
  },
] as const;

export default function ChooseYourPathSection() {
  return (
    <section
      id={sectionContent.id}
      className="w-full bg-[#FFFFFF] px-4 pb-12 sm:px-8 lg:px-12"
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

        {/* Three-column image cards with bottom gradient overlays */}
        <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-3">
          {phonePathCards.map((card) => (
            <article
              key={card.id}
              className="group relative flex min-h-[275px] flex-col justify-end overflow-hidden rounded-[24px] bg-[#0c1438] p-6 text-white shadow-[0_12px_28px_rgba(15,23,42,0.08)] sm:min-h-[295px]"
            >
              {/* Background photograph */}
              <Image
                src={card.image}
                alt={card.alt}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover object-center transition duration-500 group-hover:scale-[1.03]"
              />

              {/* Colored bottom gradient overlay */}
              <div
                aria-hidden="true"
                className={`absolute inset-0 ${card.overlayClass}`}
              />

              {/* Foreground copy & white pill CTA */}
              <div className="relative z-10">
                <p className="text-[8.5px] font-extrabold uppercase tracking-[0.16em] text-white/80">
                  {card.eyebrow}
                </p>

                <h3 className="mt-1 text-[17px] font-extrabold leading-snug tracking-[-0.015em] text-white">
                  {card.title}
                </h3>

                <p className="mt-1.5 max-w-[290px] text-[11px] leading-[1.55] text-white/85">
                  {card.description}
                </p>

                <div className="mt-4">
                  <Link
                    href={card.cta.href}
                    className="inline-flex items-center gap-1 rounded-full bg-white px-4 py-2 text-[10.5px] font-extrabold text-[#0c1438] shadow-sm transition hover:bg-white/90"
                  >
                    <span>{card.cta.label}</span>
                    <ChevronRight
                      className="h-3 w-3 shrink-0 stroke-[2.5]"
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
