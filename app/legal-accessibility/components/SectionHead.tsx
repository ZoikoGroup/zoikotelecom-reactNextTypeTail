import type { ReactNode } from "react";

/** Eyebrow number + label, two-tone heading and optional intro line. */
export default function SectionHead({ n, label, id, title, hl, intro, center }: {
  n: string; label: string; id: string; title: ReactNode; hl: ReactNode; intro?: ReactNode; center?: boolean;
}) {
  return (
    <div className={`sh${center ? " c" : ""}`}>
      <i className="ey"><em>{n}</em>{label}</i>
      <h2 id={id}>{title} <span className="hl">{hl}</span></h2>
      {intro && <p>{intro}</p>}
    </div>
  );
}
