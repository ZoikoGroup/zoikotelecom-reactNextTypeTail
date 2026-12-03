const evidenceCards = [
  {
    badge: "Supported",
    badgeBg: "#EAF1FF",
    badgeColor: "#3D7BFF",
    dotColor: "#3D7BFF",
    title: "Checked and current",
    description:
      "Validated by the owning team, with a review date and scope.",
  },
  {
    badge: "Under assessment",
    badgeBg: "#FFF1DA",
    badgeColor: "#B07A00",
    dotColor: "#B07A00",
    title: "Being looked at",
    description: "In review — not yet something to rely on.",
  },
  {
    badge: "Not validated",
    badgeBg: "#EEF0F5",
    badgeColor: "#5A6283",
    dotColor: "#5A6283",
    title: "Not checked",
    description: "No claim is made. Ask before you assume compatibility.",
  },
] as const;

export default function EvidenceLabelsSection() {
  return (
    <section className="mx-auto flex w-full max-w-[1248px] flex-col items-center gap-[34px] px-6 py-[50px]">
      {/* Header */}
      <div className="flex max-w-[760px] flex-col items-center gap-[9px] text-center">
        <p className="flex items-center justify-center gap-3">
          <span
            className="text-[28px] font-medium italic uppercase leading-none text-[#E8C9D8]"
            style={{ fontFamily: "var(--font-poppins), sans-serif" }}
          >
            03
          </span>
          <span
            className="text-[12.5px] font-bold uppercase tracking-[0.22em] text-[#A3237D]"
            style={{ fontFamily: "var(--font-poppins), sans-serif" }}
          >
            Evidence labels
          </span>
        </p>

        <h2
          className="text-[32px] font-extrabold leading-[1.12] tracking-[-0.01em] text-[#0A1446] sm:text-[42px] sm:leading-[47px]"
          style={{ fontFamily: "var(--font-poppins), sans-serif" }}
        >
          What our <span className="text-[#A3237D]">labels mean</span>
        </h2>

        <p className="text-[17px] leading-[27.2px] text-[#1E1B2E]">
          We only say something works once it’s been checked — with a review
          date.
        </p>
      </div>

      {/* 3 Status Cards */}
      <div className="grid w-full grid-cols-1 gap-4 md:grid-cols-3">
        {evidenceCards.map((card) => (
          <article
            key={card.badge}
            className="flex flex-col items-start rounded-[24px] border border-[#E3E6F2] bg-white p-6 shadow-[0_10px_20px_rgba(0,0,0,0.1)]"
          >
            <span
              className="inline-flex items-center gap-2 rounded-full px-3 pb-2 pt-[7px] text-[12px] font-extrabold"
              style={{
                backgroundColor: card.badgeBg,
                color: card.badgeColor,
                fontFamily: "var(--font-poppins), sans-serif",
              }}
            >
              <span
                className="h-[10px] w-[10px] rounded-[5px]"
                style={{ backgroundColor: card.dotColor }}
                aria-hidden="true"
              />
              <span>{card.badge}</span>
            </span>

            <h3
              className="mt-3 text-[18px] font-extrabold leading-[1.3] text-[#0A1446]"
              style={{ fontFamily: "var(--font-poppins), sans-serif" }}
            >
              {card.title}
            </h3>

            <p className="mt-1.5 text-[13.5px] leading-[21.6px] text-[#1E1B2E]">
              {card.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
