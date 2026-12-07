import { Icon } from "./icons";

const STEPS = [
  { color: "#e6177e", title: "Make a formal complaint", text: "Tell us what went wrong and what you’d like us to do." },
  { color: "#7c3aed", title: "Get a reference", text: "We’ll acknowledge it once it’s recorded." },
  { color: "#3b6bff", title: "We look into it", text: "We’ll investigate and keep you updated." },
  {
    color: "#b0188f",
    title: "Independent review",
    text: "For eligible complaints made from 8 April 2026, you can usually go to ADR after six weeks — or sooner if we issue a deadlock letter.",
  },
];

export default function ComplaintsSection() {
  return (
    <section className="cmp" id="complaints">
      <div className="w">
        <div className="sh">
          <i className="ey"><em>05</em>Complaints</i>
          <h2>Not happy? <span>Here’s how to complain</span></h2>
          <p>A clear route, separate from general enquiries.</p>
        </div>
        <ol className="four">
          {STEPS.map((s) => (
            <li key={s.title}>
              <span className="ic" style={{ background: s.color }} aria-hidden="true" />
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
        <p className="note">
          <Icon name="file" size={18} />
          <span>
            Our complaints code and the name of our ADR scheme will be shown here once confirmed. Your eligibility
            depends on your circumstances.
          </span>
        </p>
      </div>
    </section>
  );
}
