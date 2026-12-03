import Image from "next/image";

const checklistCards = [
  {
    title: "What we’ll ask for",
    subtitle: "Just enough to understand fit.",
    iconBg: "#3D7BFF",
    headerIcon:
      "/Images/partners-technology-partners/icons/checklist-ask-header.svg",
    bulletIcon: "/Images/partners-technology-partners/icons/checklist-check.svg",
    items: [
      "Your company’s legal name, website and country",
      "A named contact",
      "A short collaboration brief — what and why",
      "Your approach to security and compliance, in outline",
    ],
  },
  {
    title: "What never to send",
    subtitle: "Keep the first conversation high-level.",
    iconBg: "#E0127C",
    headerIcon:
      "/Images/partners-technology-partners/icons/checklist-never-header.svg",
    bulletIcon: "/Images/partners-technology-partners/icons/checklist-cross.svg",
    items: [
      "Passwords, keys or credentials",
      "Customer records or personal data",
      "Network diagrams or production details",
      "Confidential files — we’ll ask if needed, securely",
    ],
  },
] as const;

export default function EnquiryChecklistSection() {
  return (
    <section
      className="w-full px-6 py-[50px] sm:px-10 lg:px-[120px]"
      style={{
        background: "linear-gradient(180deg, #F6F4FF 0%, #FFFFFF 100%)",
      }}
    >
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-[22px] md:grid-cols-2">
        {checklistCards.map((card) => (
          <article
            key={card.title}
            className="flex flex-col rounded-[30px] border border-[#E3E6F2] bg-white p-[30px]"
          >
            <div
              className="flex h-14 w-14 items-center justify-center rounded-[18px]"
              style={{ backgroundColor: card.iconBg }}
            >
              <Image
                src={card.headerIcon}
                alt=""
                width={26}
                height={26}
                className="h-[26px] w-[26px]"
              />
            </div>

            <h3
              className="mt-3 text-[22px] font-extrabold leading-[1.25] tracking-[-0.01em] text-[#0A1446]"
              style={{ fontFamily: "var(--font-poppins), sans-serif" }}
            >
              {card.title}
            </h3>

            <p className="mt-2 text-[15px] leading-[24px] text-[#1E1B2E]">
              {card.subtitle}
            </p>

            <ul className="mt-4 flex flex-col gap-[10px]">
              {card.items.map((item) => (
                <li key={item} className="flex items-start gap-[10px]">
                  <span className="mt-[2px] flex h-[21px] w-5 shrink-0 items-center justify-center">
                    <Image
                      src={card.bulletIcon}
                      alt=""
                      width={20}
                      height={20}
                      className="h-5 w-5"
                    />
                  </span>
                  <span className="text-[15px] leading-[24px] text-[#3A4268]">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
