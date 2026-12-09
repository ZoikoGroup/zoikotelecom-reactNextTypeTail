import Image from "next/image";
import Link from "next/link";
import SectionHead from "./SectionHead";

const LINKS = [
  { img: "more-vulnerability", alt: "Friends talking around a laptop", tag: "Legal", title: "Vulnerability Policy", text: "Extra support if you need it.", cta: "Read the policy", href: "/legal-vulnerability-policy" },
  { img: "more-contact", alt: "Two people working at laptops", tag: "Support", title: "Contact Support", text: "Report a barrier or ask for a format.", cta: "Contact us", href: "/contact" },
  { img: "more-policies", alt: "Shelves of books in a library", tag: "Legal", title: "Zoiko Policies", text: "All our public policies.", cta: "Browse policies", href: "/legal-zoiko-policies" },
];

export default function MoreHelpSection() {
  return (
    <section className="tint" id="more-help" aria-labelledby="ac-06">
      <div className="w">
        <SectionHead n="06" label="Related" id="ac-06" title="More" hl="help" />
        <div className="ex">
          {LINKS.map((l) => (
            <Link href={l.href} key={l.title}>
              <Image src={`/Images/legal-accessibility/${l.img}.webp`} alt={l.alt} width={386} height={190} />
              <div>
                <span className="tg">{l.tag}</span>
                <h3>{l.title}</h3>
                <p>{l.text}</p>
                <span className="lk">{l.cta} →</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
