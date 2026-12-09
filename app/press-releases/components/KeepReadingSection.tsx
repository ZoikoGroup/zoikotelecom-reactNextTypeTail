import Image from "next/image";
import Link from "next/link";
import SectionHead from "./SectionHead";

const LINKS = [
  { img: "more-news", alt: "A stack of newspapers", tag: "News & resources", title: "News", text: "Company news, dated and attributed.", cta: "Go to News", href: "/blogs-news" },
  { img: "more-blogs", alt: "A notepad and coffee on a wooden desk", tag: "News & resources", title: "Blogs", text: "Guides and commentary.", cta: "Read blogs", href: "/blogs-news" },
  { img: "more-contact", alt: "Support advisers wearing headsets", tag: "Support", title: "Contact Support", text: "Media and general enquiries.", cta: "Contact us", href: "/contact" },
];

export default function KeepReadingSection() {
  return (
    <section className="tint" id="more" aria-labelledby="pr-07">
      <div className="w">
        <SectionHead n="07" label="More" id="pr-07" title="Keep" hl="reading" />
        <div className="ex">
          {LINKS.map((l) => (
            <Link href={l.href} key={l.title}>
              <Image src={`/Images/press-releases/${l.img}.webp`} alt={l.alt} width={386} height={190} />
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
