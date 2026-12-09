import SectionHead from "./SectionHead";
import { Icon, type IconName } from "./icons";

const STEPS: { icon: IconName; color: string; title: string; text: string }[] = [
  { icon: "pencil", color: "#3d7bff", title: "Draft", text: "Comms prepares the release." },
  { icon: "search", color: "#7b3fe4", title: "Claims check", text: "Every fact verified." },
  { icon: "shield", color: "#a3237d", title: "Legal review", text: "Checked where needed." },
  { icon: "users", color: "#e0127c", title: "Sign-off", text: "Approved by an authorised person." },
  { icon: "arrowUp", color: "#1b2a6b", title: "Publish", text: "Dated, with the issuer named." },
];

export default function ApprovalSection() {
  return (
    <section id="approval" aria-labelledby="pr-05">
      <div className="w">
        <SectionHead center n="05" label="Behind every release" id="pr-05" title="How a release" hl="is approved"
          intro="The process we’re putting in place." />
        <ol className="ap">
          {STEPS.map((s) => (
            <li key={s.title} style={{ ["--c" as string]: s.color }}>
              <i><Icon name={s.icon} size={22} /></i>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
