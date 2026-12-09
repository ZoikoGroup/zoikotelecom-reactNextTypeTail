import SectionHead from "./SectionHead";

const ITEMS = [
  ["This version", "Shown once confirmed", "With a summary of what changed."],
  ["Next review", "Not yet set", "We’ll show the date once it’s confirmed."],
  ["Earlier versions", "None published", "Listed here if they become available."],
];

export default function UpdatesSection() {
  return (
    <section className="tint" id="updates" aria-labelledby="ac-04">
      <div className="w">
        <SectionHead n="04" label="Changes" id="ac-04" title="Updates" hl="to this page" />
        <div className="up-banner">
          <small>Keeping it current</small>
          <h3>We’ll show what changed, and when</h3>
          <p>No dates until they’re confirmed</p>
        </div>
        <dl className="up">
          {ITEMS.map(([l, t, d]) => (
            <div key={l}>
              <dt>{l}</dt>
              <dd className="t">{t}</dd>
              <dd>{d}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
