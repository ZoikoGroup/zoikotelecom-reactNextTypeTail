import Image from "next/image";

const helpKinds = [
  {
    badge: "INSIGHT",
    badgeBg: "#3D7BFF",
    title: "Explains how things work",
    description:
      "Background to help you understand a technology or choice.",
    exampleBg: "#EAF1FF",
    exampleColor: "#3D7BFF",
    exampleText: "What’s the difference between full fibre and part fibre?",
    image: "/Images/footer-news-insights-guides/kind-insight.webp",
    imageAlt: "Reading on a tablet",
  },
  {
    badge: "GUIDE",
    badgeBg: "#1FB58F",
    title: "Step-by-step instructions",
    description:
      "What you need first, then each step and what should happen.",
    exampleBg: "#E9FBF5",
    exampleColor: "#1FB58F",
    exampleText: "How to set up an eSIM on a supported phone.",
    image: "/Images/footer-news-insights-guides/kind-guide.webp",
    imageAlt: "Setting up a phone",
  },
  {
    badge: "TROUBLESHOOT",
    badgeBg: "#E0127C",
    title: "Fixes for common problems",
    description: "Safe checks to try, and when to stop and contact us.",
    exampleBg: "#FCE7F1",
    exampleColor: "#E0127C",
    exampleText: "My broadband keeps dropping — what can I check?",
    image: "/Images/footer-news-insights-guides/kind-troubleshoot.webp",
    imageAlt: "Fixing a device",
  },
] as const;

export default function ThreeKindsOfHelpSection() {
  return (
    <section className="mx-auto flex w-full max-w-[1248px] flex-col items-center gap-[34px] px-6 py-[50px]">
      {/* Header */}
      <div className="flex max-w-[760px] flex-col items-center gap-[9px] text-center">
        <p className="flex items-center justify-center gap-3">
          <span
            className="text-[28px] font-medium italic uppercase leading-none text-[#E8C9D8]"
            style={{ fontFamily: "var(--font-poppins), sans-serif" }}
          >
            01
          </span>
          <span
            className="text-[12.5px] font-bold uppercase tracking-[0.22em] text-[#A3237D]"
            style={{ fontFamily: "var(--font-poppins), sans-serif" }}
          >
            Three kinds of help
          </span>
        </p>

        <h2
          className="pt-[3px] text-[32px] font-extrabold leading-[1.12] tracking-[-0.01em] text-[#0A1446] sm:text-[42px] sm:leading-[47px]"
          style={{ fontFamily: "var(--font-poppins), sans-serif" }}
        >
          Insight, guide <span className="text-[#A3237D]">or troubleshoot?</span>
        </h2>

        <p className="text-[17px] leading-[27.2px] text-[#1E1B2E]">
          Every item in the library will carry one of these labels.
        </p>
      </div>

      {/* 3 Help Kind Cards */}
      <div className="grid w-full grid-cols-1 gap-[18px] md:grid-cols-3">
        {helpKinds.map((card) => (
          <article
            key={card.badge}
            className="relative flex flex-col overflow-hidden rounded-[28px] border border-[#E3E8F4] bg-white shadow-[0_10px_20px_rgba(0,0,0,0.1)]"
          >
            {/* Top Image */}
            <div
              className="relative h-[180px] w-full overflow-hidden"
              style={{
                background:
                  "linear-gradient(155deg, #141E63 0%, #7B3FE4 66%, #E0127C 100%)",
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

            {/* Overlapping Badge */}
            <span
              className="absolute left-[21px] top-[147px] z-10 inline-flex rounded-[8px] px-3 pb-2 pt-[7px] text-[11.5px] font-extrabold uppercase tracking-[0.12em] text-white shadow-[0_8px_16px_rgba(0,0,0,0.2)]"
              style={{
                backgroundColor: card.badgeBg,
                fontFamily: "var(--font-poppins), sans-serif",
              }}
            >
              {card.badge}
            </span>

            {/* Card Body */}
            <div className="flex flex-1 flex-col justify-between px-6 pb-6 pt-[30px]">
              <div>
                <h3
                  className="text-[20px] font-extrabold leading-[1.25] text-[#0A1446]"
                  style={{ fontFamily: "var(--font-poppins), sans-serif" }}
                >
                  {card.title}
                </h3>

                <p className="pb-3 pt-1.5 text-[14px] leading-[22.4px] text-[#1E1B2E]">
                  {card.description}
                </p>
              </div>

              <div
                className="mt-2 rounded-[14px] px-[14px] pb-[13px] pt-3"
                style={{ backgroundColor: card.exampleBg }}
              >
                <p
                  className="pb-0.5 text-[9.5px] font-extrabold uppercase tracking-[0.14em]"
                  style={{
                    color: card.exampleColor,
                    fontFamily: "var(--font-poppins), sans-serif",
                  }}
                >
                  For example
                </p>
                <p
                  className="text-[12.5px] font-bold leading-[1.4] text-[#0A1446]"
                  style={{ fontFamily: "var(--font-poppins), sans-serif" }}
                >
                  {card.exampleText}
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
