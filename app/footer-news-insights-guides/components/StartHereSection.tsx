import Image from "next/image";
import Link from "next/link";

const startHereCards = [
  {
    eyebrow: "BROADBAND",
    accent: "#1FB58F",
    title: "Full Fibre",
    bullets: ["What full fibre is", "How it differs from part fibre"],
    cta: "Read on the Full Fibre page →",
    href: "/footer-broadband-full-fibre",
    image: "/Images/footer-news-insights-guides/start-full-fibre.webp",
    imageAlt: "Fibre optic cables",
    checkIcon: "/Images/footer-news-insights-guides/icons/check-green.svg",
  },
  {
    eyebrow: "BROADBAND",
    accent: "#3D7BFF",
    title: "Ultrafast broadband",
    bullets: ["What “ultrafast” means", "What affects your speed"],
    cta: "Read on the Ultrafast broadband page →",
    href: "/footer-ultra-broadband",
    image: "/Images/footer-news-insights-guides/start-ultrafast-broadband.webp",
    imageAlt: "A home router",
    checkIcon: "/Images/footer-news-insights-guides/icons/check-blue.svg",
  },
  {
    eyebrow: "MOBILE",
    accent: "#7B3FE4",
    title: "eSIM",
    bullets: [
      "Whether your phone supports it",
      "Keeping your QR code safe",
    ],
    cta: "Read on the eSIM page →",
    href: "/esim",
    image: "/Images/footer-news-insights-guides/start-esim.webp",
    imageAlt: "A smartphone",
    checkIcon: "/Images/footer-news-insights-guides/icons/check-purple.svg",
  },
  {
    eyebrow: "MOBILE",
    accent: "#E0127C",
    title: "Roaming",
    bullets: ["Using your phone abroad", "Checking before you travel"],
    cta: "Read on the Roaming page →",
    href: "/roaming-international",
    image: "/Images/footer-news-insights-guides/start-roaming.webp",
    imageAlt: "Travelling by plane",
    checkIcon: "/Images/footer-news-insights-guides/icons/check-pink.svg",
  },
] as const;

export default function StartHereSection() {
  return (
    <section
      id="start"
      className="w-full px-6 py-[50px] sm:px-10 lg:px-[120px]"
      style={{
        background: "linear-gradient(180deg, #F2F6FF 0%, #FFFFFF 100%)",
      }}
    >
      <div className="mx-auto flex max-w-[1200px] flex-col gap-7">
        {/* Header */}
        <div className="flex flex-col gap-[9px]">
          <p className="flex items-center gap-3">
            <span
              className="text-[28px] font-medium italic uppercase leading-none text-[#E8C9D8]"
              style={{ fontFamily: "var(--font-poppins), sans-serif" }}
            >
              02
            </span>
            <span
              className="text-[12.5px] font-bold uppercase tracking-[0.22em] text-[#A3237D]"
              style={{ fontFamily: "var(--font-poppins), sans-serif" }}
            >
              Start here
            </span>
          </p>

          <h2
            className="pt-[3px] text-[32px] font-extrabold leading-[1.12] tracking-[-0.01em] text-[#0A1446] sm:text-[42px] sm:leading-[47px]"
            style={{ fontFamily: "var(--font-poppins), sans-serif" }}
          >
            Guidance <span className="text-[#A3237D]">already on our site</span>
          </h2>

          <p className="text-[17px] leading-[27.2px] text-[#1E1B2E]">
            These product pages include explainers and set-up help today.
          </p>
        </div>

        {/* 4 Guidance Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {startHereCards.map((card) => (
            <Link
              key={card.title}
              href={card.href}
              className="group block overflow-hidden rounded-[26px] border border-[#E3E8F4] bg-white shadow-[0_10px_20px_rgba(0,0,0,0.1)] transition hover:-translate-y-0.5 hover:border-[#C7CFE6]"
            >
              <article className="flex h-full flex-col">
                <div
                  className="relative h-[150px] w-full overflow-hidden"
                  style={{
                    background:
                      "linear-gradient(152deg, #141E63 0%, #7B3FE4 65%, #E0127C 100%)",
                  }}
                >
                  <Image
                    src={card.image}
                    alt={card.imageAlt}
                    fill
                    sizes="(min-width: 1024px) 288px, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition duration-300 group-hover:scale-[1.03]"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <p
                      className="text-[10px] font-extrabold uppercase tracking-[0.14em]"
                      style={{
                        color: card.accent,
                        fontFamily: "var(--font-poppins), sans-serif",
                      }}
                    >
                      {card.eyebrow}
                    </p>

                    <h3
                      className="pb-2 pt-1.5 text-[18px] font-extrabold leading-[1.25] text-[#0A1446]"
                      style={{ fontFamily: "var(--font-poppins), sans-serif" }}
                    >
                      {card.title}
                    </h3>

                    <ul className="flex flex-col gap-[10px] pb-3">
                      {card.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-[10px]"
                        >
                          <span className="mt-0.5 flex h-[21px] w-5 shrink-0 items-center justify-center">
                            <Image
                              src={card.checkIcon}
                              alt=""
                              width={20}
                              height={20}
                              className="h-5 w-5"
                            />
                          </span>
                          <span className="text-[15px] leading-[24px] text-[#3A4268]">
                            {bullet}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <p
                    className="pt-2 text-[13px] font-bold leading-[1.35]"
                    style={{
                      color: card.accent,
                      fontFamily: "var(--font-poppins), sans-serif",
                    }}
                  >
                    {card.cta}
                  </p>
                </div>
              </article>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
