import type { ReactNode } from "react";

type SectionHeadingProps = {
  number: string;
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  tone?: "light" | "dark";
};

/** Numbered eyebrow + heading used by every section on this page. */
export default function SectionHeading({
  number,
  eyebrow,
  title,
  description,
  align = "left",
  tone = "light",
}: SectionHeadingProps) {
  const centered = align === "center";
  const dark = tone === "dark";
  return (
    <div className={centered ? "mx-auto max-w-2xl text-center" : "max-w-3xl"}>
      <p
        className={`flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#C0168C] ${
          centered ? "justify-center" : ""
        }`}
      >
        <span className="font-medium italic tracking-normal text-[#F2A7D2]">
          {number}
        </span>
        {eyebrow}
      </p>
      <h2
        className={`mt-3 text-[30px] font-extrabold leading-[1.15] tracking-[-0.02em] sm:text-[38px] ${
          dark ? "text-white" : "text-[#141B5C]"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-3 text-[14.5px] leading-[1.6] ${
            dark ? "text-white/75" : "text-[#4A5568]"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}

/** Magenta accent for the second half of a heading. */
export function Accent({ children }: { children: ReactNode }) {
  return <span className="text-[#C0168C]">{children}</span>;
}
