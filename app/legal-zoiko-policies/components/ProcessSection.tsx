import { Icon, type IconName } from "./icons";

const STEPS: { icon: IconName; color: string; title: string; text: string }[] = [
  { icon: "pen", color: "#e6177e", title: "Draft", text: "A change is drafted — nothing goes public." },
  { icon: "users", color: "#7c3aed", title: "Owner review", text: "The policy owner checks it." },
  { icon: "shield", color: "#3b6bff", title: "Legal & privacy", text: "Specialists approve — no self-approval." },
  { icon: "check", color: "#b0188f", title: "Checks", text: "Links, accessibility and dates tested." },
  { icon: "arrowUp", color: "#1c2a6b", title: "Publish", text: "All references update together." },
  { icon: "layers", color: "#3b6bff", title: "Record", text: "Changes kept on file with who and when." },
];

export default function ProcessSection() {
  return (
    <section className="proc" id="keeping-current">
      <div className="w">
        <div className="sh">
          <i className="ey"><em>04</em>Keeping policies current</i>
          <h2>How a policy <span>gets updated</span></h2>
          <p>The process we’re putting in place so every policy has an owner, an approval and a record.</p>
        </div>
        <ol className="flow">
          {STEPS.map((s) => (
            <li key={s.title}>
              <i style={{ background: s.color }}><Icon name={s.icon} size={16} /></i>
              <b>{s.title}</b>
              <span>{s.text}</span>
            </li>
          ))}
        </ol>
        <p className="ctr"><span className="badge">Planned process — being set up</span></p>
      </div>
    </section>
  );
}
