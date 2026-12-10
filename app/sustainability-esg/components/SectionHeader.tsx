import type { ReactNode } from "react";

interface SectionHeaderProps {
  number: string;
  eyebrow: string;
  title: ReactNode;
  subtitle?: ReactNode;
  align?: "center" | "left";
  dark?: boolean;
  headingId?: string;
}

/** Shared section heading block used across the numbered ESG sections. */
export default function SectionHeader({
  number,
  eyebrow,
  title,
  subtitle,
  align = "center",
  dark = false,
  headingId,
}: SectionHeaderProps) {
  const isCentered = align === "center";

  return (
    <div
      className={`flex flex-col gap-[9px] ${
        isCentered
          ? "w-full max-w-[760px] items-center text-center"
          : "w-full items-start text-left"
      }`}
    >
      <div
        className={`flex items-center gap-[12px] ${
          isCentered ? "justify-center" : "justify-start"
        }`}
      >
        <span
          className="pt-[1px] pb-[2px] text-[28px] font-medium italic uppercase leading-none text-[#E8C9D8]"
          style={{ fontFamily: "var(--font-poppins), sans-serif" }}
        >
          {number}
        </span>
        <span
          className={`text-[12.5px] font-bold uppercase tracking-[0.22em] ${
            dark ? "text-white/82" : "text-[#A3237D]"
          }`}
          style={{ fontFamily: "var(--font-poppins), sans-serif" }}
        >
          {eyebrow}
        </span>
      </div>

      <h2
        id={headingId}
        className={`pt-[3px] text-[32px] font-extrabold leading-[1.12] tracking-[-0.01em] sm:text-[42px] sm:leading-[47px] ${
          dark ? "text-white" : "text-[#0A1446]"
        }`}
        style={{ fontFamily: "var(--font-poppins), sans-serif" }}
      >
        {title}
      </h2>

      {subtitle && (
        <p
          className={`text-[17px] font-normal leading-[27.2px] ${
            dark ? "text-white/82" : "text-[#1E1B2E]"
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
