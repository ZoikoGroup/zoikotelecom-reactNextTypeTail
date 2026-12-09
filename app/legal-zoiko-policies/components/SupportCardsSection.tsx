import Link from "next/link";
import { Icon, type IconName } from "./icons";

const CARDS: { icon: IconName; color: string; title: string; text: string; cta: string; href: string }[] = [
  {
    icon: "heart", color: "#e6177e", title: "Need extra support?",
    text: "If something makes it harder to use our services, we can help. You don’t need to give a diagnosis.",
    cta: "Read the Vulnerability Policy", href: "/legal-vulnerability-policy",
  },
  {
    icon: "headphones", color: "#3b6bff", title: "A question about a policy?",
    text: "We can explain a policy or send it in another format. Please don’t share health or payment details on this page.",
    cta: "Contact Support", href: "/contact",
  },
];

export default function SupportCardsSection() {
  return (
    <section className="tint" id="support">
      <div className="w two">
        {CARDS.map((c) => (
          <article key={c.title}>
            <i className="ic" style={{ background: c.color }}><Icon name={c.icon} size={18} /></i>
            <h2>{c.title}</h2>
            <p>{c.text}</p>
            <Link className="btn pk sm" href={c.href}>{c.cta} <Icon name="chevronRight" size={14} /></Link>
          </article>
        ))}
      </div>
    </section>
  );
}
