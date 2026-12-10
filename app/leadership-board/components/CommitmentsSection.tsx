import Image from "next/image";
import Link from "next/link";
import SectionHeader from "./SectionHeader";

const commitments = [
  {
    title: "Policies",
    description: "The public policies that set out how we work.",
    cta: "ESG Policy →",
    href: "/legal-esg-policy",
    accent: "#3D7BFF",
    gradient:
      "linear-gradient(156deg, rgba(61, 123, 255, 1) 0%, rgba(10, 20, 70, 1) 100%)",
    image: "/Images/leadership-board/commit-policies-5be490.png",
    imageAlt: "Documents on a desk",
    icon: "/Images/leadership-board/icons/commit-icon-policies.svg",
  },
  {
    title: "Data & privacy",
    description: "How Zoiko Telecom Ltd handles personal data.",
    cta: "Privacy Policy →",
    href: "/privacy-policy",
    accent: "#7B3FE4",
    gradient:
      "linear-gradient(156deg, rgba(123, 63, 228, 1) 0%, rgba(10, 20, 70, 1) 100%)",
    image: "/Images/leadership-board/commit-privacy-5be490.png",
    imageAlt: "Padlock security symbol",
    icon: "/Images/leadership-board/icons/commit-icon-privacy.svg",
  },
  {
    title: "Fair treatment",
    description: "Extra help for customers who need it.",
    cta: "Vulnerability Policy →",
    href: "/legal-vulnerability-policy",
    accent: "#E0127C",
    gradient:
      "linear-gradient(156deg, rgba(224, 18, 124, 1) 0%, rgba(10, 20, 70, 1) 100%)",
    image: "/Images/leadership-board/commit-fair-treatment-5be490.png",
    imageAlt: "Customer support adviser",
    icon: "/Images/leadership-board/icons/commit-icon-fair.svg",
  },
  {
    title: "Supply chain",
    description: "Our approach to modern slavery risks.",
    cta: "Modern Slavery Policy →",
    href: "/legal-modern-slavery-policy",
    accent: "#1FB58F",
    gradient:
      "linear-gradient(156deg, rgba(31, 181, 143, 1) 0%, rgba(10, 20, 70, 1) 100%)",
    image: "/Images/leadership-board/commit-supply-chain-5be490.png",
    imageAlt: "Business handshake",
    icon: "/Images/leadership-board/icons/commit-icon-supply.svg",
  },
  {
    title: "Accessibility",
    description: "Making our services usable by everyone.",
    cta: "Accessibility →",
    href: "/legal-accessibility",
    accent: "#FFB84D",
    gradient:
      "linear-gradient(156deg, rgba(255, 184, 77, 1) 0%, rgba(10, 20, 70, 1) 100%)",
    image: "/Images/leadership-board/commit-accessibility-5be490.png",
    imageAlt: "Friends smiling together",
    icon: "/Images/leadership-board/icons/commit-icon-access.svg",
  },
  {
    title: "Media enquiries",
    description: "Statements and press contact.",
    cta: "Press Releases →",
    href: "/press-releases",
    accent: "#0A1446",
    gradient: undefined,
    image: "/Images/leadership-board/commit-media-5be490.png",
    imageAlt: "Conference auditorium",
    icon: "/Images/leadership-board/icons/commit-icon-media.svg",
  },
] as const;

export default function CommitmentsSection() {
  return (
    <section
      aria-labelledby="leadership-section-03"
      className="w-full bg-white px-6 py-[50px] sm:px-10 lg:px-[120px]"
    >
      <div className="mx-auto flex w-full max-w-[1200px] flex-col items-center gap-[34px]">
        <SectionHeader
          number="03"
          eyebrow="Governance in practice"
          headingId="leadership-section-03"
          title={
            <>
              Where our <span className="text-[#A3237D]">commitments</span> live
            </>
          }
          subtitle="The public policies that show how the company is run day to day."
        />

        <div className="grid w-full grid-cols-1 gap-[18px] md:grid-cols-2 lg:grid-cols-3">
          {commitments.map((card) => (
            <Link
              key={card.title}
              href={card.href}
              className="group flex flex-col overflow-hidden rounded-[26px] border border-[#E3E8F4] bg-white shadow-[0px_10px_20px_0px_rgba(0,0,0,0.1)] transition hover:-translate-y-0.5 hover:border-[#CFD5EB]"
            >
              {/* Top image + overlapping badge */}
              <div
                className="relative h-[170px] w-full bg-[#0A1446]"
                style={
                  card.gradient ? { background: card.gradient } : undefined
                }
              >
                <Image
                  src={card.image}
                  alt={card.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 388px"
                  className="object-cover"
                />

                <span
                  className="absolute left-[20px] top-[142px] z-10 flex h-[52px] w-[52px] items-center justify-center rounded-[16px] border-4 border-white"
                  style={{ backgroundColor: card.accent }}
                >
                  <Image
                    src={card.icon}
                    alt=""
                    width={22}
                    height={22}
                    className="h-[22px] w-[22px]"
                  />
                </span>
              </div>

              {/* Card Body */}
              <div className="flex flex-col gap-[5px] px-[22px] pt-[36px] pb-[22px]">
                <h3
                  className="py-[1px] text-[18px] font-extrabold leading-[1.3] text-[#0A1446]"
                  style={{ fontFamily: "var(--font-poppins), sans-serif" }}
                >
                  {card.title}
                </h3>

                <p className="pb-[0.59px] text-[13.5px] font-normal leading-[21.6px] text-[#4A5372]">
                  {card.description}
                </p>

                <span
                  className="pt-[6px] pb-[0.59px] text-[13.5px] font-extrabold leading-[1.6]"
                  style={{ color: card.accent }}
                >
                  {card.cta}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
