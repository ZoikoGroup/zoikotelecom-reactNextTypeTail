import SectionHead from "./SectionHead";
import { Icon, type IconName } from "./icons";

const PARTS: { icon: IconName; color: string; title: string; text: string; tag: string }[] = [
  { icon: "file", color: "#0a1446", title: "Headline & summary", text: "A factual headline and a short, non-promotional summary.", tag: "Fact-checked" },
  { icon: "calendar", color: "#3d7bff", title: "Date & issuer", text: "When it was published, and who issued it.", tag: "Recorded" },
  { icon: "quote", color: "#7b3fe4", title: "Approved quotes", text: "Quotes only from named, approved spokespeople.", tag: "Approved" },
  { icon: "link", color: "#a3237d", title: "Evidence", text: "Sources for any facts or figures.", tag: "Linked" },
  { icon: "briefcase", color: "#e0127c", title: "About Zoiko Telecom", text: "A verified description of the company.", tag: "Verified" },
  { icon: "pencil", color: "#1b2a6b", title: "Corrections", text: "Any changes noted, with dates.", tag: "Kept on record" },
];

export default function IncludesSection() {
  return (
    <section className="grad" id="includes" aria-labelledby="pr-02">
      <div className="w">
        <SectionHead center n="02" label="What’s in a release" id="pr-02" title="Every release" hl="will include"
          intro="Each part is checked before it’s published." />
        <ol className="inc">
          {PARTS.map((p, i) => (
            <li key={p.title}>
              <i style={{ background: p.color }}><Icon name={p.icon} size={20} /></i>
              <span className="n" aria-hidden="true">0{i + 1}</span>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
              <span className="tag"><Icon name="check" size={11} />{p.tag}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
