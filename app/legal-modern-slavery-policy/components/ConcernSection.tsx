import Link from "next/link";
import SectionHead from "./SectionHead";
import { Icon, type IconName } from "./icons";

const ROUTES: { icon: IconName; color: string; title: string; text: string; cta?: string; href?: string }[] = [
  { icon: "headphones", color: "#7b3fe4", title: "Tell us about a concern", text: "A dedicated confidential reporting route isn’t live yet. For now, contact us and say it’s a modern slavery concern.", cta: "Contact Support", href: "/contact" },
  { icon: "lock", color: "#3d7bff", title: "Only share what’s needed", text: "Don’t include more personal details than necessary — about you or anyone else." },
  { icon: "flag", color: "#e0127c", title: "Something wrong with this policy?", text: "Tell us if anything on this page is inaccurate or unclear.", cta: "Let us know", href: "/contact" },
];

export default function ConcernSection() {
  return (
    <section className="cn" id="concern" aria-labelledby="ms-06">
      <div className="w">
        <SectionHead center n="06" label="Raise a concern" id="ms-06" title="Speak up" hl="safely"
          intro="If you think someone is being exploited, here’s what to do." />
        <div className="cn-grid">
          <article className="safe">
            <small>Safety first</small>
            <h3>In immediate danger? Call 999.</h3>
            <p>If someone is at risk right now, contact the emergency services first. Independent organisations such as the Modern Slavery &amp; Exploitation Helpline can also give advice.</p>
          </article>
          <div className="cn-list">
            {ROUTES.map((r) => (
              <article key={r.title}>
                <i style={{ background: r.color }}><Icon name={r.icon} size={18} /></i>
                <div>
                  <h3>{r.title}</h3>
                  <p>{r.text}</p>
                  {r.cta && r.href && <Link href={r.href}>{r.cta} →</Link>}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
