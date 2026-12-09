import Image from "next/image";
import Link from "next/link";
import { Icon, type IconName } from "./icons";

const CARDS: { img: string; alt: string; icon: IconName; color: string; title: string; text: string; cta: string; href: string }[] = [
  { img: "complaint", alt: "A support adviser at a desk, listening", icon: "flag", color: "#e0127c", title: "Making a complaint", text: "If you’re unhappy with how we’ve handled an accessibility problem, you can complain. We’ll make the complaints process accessible to you.", cta: "How to complain", href: "/support-help-center#complaints" },
  { img: "your-information", alt: "Two people talking over a tablet", icon: "lock", color: "#3d7bff", title: "Your information", text: "We only ask for what we need to help. You never have to share medical details.", cta: "Privacy Policy", href: "/privacy-policy" },
];

export default function ComplaintsInfoSection() {
  return (
    <section className="ci" aria-label="Complaints and your information">
      <div className="w">
        {CARDS.map((c) => (
          <article key={c.title}>
            <Image src={`/Images/legal-accessibility/${c.img}.webp`} alt={c.alt} width={527} height={237} />
            <i style={{ background: c.color }}><Icon name={c.icon} size={20} /></i>
            <h2>{c.title}</h2>
            <p>{c.text}</p>
            <Link className="lk" href={c.href}>{c.cta} <Icon name="chevronRight" size={14} /></Link>
          </article>
        ))}
      </div>
    </section>
  );
}
