import Image from "next/image";
import Link from "next/link";

const STANDARD_LINKS = [
  {
    eyebrow: "HOME",
    title: "Broadband plans",
    description: "Our standard home broadband plans.",
    href: "/footer-bb-broadband-plans",
    image: "/Images/holiday-sales-promotions/not-business-home.webp",
    alt: "Home broadband plans card photo",
  },
  {
    eyebrow: "MOBILE",
    title: "SIM-only plans",
    description: "Our standard SIM-only plans.",
    href: "/footer-mobile-mobile-plans",
    image: "/Images/holiday-sales-promotions/not-business-mobile.webp",
    alt: "Mobile SIM-only plans card photo",
  },
] as const;

export default function NotABusinessSection() {
  return (
    <section className="bg-white px-4 py-14 sm:px-8 lg:px-[120px] lg:py-[50px]">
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
              NOT A BUSINESS?
            </span>
          </p>
          <h2
            className="mt-2.5 text-[32px] leading-[1.12] font-extrabold tracking-[-0.01em] text-[#0A1446] sm:text-[38px] lg:text-[42px]"
            style={{ fontFamily: "var(--font-poppins), sans-serif" }}
          >
            Looking for{" "}
            <span className="text-[#A3237D]">home or mobile?</span>
          </h2>
          <p className="mt-2.5 text-[16px] leading-[1.6] text-[#1E1B2E] sm:text-[17px]">
            This seasonal offer is for business broadband and hosted voice only.
            Our standard plans are here.
          </p>
        </div>

        <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-2">
          {STANDARD_LINKS.map((card) => (
            <article key={card.title} className="group">
              <Link
                href={card.href}
                className="flex flex-col overflow-hidden rounded-[26px] border border-[#E3E8F4] bg-white shadow-[0_10px_20px_rgba(0,0,0,0.08)] transition hover:-translate-y-1 hover:shadow-[0_18px_38px_rgba(10,20,70,0.12)] sm:flex-row"
              >
                <div className="relative h-[180px] w-full shrink-0 overflow-hidden bg-[linear-gradient(138deg,#3D7BFF_0%,#7B3FE4_100%)] sm:h-auto sm:w-[180px]">
                  <Image
                    src={card.image}
                    alt={card.alt}
                    fill
                    sizes="(min-width: 640px) 180px, 100vw"
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-center gap-1 p-6 sm:px-6 sm:py-[28px]">
                  <p
                    className="text-[10.5px] font-extrabold tracking-[0.14em] text-[#5B6480] uppercase"
                    style={{ fontFamily: "var(--font-poppins), sans-serif" }}
                  >
                    {card.eyebrow}
                  </p>
                  <h3
                    className="text-[19px] font-extrabold text-[#0A1446]"
                    style={{ fontFamily: "var(--font-poppins), sans-serif" }}
                  >
                    {card.title}
                  </h3>
                  <p className="text-[13.5px] leading-[1.6] text-[#4A5372]">
                    {card.description}
                  </p>
                  <span className="pt-1 text-[13.5px] font-extrabold text-[#E0127C]">
                    See plans →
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
