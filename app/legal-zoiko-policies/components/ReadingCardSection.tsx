import { Icon, type IconName } from "./icons";
import PolicyCard from "./PolicyCard";
import { POLICIES } from "./policies-data";

const PARTS: { icon: IconName; title: string; text: string }[] = [
  { icon: "tag", title: "Category", text: "Privacy & data, Service & consumer, or Corporate responsibility." },
  { icon: "file", title: "Name", text: "The policy’s exact title, as it appears on its page." },
  { icon: "list", title: "What it covers", text: "A one-line summary. It’s a guide, not the legal text." },
  { icon: "users", title: "Who it’s for", text: "And when it was last reviewed — only shown once confirmed." },
  { icon: "link", title: "The link", text: "Goes straight to the policy. If a page isn’t available, we say so and offer help instead." },
];

const CALLOUTS = ["Category", "Name", "What it covers", "Who it’s for", "Opens the policy"];

export default function ReadingCardSection() {
  return (
    <section className="alt" id="reading-a-card">
      <div className="w">
        <div className="sh l">
          <i className="ey"><em>02</em>Reading a card</i>
          <h2>What each <span className="grad">card tells you</span></h2>
          <p>Short and factual — the full wording is always on the policy’s own page.</p>
        </div>
        <div className="rd">
          <ul className="parts">
            {PARTS.map((p) => (
              <li key={p.title}>
                <i><Icon name={p.icon} size={15} /></i>
                <div><b>{p.title}</b><span>{p.text}</span></div>
              </li>
            ))}
          </ul>
          <figure className="anno" aria-hidden="true">
            <PolicyCard p={POLICIES[0]} preview />
            <ol>
              {CALLOUTS.map((c, i) => <li key={c} className={`c${i + 1}`}><i>{i + 1}</i>{c}</li>)}
            </ol>
          </figure>
        </div>
      </div>
    </section>
  );
}
