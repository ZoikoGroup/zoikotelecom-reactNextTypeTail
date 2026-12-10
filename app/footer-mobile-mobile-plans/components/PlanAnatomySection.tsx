import Image from "next/image";

interface AnatomyCardItem {
  tag: string;
  tagColor: string;
  title: string;
  description: string;
}

const LEFT_ITEMS: readonly AnatomyCardItem[] = [
  {
    tag: "DATA",
    tagColor: "#E0127C",
    title: "Monthly data",
    description:
      "How much internet use is included each month, and what happens if you go over.",
  },
  {
    tag: "CALLS & TEXTS",
    tagColor: "#3D7BFF",
    title: "Minutes and texts",
    description:
      "Which UK calls and texts are included, and any numbers charged separately.",
  },
  {
    tag: "COVERAGE",
    tagColor: "#1FB58F",
    title: "4G and 5G",
    description:
      "Available in some areas and on compatible phones. Check your postcode first.",
  },
] as const;

const RIGHT_ITEMS: readonly AnatomyCardItem[] = [
  {
    tag: "PLAN LENGTH",
    tagColor: "#7B3FE4",
    title: "30-day or longer",
    description:
      "Rolling monthly plans or a fixed term — the plan shows which.",
  },
  {
    tag: "PRICE RISES",
    tagColor: "#FFB84D",
    title: "In pounds and pence",
    description:
      "Any scheduled price changes are shown before you agree.",
  },
  {
    tag: "ROAMING",
    tagColor: "#A3237D",
    title: "Using it abroad",
    description: "What it costs to use your phone outside the UK.",
  },
] as const;

function AnatomyCard({ item }: { item: AnatomyCardItem }) {
  return (
    <article className="rounded-[22px] border border-[#E3E8F4] bg-white px-[22px] pt-[24px] pb-[20px] shadow-[0_14px_30px_rgba(10,20,70,0.06)]">
      <p className="flex items-center gap-2">
        <span
          aria-hidden="true"
          className="h-[10px] w-[10px] shrink-0 rounded-[5px]"
          style={{ backgroundColor: item.tagColor }}
        />
        <span
          className="text-[10.5px] font-extrabold tracking-[0.12em] uppercase"
          style={{ color: item.tagColor }}
        >
          {item.tag}
        </span>
      </p>
      <h3
        className="mt-2 text-[17px] leading-[1.3] font-extrabold text-[#0A1446]"
        style={{ fontFamily: "var(--font-poppins), sans-serif" }}
      >
        {item.title}
      </h3>
      <p className="mt-1 text-[13.5px] leading-[1.6] text-[#4A5372]">
        {item.description}
      </p>
    </article>
  );
}

export default function PlanAnatomySection() {
  return (
    <section className="bg-[linear-gradient(180deg,#F5F3FF_0%,#FFFFFF_100%)] px-4 py-14 sm:px-8 lg:px-10 lg:py-[56px]">
      <div className="mx-auto max-w-[1200px]">
        <div className="mx-auto flex max-w-[760px] flex-col items-center text-center">
          <p className="flex items-center justify-center gap-3 uppercase">
            <span
              className="text-[24px] leading-none font-medium italic text-[#E8C9D8] sm:text-[28px]"
              style={{ fontFamily: "var(--font-poppins), sans-serif" }}
            >
              02
            </span>
            <span
              className="text-[12.5px] font-bold tracking-[0.22em] text-[#A3237D]"
              style={{ fontFamily: "var(--font-poppins), sans-serif" }}
            >
              WHAT’S IN A PLAN
            </span>
          </p>
          <h2
            className="mt-2.5 text-[32px] leading-[1.12] font-extrabold tracking-[-0.01em] text-[#0A1446] sm:text-[38px] lg:text-[42px]"
            style={{ fontFamily: "var(--font-poppins), sans-serif" }}
          >
            Anatomy of a{" "}
            <span className="text-[#A3237D]">SIM-only plan</span>
          </h2>
          <p className="mt-2.5 text-[16px] leading-[1.6] text-[#1E1B2E] sm:text-[17px]">
            Six things to check on any plan before you choose.
          </p>
        </div>

        <div className="mt-9 grid grid-cols-1 items-center gap-5 lg:grid-cols-[minmax(0,320px)_minmax(0,520px)_minmax(0,320px)]">
          <div className="flex flex-col gap-[18px]">
            {LEFT_ITEMS.map((item) => (
              <AnatomyCard key={item.tag} item={item} />
            ))}
          </div>

          <div className="mx-auto flex w-full max-w-[440px] items-center justify-center lg:max-w-[520px]">
            <Image
              src="/Images/footer-mobile-mobile-plans/icons/anatomy-sim-card.svg"
              alt="SIM card anatomy diagram showing your plan chip and six check points"
              width={520}
              height={520}
              className="h-auto w-full"
            />
          </div>

          <div className="flex flex-col gap-[18px]">
            {RIGHT_ITEMS.map((item) => (
              <AnatomyCard key={item.tag} item={item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
