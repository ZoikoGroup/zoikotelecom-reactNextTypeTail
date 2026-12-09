import Image from "next/image";
import SectionHead from "./SectionHead";

const RULES = [
  { img: "rule-embargoes", alt: "A coffee cup beside a wall calendar", tag: "Embargoes", color: "#b9ceff", title: "Nothing early", text: "Embargoed releases never appear here before their release time." },
  { img: "rule-corrections", alt: "A notepad and coffee on a wooden desk", tag: "Corrections", color: "#f7b9d9", title: "Fixed in the open", text: "Corrections are dated and kept with the release." },
  { img: "rule-withdrawals", alt: "Someone signing a document", tag: "Withdrawals", color: "#ffd58a", title: "Never silently removed", text: "If a release is withdrawn, we’ll show a notice where we can." },
];

export default function RulesSection() {
  return (
    <section className="rules" id="rules" aria-labelledby="pr-04">
      <div className="w">
        <SectionHead center n="04" label="Our rules" id="pr-04" title="Embargoes, corrections" hl="& withdrawals" />
        <div className="ru">
          {RULES.map((r) => (
            <article key={r.tag}>
              <Image src={`/Images/press-releases/${r.img}.webp`} alt={r.alt} width={388} height={150} />
              <div>
                <small style={{ color: r.color }}>{r.tag}</small>
                <h3>{r.title}</h3>
                <p>{r.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
