import Image from "next/image";
import Link from "next/link";
import SectionHeader from "./SectionHeader";

const relatedPages = [
  {
    eyebrow: "LEGAL",
    title: "ESG Policy",
    description: "Our formal commitments.",
    cta: "Read the policy →",
    href: "/legal-esg-policy",
    image: "/Images/sustainability-esg/related-esg-policy-3dff06.png",
    imageAlt: "Wind turbines at sunset",
  },
  {
    eyebrow: "LEGAL",
    title: "Modern Slavery Policy",
    description: "Fair treatment in our supply chain.",
    cta: "Read the policy →",
    href: "/legal-modern-slavery-policy",
    image: "/Images/sustainability-esg/related-modern-slavery-3dff06.png",
    imageAlt: "Two professionals shaking hands",
  },
  {
    eyebrow: "ABOUT ZOIKO",
    title: "Leadership & Governance",
    description: "Who is responsible for the company.",
    cta: "See more →",
    href: "/leadership-board",
    image: "/Images/sustainability-esg/related-leadership-3dff06.png",
    imageAlt: "Team collaborating around a whiteboard",
  },
] as const;

export default function EsgRelatedPagesSection() {
  return (
    <section
      aria-labelledby="esg-section-10"
      className="w-full bg-white px-6 py-[50px] sm:px-10 lg:px-[120px]"
    >
      <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-[28px]">
        <SectionHeader
          number="10"
          eyebrow="More"
          align="left"
          headingId="esg-section-10"
          title={
            <>
              Related <span className="text-[#A3237D]">pages</span>
            </>
          }
        />

        <div className="grid w-full grid-cols-1 gap-[18px] md:grid-cols-3">
          {relatedPages.map((page) => (
            <Link
              key={page.title}
              href={page.href}
              className="group flex flex-col overflow-hidden rounded-[26px] border border-[#E3E6F2] bg-white shadow-[0px_10px_20px_0px_rgba(0,0,0,0.1)] transition hover:-translate-y-0.5 hover:border-[#CFD5EB]"
            >
              <div
                className="relative h-[190px] w-full overflow-hidden"
                style={{
                  background:
                    "linear-gradient(154deg, rgba(20, 30, 99, 1) 0%, rgba(123, 63, 228, 1) 65%, rgba(224, 18, 124, 1) 100%)",
                }}
              >
                <Image
                  src={page.image}
                  alt={page.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 388px"
                  className="object-cover transition duration-300 group-hover:scale-[1.03]"
                />
              </div>

              <div className="flex flex-col gap-[4px] px-[22px] pt-[25px] pb-[20px]">
                <span
                  className="text-[11.5px] font-bold uppercase tracking-[0.14em] text-[#A3237D]"
                  style={{ fontFamily: "var(--font-poppins), sans-serif" }}
                >
                  {page.eyebrow}
                </span>

                <h3
                  className="pt-[4px] pb-[1px] text-[22px] font-bold leading-[1.25] text-[#0A1446]"
                  style={{ fontFamily: "var(--font-poppins), sans-serif" }}
                >
                  {page.title}
                </h3>

                <p className="text-[14.5px] font-normal leading-[23.2px] text-[#1E1B2E]">
                  {page.description}
                </p>

                <span
                  className="pt-[4px] pb-[1px] text-[14px] font-semibold text-[#E0127C]"
                  style={{ fontFamily: "var(--font-poppins), sans-serif" }}
                >
                  {page.cta}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
