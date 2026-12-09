import Image from "next/image";
import Link from "next/link";
import { Icon } from "./icons";

const IMG = "/Images/legal-esg-policy";
const AREAS = [
  { id: "environment", letter: "E", name: "Environmental", cls: "a-env", img: "area-environmental", alt: "Solar panels under a blue sky", text: "How our operations affect the environment.", points: ["Energy use", "Waste and old equipment", "Carbon accounting"], cta: "Figures & evidence", href: "#figures" },
  { id: "social", letter: "S", name: "Social", cls: "a-soc", img: "area-social", alt: "A team working together at laptops", text: "How we treat people — at work, in our supply chain and as customers.", points: ["Inclusive workplace", "Ethical sourcing", "Accessible services"], cta: "Modern Slavery Policy", href: "/legal-modern-slavery-policy" },
  { id: "governance", letter: "G", name: "Governance", cls: "a-gov", img: "area-governance", alt: "A meeting in an office", text: "How this policy is overseen and how claims are checked.", points: ["Oversight and review", "Who approves what", "Honest, evidenced claims"], cta: "How claims are checked", href: "#oversight" },
];

export default function AreasSection() {
  return (
    <section className="alt" aria-labelledby="esg-03">
      <div className="w">
        <div className="sh c">
          <i className="ey"><em>03</em>Three areas</i>
          <h2 id="esg-03">What each area <span className="hl">covers</span></h2>
        </div>
        <div className="areas">
          {AREAS.map((a) => (
            <article key={a.id} id={a.id} className={a.cls}>
              <div className="pic">
                <Image src={`${IMG}/${a.img}.webp`} alt={a.alt} width={386} height={170} />
                <h3><b aria-hidden="true">{a.letter}</b>{a.name}</h3>
              </div>
              <div className="bd">
                <p>{a.text}</p>
                <ul className="cl">
                  {a.points.map((p) => <li key={p}><Icon name="check" size={14} />{p}</li>)}
                </ul>
                <Link className="al" href={a.href}>{a.cta} →</Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
