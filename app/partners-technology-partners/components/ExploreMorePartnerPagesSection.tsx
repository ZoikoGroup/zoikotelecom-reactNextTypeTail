import Image from "next/image";
import Link from "next/link";

const partnerPages = [
  {
    eyebrow: "Programme",
    title: "Partner Programme",
    description: "Sell or refer Zoiko services.",
    cta: "Explore →",
    href: "/become-a-reseller",
    image: "/Images/partners-technology-partners/explore-partner-programme.webp",
  },
  {
    eyebrow: "Resources",
    title: "Partner Resources",
    description: "Guides and technical material.",
    cta: "Browse →",
    href: "#",
    image: "/Images/partners-technology-partners/explore-partner-resources.webp",
  },
  {
    eyebrow: "Support",
    title: "Channel Support",
    description: "Help for approved partners.",
    cta: "Get support →",
    href: "/channel-support",
    image: "/Images/partners-technology-partners/explore-channel-support.webp",
  },
] as const;

export default function ExploreMorePartnerPagesSection() {
  return (
    <section className="mx-auto flex w-full max-w-[1248px] flex-col gap-7 px-6 py-[50px]">
      {/* Header */}
      <div className="flex flex-col gap-3">
        <p className="flex items-center gap-3">
          <span
            className="text-[28px] font-medium italic uppercase leading-none text-[#E8C9D8]"
            style={{ fontFamily: "var(--font-poppins), sans-serif" }}
          >
            07
          </span>
          <span
            className="text-[12.5px] font-bold uppercase tracking-[0.22em] text-[#A3237D]"
            style={{ fontFamily: "var(--font-poppins), sans-serif" }}
          >
            Partner pages
          </span>
        </p>

        <h2
          className="text-[32px] font-extrabold leading-[1.12] tracking-[-0.01em] text-[#0A1446] sm:text-[42px] sm:leading-[47px]"
          style={{ fontFamily: "var(--font-poppins), sans-serif" }}
        >
          Explore <span className="text-[#A3237D]">more</span>
        </h2>
      </div>

      {/* 3 Cards */}
      <div className="grid grid-cols-1 gap-[18px] md:grid-cols-3">
        {partnerPages.map((card) => (
          <Link
            key={card.title}
            href={card.href}
            className="group block overflow-hidden rounded-[26px] border border-[#E3E6F2] bg-white shadow-[0_10px_20px_rgba(0,0,0,0.1)] transition hover:-translate-y-0.5 hover:border-[#C7CFE6]"
          >
            <article className="flex h-full flex-col">
              <div
                className="relative h-[190px] w-full overflow-hidden"
                style={{
                  background:
                    "linear-gradient(154deg, #141E63 0%, #7B3FE4 65%, #E0127C 100%)",
                }}
              >
                <Image
                  src={card.image}
                  alt={card.title}
                  fill
                  sizes="(min-width: 768px) 388px, 100vw"
                  className="object-cover transition duration-300 group-hover:scale-[1.03]"
                />
              </div>

              <div className="flex flex-1 flex-col gap-1 px-[22px] pb-5 pt-[25px]">
                <p
                  className="text-[11.5px] font-bold uppercase tracking-[0.14em] text-[#A3237D]"
                  style={{ fontFamily: "var(--font-poppins), sans-serif" }}
                >
                  {card.eyebrow}
                </p>

                <h3
                  className="pt-1 text-[22px] font-bold leading-[1.25] text-[#0A1446]"
                  style={{ fontFamily: "var(--font-poppins), sans-serif" }}
                >
                  {card.title}
                </h3>

                <p className="text-[14.5px] leading-[23.2px] text-[#1E1B2E]">
                  {card.description}
                </p>

                <p
                  className="pt-1 text-[14px] font-semibold text-[#E0127C]"
                  style={{ fontFamily: "var(--font-poppins), sans-serif" }}
                >
                  {card.cta}
                </p>
              </div>
            </article>
          </Link>
        ))}
      </div>
    </section>
  );
}
