import Image from "next/image";
import Link from "next/link";

const explanations = [
  {
    title: "Full fibre",
    description: "Fibre-optic cable runs all the way to your home.",
    bg: "#E9FBF5",
    borderColor: "#1FB58F",
  },
  {
    title: "Part fibre",
    description:
      "Fibre runs to a street cabinet, then copper wire carries the last part to your home.",
    bg: "#FFF8EB",
    borderColor: "#B07A00",
  },
  {
    title: "Wi-Fi",
    description:
      "The wireless connection from your router to devices inside your home.",
    bg: "#FCE7F1",
    borderColor: "#E0127C",
  },
] as const;

export default function InsightPreviewSection() {
  return (
    <section
      className="w-full px-6 py-[50px] sm:px-10 lg:px-[120px]"
      style={{
        background: "linear-gradient(180deg, #F2F6FF 0%, #FFFFFF 100%)",
      }}
    >
      <div className="mx-auto flex max-w-[1200px] flex-col items-center gap-[34px]">
        {/* Header */}
        <div className="flex max-w-[760px] flex-col items-center gap-[9px] text-center">
          <p className="flex items-center justify-center gap-3">
            <span
              className="text-[28px] font-medium italic uppercase leading-none text-[#E8C9D8]"
              style={{ fontFamily: "var(--font-poppins), sans-serif" }}
            >
              06
            </span>
            <span
              className="text-[12.5px] font-bold uppercase tracking-[0.22em] text-[#A3237D]"
              style={{ fontFamily: "var(--font-poppins), sans-serif" }}
            >
              Insight preview
            </span>
          </p>

          <h2
            className="pt-[3px] text-[32px] font-extrabold leading-[1.12] tracking-[-0.01em] text-[#0A1446] sm:text-[42px] sm:leading-[47px]"
            style={{ fontFamily: "var(--font-poppins), sans-serif" }}
          >
            Full fibre, part fibre{" "}
            <span className="text-[#A3237D]">and Wi-Fi</span>
          </h2>

          <p className="text-[17px] leading-[27.2px] text-[#1E1B2E]">
            Three things people often mix up.
          </p>
        </div>

        {/* Preview Card */}
        <div className="flex w-full flex-col gap-6 rounded-[32px] border border-[#E3E8F4] bg-white p-6 shadow-[0_26px_50px_rgba(10,20,70,0.06)] sm:p-[33px]">
          <div className="grid grid-cols-1 items-center gap-7 lg:grid-cols-[519px_1fr]">
            {/* Left 3 Callout Boxes */}
            <div className="flex flex-col gap-[14px]">
              {explanations.map((item) => (
                <div
                  key={item.title}
                  className="rounded-[20px] border-l-[5px] p-[18px]"
                  style={{
                    backgroundColor: item.bg,
                    borderLeftColor: item.borderColor,
                  }}
                >
                  <h3
                    className="text-[16px] font-extrabold leading-[1.3] text-[#0A1446]"
                    style={{ fontFamily: "var(--font-poppins), sans-serif" }}
                  >
                    {item.title}
                  </h3>
                  <p className="mt-1 text-[13.5px] leading-[21.6px] text-[#1E1B2E]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Right Isometric Diagram */}
            <div className="overflow-hidden rounded-[20px]">
              <Image
                src="/Images/footer-news-insights-guides/preview-fibre-wifi-diagram.webp"
                alt="Isometric network diagram showing exchange, street cabinet, fibre to cabinet, full fibre to home, copper to home, and Wi-Fi inside the home"
                width={618}
                height={358}
                className="h-auto w-full object-contain"
              />
            </div>
          </div>

          {/* Bottom Note + Link */}
          <p className="flex flex-wrap items-center gap-1 text-[13px] leading-[20.8px] text-[#5A6283]">
            <span>
              General information only. What’s available at your address is
              confirmed when you check —
            </span>
            <Link
              href="/footer-broadband-full-fibre"
              className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#E0127C] transition hover:opacity-80"
              style={{ fontFamily: "var(--font-poppins), sans-serif" }}
            >
              <span>Read about Full Fibre</span>
              <Image
                src="/Images/footer-news-insights-guides/icons/link-arrow-pink.svg"
                alt=""
                width={16}
                height={16}
                className="h-4 w-4 shrink-0"
              />
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
