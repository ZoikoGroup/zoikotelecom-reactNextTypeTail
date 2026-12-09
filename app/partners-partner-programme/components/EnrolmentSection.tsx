import { Icon, type IconName } from "./icons";

const STAGES: { icon: IconName; color: string; name: string; text: string }[] = [
  { icon: "eye", color: "#e6177e", name: "Interest", text: "Explore models on this page." },
  { icon: "file", color: "#7c3aed", name: "Application", text: "Apply in four short steps." },
  { icon: "search", color: "#3b6bff", name: "Human review", text: "We check your details." },
  { icon: "pen", color: "#c026a3", name: "Agreement", text: "Terms set out and agreed." },
  { icon: "cap", color: "#f59e0b", name: "Onboarding", text: "Training and resources." },
  { icon: "lock", color: "#8b7bd8", name: "Access", text: "Invited to partner sign-in." },
];

export default function EnrolmentSection() {
  return (
    <section className="en">
      <div className="w">
        <div className="sh">
          <i style={{ color: "#ff8ad0" }}><em>04</em>How enrolment works</i>
          <h2>From interest <span className="grad">to onboarding</span></h2>
          <p style={{ color: "#fffb" }}>Every stage is indicative — a person reviews each application and nothing is automatic.</p>
        </div>
        <ol className="fl" style={{ listStyle: "none", padding: 0, margin: 0 }}>
          {STAGES.map((s) => (
            <li key={s.name}><div className="n" style={{ background: s.color, boxShadow: `0 8px 22px ${s.color}66` }}><Icon name={s.icon} size={22} /></div><b>{s.name}</b><span>{s.text}</span></li>
          ))}
        </ol>
      </div>
    </section>
  );
}
