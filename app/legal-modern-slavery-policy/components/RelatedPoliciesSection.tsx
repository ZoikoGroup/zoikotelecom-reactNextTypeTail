import Image from "next/image";
import Link from "next/link";
import SectionHead from "./SectionHead";

const IMG = "/Images/legal-modern-slavery-policy";
const LINKS = [
  { img: "more-esg", alt: "Wind turbines at sunset", title: "ESG Policy", text: "Our environmental, social and governance commitments.", cta: "Read the policy", href: "/legal-esg-policy" },
  { img: "more-vulnerability", alt: "Friends talking around a laptop", title: "Vulnerability Policy", text: "Extra support for customers.", cta: "Read the policy", href: "/legal-vulnerability-policy" },
  { img: "more-policies", alt: "Shelves of books in a library", title: "Zoiko Policies", text: "All our public policies.", cta: "Browse policies", href: "/legal-zoiko-policies" },
];

export default function RelatedPoliciesSection() {
  return (
    <section className="tint" id="related" aria-labelledby="ms-10">
      <div className="w">
        <SectionHead n="10" label="Related" id="ms-10" title="Other" hl="policies" />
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
