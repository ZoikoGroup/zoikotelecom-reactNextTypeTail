import Image from "next/image";

const correctionCards = [
  {
    title: "Corrections",
    description: "A clear note on the article saying what changed and when.",
    iconBg: "#E0127C",
    icon: "/Images/footer-news-news/icons/card-corrections.svg",
    image: "/Images/footer-news-news/card-corrections.webp",
    imageAlt: "Editing text",
  },
  {
    title: "Updates",
    description: "New information added with an “updated” date.",
    iconBg: "#3D7BFF",
    icon: "/Images/footer-news-news/icons/card-updates.svg",
    image: "/Images/footer-news-news/card-updates.webp",
    imageAlt: "A calendar",
  },
  {
    title: "Withdrawals",
    description: "If a story is removed, we’ll explain why where we can.",
    iconBg: "#7B3FE4",
    icon: "/Images/footer-news-news/icons/card-withdrawals.svg",
    image: "/Images/footer-news-news/card-withdrawals.webp",
    imageAlt: "A desk",
  },
] as const;

export default function CorrectionsUpdatesSection() {
  return (
    <section className="relative w-full overflow-hidden bg-[#12081F] px-6 py-[50px] text-white sm:px-10 lg:px-[120px]">
      {/* Background image */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-25"
      >
        <Image
          src="/Images/footer-news-news/corrections-section-bg.webp"
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
        />
      </div>

      {/* Radial glow overlays */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 90% 0%, rgba(224, 18, 124, 0.35) 0%, rgba(224, 18, 124, 0) 45%), radial-gradient(circle at 0% 100%, rgba(123, 63, 228, 0.35) 0%, rgba(123, 63, 228, 0) 45%)",
        }}
      />

      <div className="relative mx-auto flex max-w-[1200px] flex-col items-center gap-[34px]">
        {/* Header */}
        <div className="flex max-w-[760px] flex-col items-center gap-[9px] text-center">
          <p className="flex items-center justify-center gap-3">
            <span
              className="text-[28px] font-medium italic uppercase leading-none text-[#E8C9D8]"
              style={{ fontFamily: "var(--font-poppins), sans-serif" }}
            >
              05
            </span>
            <span
              className="text-[12.5px] font-bold uppercase tracking-[0.22em] text-white/82"
              style={{ fontFamily: "var(--font-poppins), sans-serif" }}
            >
              Getting it right
            </span>
          </p>

          <h2
            className="pt-[3px] text-[32px] font-extrabold leading-[1.12] tracking-[-0.01em] text-white sm:text-[42px] sm:leading-[47px]"
            style={{ fontFamily: "var(--font-poppins), sans-serif" }}
          >
            Corrections <span className="text-[#FF8FC4]">&amp; updates</span>
          </h2>

          <p className="text-[17px] leading-[27.2px] text-white/82">
            If we get something wrong, we’ll say so openly.
          </p>
        </div>

        {/* 3 Dark Cards */}
        <div className="grid w-full grid-cols-1 gap-4 md:grid-cols-3">
          {correctionCards.map((card) => (
            <article
              key={card.title}
              className="flex flex-col overflow-hidden rounded-[26px] border border-white/16 bg-white/[0.07]"
            >
              <div
                className="relative h-[140px] w-full overflow-hidden"
                style={{
                  background:
                    "linear-gradient(160deg, #141E63 0%, #7B3FE4 69%, #E0127C 100%)",
                }}
              >
                <Image
                  src={card.image}
                  alt={card.imageAlt}
                  fill
                  sizes="(min-width: 768px) 388px, 100vw"
                  className="object-cover"
                />
              </div>

              <div className="flex flex-1 flex-col gap-[7px] p-[22px]">
                <div className="flex items-center gap-[10px]">
                  <span
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[11px]"
                    style={{ backgroundColor: card.iconBg }}
                  >
                    <Image
                      src={card.icon}
                      alt=""
                      width={18}
                      height={18}
                      className="h-[18px] w-[18px]"
                    />
                  </span>
                  <h3
                    className="text-[17px] font-extrabold leading-tight text-white"
                    style={{ fontFamily: "var(--font-poppins), sans-serif" }}
                  >
                    {card.title}
                  </h3>
                </div>

                <p className="text-[13.5px] leading-[21.6px] text-white/82">
                  {card.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
