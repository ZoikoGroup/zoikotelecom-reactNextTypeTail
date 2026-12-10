import Image from "next/image";
import Link from "next/link";

const MORE_IN_MOBILE = [
  {
    eyebrow: "MOBILE",
    title: "Phone & SIM Plans",
    description: "Thinking about a new phone too?",
    cta: "Find out →",
    href: "/sim-only-plans",
    image: "/Images/footer-mobile-mobile-plans/more-phone-sim-plans.webp",
    alt: "Person selecting a phone and SIM plan on their device",
  },
  {
    eyebrow: "MOBILE",
    title: "Multi-line Plans",
    description: "More than one connection.",
    cta: "Find out →",
    href: "/multi-line-plans",
    image: "/Images/footer-mobile-mobile-plans/more-multiline-plans.webp",
    alt: "Family connecting multiple phones on multi-line plans",
  },
  {
    eyebrow: "MOBILE",
    title: "eSIM",
    description: "A digital SIM for compatible phones.",
    cta: "See eSIM →",
    href: "/esim",
    image: "/Images/footer-mobile-mobile-plans/more-esim.webp",
    alt: "Smartphone compatible with digital eSIM activation",
  },
] as const;

export default function KeepExploringMobileSection() {
  return (
    <section className="bg-white px-4 py-14 sm:px-8 lg:px-10 lg:py-[50px]">
      <div className="mx-auto max-w-[1200px]">
        <div>
          <p className="flex items-center gap-3 uppercase">
            <span
              className="text-[24px] leading-none font-medium italic text-[#E8C9D8] sm:text-[28px]"
              style={{ fontFamily: "var(--font-poppins), sans-serif" }}
            >
              05
            </span>
            <span
              className="text-[12.5px] font-bold tracking-[0.22em] text-[#A3237D]"
              style={{ fontFamily: "var(--font-poppins), sans-serif" }}
            >
              MORE IN MOBILE
            </span>
          </p>
          <h2
            className="mt-2.5 text-[32px] leading-[1.12] font-extrabold tracking-[-0.01em] text-[#0A1446] sm:text-[38px] lg:text-[42px]"
            style={{ fontFamily: "var(--font-poppins), sans-serif" }}
          >
            Keep <span className="text-[#A3237D]">exploring</span>
          </h2>
        </div>

        <div className="mt-7 grid grid-cols-1 gap-[18px] sm:grid-cols-2 lg:grid-cols-3">
          {MORE_IN_MOBILE.map((card) => (
            <article
              key={card.title}
              className="group flex flex-col overflow-hidden rounded-[26px] border border-[#E3E6F2] bg-white shadow-[0_10px_20px_rgba(0,0,0,0.08)] transition hover:-translate-y-1 hover:shadow-[0_18px_38px_rgba(10,20,70,0.12)]"
            >
              <Link href={card.href} className="flex h-full flex-col">
                <div className="relative h-[190px] w-full overflow-hidden">
                  <Image
                    src={card.image}
                    alt={card.alt}
                    fill
                    sizes="(min-width: 1024px) 388px, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="flex flex-1 flex-col px-[22px] pt-[25px] pb-[20px]">
                  <p className="text-[11.5px] font-bold tracking-[0.14em] text-[#A3237D] uppercase">
                    {card.eyebrow}
                  </p>
                  <h3
                    className="mt-1.5 text-[22px] leading-[1.25] font-bold text-[#0A1446]"
                    style={{ fontFamily: "var(--font-poppins), sans-serif" }}
                  >
                    {card.title}
                  </h3>
                  <p className="mt-1.5 text-[14.5px] leading-[1.6] text-[#1E1B2E]">
                    {card.description}
                  </p>
                  <span className="mt-auto pt-3 text-[14px] font-semibold text-[#E0127C]">
                    {card.cta}
                  </span>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
