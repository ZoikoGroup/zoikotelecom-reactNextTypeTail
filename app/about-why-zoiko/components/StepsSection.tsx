import Link from "next/link";
import { Icon } from "./icons";
import { IMG, STEPS } from "./why-zoiko-data";

export default function StepsSection() {
  return (
    <section id="next-steps" aria-labelledby="awz-05">
      <div className="w">
        <div className="sh c">
          <i className="ey"><em>05</em>Next steps</i>
          <h2 id="awz-05">Ready to <span className="hl">take a look?</span></h2>
        </div>
        <ol className="steps">
          {STEPS.map((s, i) => (
            <li key={s.title}>
              <Link href={s.href} className={`t-${s.tone}`} style={{ backgroundImage: `url('${IMG}/${s.img}.webp')` }}>
                <small>Step {i + 1}</small>
                <b>{s.title}</b>
                <span>{s.link} <Icon name="arrowRight" size={14} /></span>
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
