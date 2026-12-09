import SectionHead from "./SectionHead";
import { Icon } from "./icons";

const STATUSES = [
  { title: "Not yet confirmed", text: "We’re confirming whether a statement is required.", current: true },
  { title: "Not required", text: "We’d explain why, if that’s the outcome." },
  { title: "Required", text: "We’d prepare one for each financial year." },
  { title: "Published", text: "Signed statements listed here by year." },
];

export default function StatementsSection() {
  return (
    <section id="statements" aria-labelledby="ms-07">
      <div className="w">
        <SectionHead n="07" label="Annual statements" id="ms-07" title="Annual" hl="statements"
          intro="Whether we need to publish one depends on legal criteria we’re still confirming." />
        <ol className="st">
          {STATUSES.map((s, i) => (
            <li key={s.title} className={s.current ? "cur" : undefined} aria-current={s.current ? "step" : undefined}>
              <small>Status {i + 1}</small>
              {s.current && <span className="now">Current status</span>}
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
        <p className="note dash"><Icon name="file" size={18} />No annual statements are published on this page.</p>
      </div>
    </section>
  );
}
