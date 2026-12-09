import Image from "next/image";
import Link from "next/link";
import SectionHead from "./SectionHead";

const LINKS = [
  { img: "more-news", alt: "A stack of newspapers", tag: "News & resources", title: "News", text: "Company news, dated and attributed.", cta: "Go to News", href: "/blogs-news" },
  { img: "more-press-releases", alt: "A microphone in front of a blurred audience", tag: "News & resources", title: "Press Releases", text: "Official company statements.", cta: "See press releases", href: "/press-releases" },
  { img: "more-technical-support", alt: "Someone repairing the inside of an electronic device", tag: "Support", title: "Technical Support", text: "Fix problems step by step.", cta: "Get help", href: "/support-technical-support" },
];

export default function MoreSection() {
  return (
    <section id="more" aria-labelledby="nb-06">
      <div className="w">
        <SectionHead n="06" label="More" id="nb-06" title="Keep" hl="reading" />
        <div className="ex">
          {LINKS.map((l) => (
            <Link href={l.href} key={l.title}>
              <Image src={`/Images/news-blogs/${l.img}.webp`} alt={l.alt} width={386} height={190} />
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
