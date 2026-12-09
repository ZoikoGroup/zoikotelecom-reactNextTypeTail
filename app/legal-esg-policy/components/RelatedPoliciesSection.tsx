import Image from "next/image";
import Link from "next/link";

const IMG = "/Images/legal-esg-policy";
const LINKS = [
  { img: "more-modern-slavery", alt: "Workers in a warehouse", title: "Modern Slavery Policy", text: "Preventing exploitation in our supply chains.", cta: "Read the policy", href: "/legal-modern-slavery-policy" },
  { img: "more-vulnerability", alt: "Two people looking at a laptop together", title: "Vulnerability Policy", text: "Extra support for customers.", cta: "Read the policy", href: "/legal-vulnerability-policy" },
  { img: "more-policies", alt: "Shelves of books in a library", title: "Zoiko Policies", text: "All our public policies.", cta: "Browse policies", href: "/legal-zoiko-policies" },
];

export default function RelatedPoliciesSection() {
  return (
    <section id="related" aria-labelledby="esg-08">
      <div className="w">
        <div className="sh l">
          <i className="ey"><em>08</em>Related</i>
          <h2 id="esg-08">Other <span className="grad">policies</span></h2>
        </div>
        <div className="ex">
          {LINKS.map((l) => (
            <Link href={l.href} key={l.title}>
              <Image src={`${IMG}/${l.img}.webp`} alt={l.alt} width={386} height={190} />
              <div>
                <span className="tg">Legal</span>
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
