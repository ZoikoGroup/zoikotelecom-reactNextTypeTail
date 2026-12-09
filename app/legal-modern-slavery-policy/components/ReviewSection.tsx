import SectionHead from "./SectionHead";

const POINTS = [
  { label: "4 May 2024", title: "Approved by management", text: "As stated on the current policy.", done: true },
  { label: "Next review", title: "Not yet confirmed", text: "We’ll show the date once it’s set." },
  { label: "Earlier versions", title: "None published", text: "Listed here if they become available." },
];

export default function ReviewSection() {
  return (
    <section className="tint" id="review" aria-labelledby="ms-08">
      <div className="w">
        <SectionHead n="08" label="Review & versions" id="ms-08" title="Keeping this policy" hl="up to date" />
        <ol className="tl">
          {POINTS.map((p) => (
            <li key={p.label} className={p.done ? "done" : undefined}>
              <i aria-hidden="true" />
              <small>{p.label}</small>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
