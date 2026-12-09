import SectionHead from "./SectionHead";

const METRICS = [
  { tag: "Training", title: "Staff who completed training", note: "Will show the percentage, the group it covers and the period." },
  { tag: "Suppliers", title: "Suppliers assessed for risk", note: "Will show how many, out of how many, and the method." },
  { tag: "Concerns", title: "Concerns raised and resolved", note: "Will be reported in summary only — never individual cases." },
];

export default function ProgressSection() {
  return (
    <section id="progress" aria-labelledby="ms-05">
      <div className="w">
        <SectionHead center n="05" label="Training & progress" id="ms-05" title="Measuring" hl="what we do"
          intro="We only publish a figure with its reporting period and what it’s measured against. Not published doesn’t mean zero." />
        <div className="mt">
          {METRICS.map((m) => (
            <article key={m.tag}>
              <small>{m.tag}</small>
              <h3>{m.title}</h3>
              <p className="np"><i aria-hidden="true" />Not published</p>
              <p className="mut">{m.note}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
