import Image from "next/image";
import Link from "next/link";

const START_CARDS = [
  {
    title: "I have a phone",
    description: "Keep your phone and add a SIM-only plan.",
    cta: "SIM-only plans →",
    href: "/ee-mobile-plans",
    image: "/Images/footer-mobile-mobile-plans/start-have-phone.webp",
    alt: "Hand holding a smartphone ready for a SIM-only plan",
    icon: "/Images/footer-mobile-mobile-plans/icons/start-phone.svg",
    iconBg: "#3D7BFF",
  },
  {
    title: "Keep my number",
    description:
      "Bring your number with a free code from your current provider.",
    cta: "How switching works →",
    href: "#switching",
    image: "/Images/footer-mobile-mobile-plans/start-keep-number.webp",
    alt: "Person holding their smartphone to switch and keep their mobile number",
    icon: "/Images/footer-mobile-mobile-plans/icons/start-number.svg",
    iconBg: "#E0127C",
  },
  {
    title: "I want eSIM",
    description: "A digital SIM for compatible phones — no card to insert.",
    cta: "eSIM →",
    href: "/esim",
    image: "/Images/footer-mobile-mobile-plans/start-want-esim.webp",
    alt: "Modern smartphone displaying eSIM digital connectivity",
    icon: "/Images/footer-mobile-mobile-plans/icons/start-esim.svg",
    iconBg: "#7B3FE4",
  },
  {
    title: "It’s for business",
    description: "Plans and support for business lines.",
    cta: "Mobile for business →",
    href: "/mobile-for-business",
    image: "/Images/footer-mobile-mobile-plans/start-business-lines.webp",
    alt: "Business professional using a mobile phone at work",
    icon: "/Images/footer-mobile-mobile-plans/icons/start-business.svg",
    iconBg: "#1FB58F",
  },
] as const;

export default function StartHereSection() {
  return (
    <section
      id="start-here"
      className="bg-white px-4 py-14 sm:px-8 lg:px-10 lg:py-[56px]"
    >
      <div className="mx-auto max-w-[1200px]">
        <div className="mx-auto flex max-w-[760px] flex-col items-center text-center">
          <p className="flex items-center justify-center gap-3 uppercase">
            <span
              className="text-[24px] leading-none font-medium italic text-[#E8C9D8] sm:text-[28px]"
              style={{ fontFamily: "var(--font-poppins), sans-serif" }}
            >
              01
            </span>
            <span
              className="text-[12.5px] font-bold tracking-[0.22em] text-[#A3237D]"
              style={{ fontFamily: "var(--font-poppins), sans-serif" }}
            >
              START HERE
            </span>
          </p>
          <h2
            className="mt-2.5 text-[32px] leading-[1.12] font-extrabold tracking-[-0.01em] text-[#0A1446] sm:text-[38px] lg:text-[42px]"
            style={{ fontFamily: "var(--font-poppins), sans-serif" }}
          >
            What are you{" "}
            <span className="text-[#A3237D]">looking for?</span>
          </h2>
          <p className="mt-2.5 text-[16px] leading-[1.6] text-[#1E1B2E] sm:text-[17px]">
            Pick the option that fits — we’ll take you to the right page.
          </p>
        </div>

        <div className="mt-9 grid grid-cols-1 gap-[18px] sm:grid-cols-2 lg:grid-cols-4">
          {START_CARDS.map((card) => (
            <article key={card.title} className="group h-full">
              <Link
                href={card.href}
                className="relative flex h-[363px] flex-col justify-end overflow-hidden rounded-[28px] p-6 transition hover:-translate-y-1 hover:shadow-[0_20px_44px_rgba(10,20,70,0.18)]"
              >
                <Image
                  src={card.image}
                  alt={card.alt}
                  fill
                  sizes="(min-width: 1024px) 287px, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(0deg, rgba(6,14,48,0.96) 35%, rgba(6,14,48,0.15) 100%)",
                  }}
                />

                <div className="relative z-10 flex flex-col items-start">
                  <span
                    className="flex h-[50px] w-[50px] items-center justify-center rounded-[16px]"
                    style={{ backgroundColor: card.iconBg }}
                  >
                    <Image src={card.icon} alt="" width={24} height={24} />
                  </span>

                  <h3
                    className="mt-3 text-[21px] leading-[1.2] font-extrabold text-white"
                    style={{ fontFamily: "var(--font-poppins), sans-serif" }}
                  >
                    {card.title}
                  </h3>
                  <p className="mt-1.5 text-[13.5px] leading-[1.6] text-white/85">
                    {card.description}
                  </p>
                  <span className="mt-2.5 text-[13.5px] font-extrabold text-[#9EC0FF]">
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
