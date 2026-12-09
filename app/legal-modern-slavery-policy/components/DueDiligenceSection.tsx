import SectionHead from "./SectionHead";

const STEPS = [
  { title: "Assess risk", text: "Understand where in our business and supply chains risk is higher.", color: "#7b3fe4" },
  { title: "Prevent", text: "Set expectations in contracts and supplier onboarding.", color: "#e0127c" },
  { title: "Monitor", text: "Keep checking — not a one-off exercise.", color: "#3d7bff" },
  { title: "Put things right", text: "Act on concerns, with the wellbeing of affected people first.", color: "#a3237d" },
];

/** SVG pie wedge from angle a0 to a1 (degrees, 0 = 12 o'clock, clockwise). */
function wedge(a0: number, a1: number, r = 100) {
  const pt = (a: number) => {
    const rad = ((a - 90) * Math.PI) / 180;
    return `${(r + r * Math.cos(rad)).toFixed(2)} ${(r + r * Math.sin(rad)).toFixed(2)}`;
  };
  return `M${r} ${r} L${pt(a0)} A${r} ${r} 0 0 1 ${pt(a1)} Z`;
}

/** Label positions (% of the wheel) for each quarter: TR, BR, BL, TL. */
const LABELS = [
  { x: 76, y: 24 },
  { x: 76, y: 76 },
  { x: 24, y: 76 },
  { x: 24, y: 24 },
];

function Cycle() {
  return (
    <div className="cycle" aria-hidden="true">
      <svg viewBox="0 0 200 200">
        {STEPS.map((s, i) => (
          <path key={s.title} d={wedge(i * 90 + 2, i * 90 + 90)} fill={s.color} stroke="#fff" strokeWidth="2.5" />
        ))}
      </svg>
      {STEPS.map((s, i) => (
        <b key={s.title} style={{ left: `${LABELS[i].x}%`, top: `${LABELS[i].y}%` }}>{s.title}</b>
      ))}
      <div className="hub"><b>Due diligence</b><small>A continuing cycle</small></div>
    </div>
  );
}

export default function DueDiligenceSection() {
  return (
    <section className="alt" id="due-diligence" aria-labelledby="ms-04">
      <div className="w dd">
        <Cycle />
        <div>
          <SectionHead n="04" label="Due diligence" id="ms-04" title="How we look for" hl="and act on risk"
            intro="The method, scope and dates will be published once verified." />
          <ol className="dd-steps">
            {STEPS.map((s) => (
              <li key={s.title} style={{ ["--c" as string]: s.color }}>
                <i aria-hidden="true" />
                <div><h3>{s.title}</h3><p>{s.text}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
