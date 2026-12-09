import Image from "next/image";
import SectionHead from "./SectionHead";
import { Icon, type IconName } from "./icons";

const PRINCIPLES: { name: string; img: string; alt: string; icon: IconName; color: string; text: string; points: string[] }[] = [
  { name: "Perceivable", img: "principle-perceivable", alt: "Friends looking at a laptop together", icon: "eye", color: "#e0127c", text: "You can see or hear the content.", points: ["Text alternatives for images", "Good colour contrast", "Works at 400% zoom"] },
  { name: "Operable", img: "principle-operable", alt: "Two people working at a laptop", icon: "wrench", color: "#7b3fe4", text: "You can use it with what works for you.", points: ["Full keyboard access", "Visible focus", "Big enough targets"] },
  { name: "Understandable", img: "principle-understandable", alt: "A presenter speaking to a group in an office", icon: "message", color: "#3d7bff", text: "It’s clear and predictable.", points: ["Plain language", "Clear form labels and errors", "Consistent navigation"] },
  { name: "Robust", img: "principle-robust", alt: "A person using a laptop at a desk", icon: "cog", color: "#a3237d", text: "It works with assistive technology.", points: ["Proper headings and landmarks", "Screen reader friendly", "Valid, standard code"] },
];

export default function PrinciplesSection() {
  return (
    <section className="tint" id="principles" aria-labelledby="ac-01">
      <div className="w">
        <SectionHead center n="01" label="What we design for" id="ac-01" title="Four" hl="principles"
          intro="The building blocks of WCAG. These are our goals — not a claim that every page already meets them." />
        <ol className="pr">
          {PRINCIPLES.map((p, i) => (
            <li key={p.name} style={{ ["--c" as string]: p.color }}>
              <div className="pic">
                <Image src={`/Images/legal-accessibility/${p.img}.webp`} alt={p.alt} width={288} height={140} />
                <i><Icon name={p.icon} size={22} /></i>
              </div>
              <div className="bd">
                <small>0{i + 1}</small>
                <h3>{p.name}</h3>
                <p>{p.text}</p>
                <ul className="cl">
                  {p.points.map((t) => <li key={t}><Icon name="check" size={15} />{t}</li>)}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
