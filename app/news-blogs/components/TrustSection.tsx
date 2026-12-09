import Image from "next/image";
import SectionHead from "./SectionHead";
import { Icon, type IconName } from "./icons";

const ITEMS: { icon: IconName; color: string; title: string; text: string }[] = [
  { icon: "file", color: "#b07a00", title: "A quick summary", text: "Written from the article itself — never a generic teaser." },
  { icon: "link", color: "#3d7bff", title: "Sources you can check", text: "Linked and dated, especially for prices and regulations." },
  { icon: "flag", color: "#e0127c", title: "Offers clearly marked", text: "Promotions sit in a labelled box, apart from the advice." },
  { icon: "layers", color: "#7b3fe4", title: "Jump to sections", text: "Longer guides get an “On this page” list." },
];

export default function TrustSection() {
  return (
    <section id="reading" aria-labelledby="nb-02">
      <div className="w tr">
        <Image src="/Images/news-blogs/reading-illustration.webp" alt="" aria-hidden="true" width={656} height={596} />
        <div>
          <SectionHead n="02" label="Reading experience" id="nb-02" title="Articles that are" hl="easy to trust"
            intro="What every post will include." />
          <ul className="tr-list">
            {ITEMS.map((t) => (
              <li key={t.title}>
                <i style={{ background: t.color }}><Icon name={t.icon} size={20} /></i>
                <div><h3>{t.title}</h3><p>{t.text}</p></div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
