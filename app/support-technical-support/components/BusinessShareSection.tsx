import { Icon, type IconName } from "./icons";

const CARDS: { icon: IconName; color: string; title: string; text: string; points: string[] }[] = [
  {
    icon: "briefcase",
    color: "#7c3aed",
    title: "Business & IoT customers",
    text: "Authorised admins can raise issues for their sites, phone systems and devices.",
    points: [
      "Only people with the right role can act for your organisation",
      "We don’t change phone-system or fleet settings from public pages",
      "Tell us the site or device group — no credentials",
    ],
  },
  {
    icon: "file",
    color: "#3b6bff",
    title: "What we’ll share — and when",
    text: "When online cases are available, you’ll see and approve exactly what’s shared before sending.",
    points: [
      "Review and remove anything before sending",
      "A case reference only once we’ve received it",
      "No sensitive details in emails or links",
    ],
  },
];

export default function BusinessShareSection() {
  return (
    <section id="business">
      <div className="w two">
        {CARDS.map((c) => (
          <article key={c.title}>
            <i className="ic" style={{ background: c.color }}><Icon name={c.icon} size={20} /></i>
            <h2>{c.title}</h2>
            <p>{c.text}</p>
            <ul className="ck">
              {c.points.map((p) => (
                <li key={p}><Icon name="check" size={14} />{p}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
