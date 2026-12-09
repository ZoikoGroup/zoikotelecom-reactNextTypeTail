import { Icon, type IconName } from "./icons";

const REASONS: { icon: IconName; color: string; title: string; text: string }[] = [
  { icon: "heart", color: "#e6177e", title: "Someone relies on it", text: "Telecare, alarms or emergency calls depend on the service." },
  { icon: "lock", color: "#7c3aed", title: "You’re asked for codes", text: "Anyone asks for your SIM PIN, PUK, eSIM QR code or passwords." },
  { icon: "alert", color: "#3b6bff", title: "Damage or danger", text: "You see damaged cables, sockets or equipment." },
  { icon: "phone", color: "#b0188f", title: "Emergency calls fail", text: "Your line can’t make emergency calls — use another phone for 999." },
  { icon: "userX", color: "#f59e0b", title: "Possible takeover", text: "Your number may have been moved, or your account accessed." },
  { icon: "building", color: "#38bdf8", title: "Business-wide changes", text: "A fix needs system or fleet-wide changes." },
];

export default function WhenToStopSection() {
  return (
    <section className="stop" id="when-to-stop">
      <div className="w">
        <div className="sh">
          <i className="ey"><em>03</em>When to stop</i>
          <h2>Stop and <span>contact us</span> if…</h2>
          <p>Some problems need a person — don’t keep trying on your own.</p>
        </div>
        <ul className="six">
          {REASONS.map((r) => (
            <li key={r.title}>
              <h3>
                <i style={{ background: r.color }}><Icon name={r.icon} size={14} /></i>
                {r.title}
              </h3>
              <p>{r.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
