import Image from "next/image";
import Link from "next/link";
import { Check, ChevronRight } from "lucide-react";

const sectionContent = {
  id: "accessibility-and-long-term-support",
  badge: "RESPONSIBLE CHOICE",
  heading: "Accessibility & long-term support",
  description:
    "Every phone is different. Check these for the exact model you’re considering:",
  image: "/Images/phones/7.png",
  alt: "Two colleagues discussing at a wooden table with a smartphone, open notebook, and laptop",
  cta: {
    label: "Ask about accessible phones",
    href: "/contact?topic=mobile-phones&focus=accessibility",
  },
} as const;

interface AccessibilityChecklistItem {
  id:
    | "screen-reader-magnification"
    | "hearing-aid-compatibility"
    | "display-size-readability"
    | "software-updates"
    | "repair-options-spare-parts";
  text: string;
}

const accessibilityChecklist: readonly AccessibilityChecklistItem[] = [
  {
    id: "screen-reader-magnification",
    text: "Screen reader and magnification support",
  },
  {
    id: "hearing-aid-compatibility",
    text: "Hearing-aid compatibility",
  },
  {
    id: "display-size-readability",
    text: "Display size and readability",
  },
  {
    id: "software-updates",
    text: "How long software updates are provided",
  },
  {
    id: "repair-options-spare-parts",
    text: "Repair options and spare parts",
  },
] as const;

export default function AccessibilityAndSupportSection() {
  return (
    <section
      id={sectionContent.id}
      className="w-full overflow-hidden bg-white text-[#0c1438]"
    >
      <div className="grid w-full grid-cols-1 lg:grid-cols-12">
        {/* Left full-bleed photograph */}
        <div className="relative min-h-[260px] w-full sm:min-h-[340px] lg:col-span-6 lg:min-h-[410px]">
          <Image
            src={sectionContent.image}
            alt={sectionContent.alt}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover object-center"
          />
        </div>

        {/* Right content column */}
        <div className="flex flex-col justify-center px-6 py-12 sm:px-10 lg:col-span-6 lg:px-12 lg:py-14">
          <div className="max-w-[520px]">
            <span className="inline-flex items-center rounded-full border border-[#f8d7e8] bg-[#fdf2f8] px-3 py-1 text-[8.5px] font-extrabold uppercase tracking-[0.14em] text-[#b81d78]">
              {sectionContent.badge}
            </span>

            <h2 className="mt-3 text-3xl font-extrabold tracking-[-0.025em] text-[#0c1438] sm:text-[34px]">
              {sectionContent.heading}
            </h2>

            <p className="mt-2 text-[12px] leading-[1.6] text-[#4b5563]">
              {sectionContent.description}
            </p>

            <ul className="mt-4 space-y-2.5">
              {accessibilityChecklist.map((item) => (
                <li
                  key={item.id}
                  className="flex items-start gap-2.5 text-[11.5px] font-medium leading-[1.45] text-[#334155]"
                >
                  <Check
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 stroke-[2.5] text-[#e1187d]"
                    aria-hidden="true"
                  />
                  <span>{item.text}</span>
                </li>
              ))}
            </ul>

            <div className="mt-5">
              <Link
                href={sectionContent.cta.href}
                className="inline-flex items-center gap-1 text-[11.5px] font-bold text-[#c81878] transition hover:underline"
              >
                <span>{sectionContent.cta.label}</span>
                <ChevronRight
                  className="h-3.5 w-3.5 shrink-0 stroke-[2.2]"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
