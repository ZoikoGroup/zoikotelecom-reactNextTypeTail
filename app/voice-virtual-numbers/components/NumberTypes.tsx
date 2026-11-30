import { Fragment } from "react";

const cards = [
  {
    code: "01/02",
    title: "Geographic numbers",
    desc: "Linked to an area code, so callers see a local number.",
    gradient: "from-[#3B6FE0] to-[#1B1F5E]",
  },
  {
    code: "03",
    title: "Non-geographic 03",
    desc: "Not tied to a place. Calls are charged like calls to 01 and 02 numbers.",
    gradient: "from-[#7B3FE4] to-[#1E1B5E]",
  },
  {
    code: "080",
    title: "Freephone",
    desc: "Free to call for consumer callers.",
    gradient: "from-[#C8106B] to-[#3B0D3A]",
  },
] as const;

export default function NumberTypes() {
  return (
    <section
      className="relative w-full overflow-hidden bg-white"
      style={{ fontFamily: "Poppins, ui-sans-serif, system-ui, sans-serif" }}
    >
      <div className="mx-auto max-w-[1200px] px-6 py-10 sm:px-10 lg:px-[50px] lg:py-[14px]">
        {/* Heading */}
        <div className="flex flex-col items-center text-center">
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-light italic text-[#E8A8C8]">
              01
            </span>
            <span className="text-[7px] font-semibold uppercase tracking-[0.18em] text-[#B0206E]">
              Number Types
            </span>
          </div>

          <h2 className="mt-3 text-[26px] font-semibold leading-tight tracking-tight text-[#14143A] sm:text-[30px]">
            UK number types, <span className="text-[#B0206E]">explained</span>
          </h2>

          <p className="mt-3 max-w-[560px] text-[10px] leading-[1.5] text-[#3F3F4E]">
            Educational examples only — the ranges available to you are checked
            for eligibility.
          </p>
        </div>

        {/* Cards */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-7 lg:grid-cols-3 lg:gap-[14px] lg:px-0">
          {cards.map((card) => (
            <Fragment key={card.code}>
              <a
                href="#"
                className="flex min-h-[118px] flex-col rounded-[20px] border border-[#EFEFF4] bg-white px-[14px] pb-[14px] pt-[10px] shadow-[0_8px_24px_rgba(20,20,58,0.08)] transition hover:shadow-[0_12px_30px_rgba(20,20,58,0.12)] lg:min-h-[118px]"
              >
                <span
                  className={`bg-gradient-to-r ${card.gradient} bg-clip-text text-[40px] font-extrabold leading-none tracking-tight text-transparent`}
                >
                  {card.code}
                </span>

                <h3 className="mt-3 text-[10px] font-semibold leading-tight text-[#14143A]">
                  {card.title}
                </h3>

                <p className="mt-2 max-w-[165px] text-[8px] leading-[1.5] text-[#3F3F4E]">
                  {card.desc}
                </p>
              </a>
            </Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}
