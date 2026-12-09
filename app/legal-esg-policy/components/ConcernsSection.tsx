import Link from "next/link";
import { Icon, type IconName } from "./icons";

const ROUTES: { icon: IconName; cls: string; title: string; text: string; cta: string; href: string }[] = [
  { icon: "flag", cls: "bl", title: "Something looks inaccurate", text: "Tell us if a claim on this page seems wrong or unclear.", cta: "Contact Support", href: "/contact" },
  { icon: "file", cls: "vi", title: "Ask for information", text: "Questions about this policy, or a copy in another format.", cta: "Contact Support", href: "/contact" },
  { icon: "alert", cls: "pi", title: "A concern about exploitation", text: "Our Modern Slavery Policy explains how to raise it safely.", cta: "Raise a concern", href: "/legal-modern-slavery-policy" },
];

export default function ConcernsSection() {
  return (
    <section aria-labelledby="esg-06">
      <div className="w">
        <div className="sh c">
          <i className="ey"><em>06</em>Get in touch</i>
          <h2 id="esg-06">Questions <span className="hl">or concerns</span></h2>
          <p>Choose the route that fits.</p>
        </div>
        <div className="routes">
          {ROUTES.map((r) => (
            <article key={r.title} className={r.cls}>
              <i><Icon name={r.icon} size={18} /></i>
              <h3>{r.title}</h3>
              <p>{r.text}</p>
              <Link className="al" href={r.href}>{r.cta} →</Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
