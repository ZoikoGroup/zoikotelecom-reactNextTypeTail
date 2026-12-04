import Image from "next/image";
import Link from "next/link";
import { Icon } from "./icons";

const IMG = "/images/partners-partner-programme";
const PAGES = [
  { img: "card-apply", alt: "Two people shaking hands", tag: "Apply", title: "Become a Partner", text: "Apply in four short steps.", cta: "Apply", href: "/become-a-partner" },
  { img: "card-resources", alt: "Library shelves of books", tag: "Resources", title: "Partner Resources", text: "Guides and materials for partners.", cta: "Browse", href: "/partner-resources" },
  { img: "card-technology", alt: "A circuit board close-up", tag: "Technology", title: "Technology Partners", text: "Build or integrate with Zoiko.", cta: "Explore", href: "/technology-partners" },
];

export default function ExploreProgrammeSection() {
  return (
    <section>
      <div className="w">
        <div className="sh l">
          <i><em>07</em>Partner pages</i>
          <h2>Explore the <span className="grad">programme</span></h2>
        </div>
        <div className="ex">
          {PAGES.map((p) => (
            <Link key={p.title} href={p.href}>
              <Image src={`${IMG}/${p.img}.webp`} alt={p.alt} width={772} height={380} />
              <div><small>{p.tag}</small><h3>{p.title}</h3><p>{p.text}</p><span className="lk">{p.cta} <Icon name="arrowRight" size={14} /></span></div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
