import Image from "next/image";
import SectionHead from "./SectionHead";
import { Icon } from "./icons";

const ASSETS = [
  { img: "asset-photography", alt: "Camera lenses on a dark surface", title: "Photography", text: "Approved images with credits and captions." },
  { img: "asset-logos", alt: "A bright office with a laptop and plant", title: "Logos", text: "With usage guidelines." },
  { img: "asset-release-files", alt: "Someone signing a document", title: "Release files", text: "Accessible web version first; PDF optional." },
  { img: "asset-company-facts", alt: "An empty open-plan office", title: "Company facts", text: "Verified facts about Zoiko Telecom." },
];

export default function AssetsSection() {
  return (
    <section id="assets" aria-labelledby="pr-03">
      <div className="w">
        <SectionHead n="03" label="Press assets" id="pr-03" title="Images, logos" hl="& files"
          intro="Only files we have the rights to share — available once approved." />
        <ul className="as">
          {ASSETS.map((a) => (
            <li key={a.title}>
              <div className="pic">
                <Image src={`/Images/press-releases/${a.img}.webp`} alt={a.alt} width={286} height={150} />
                <i><Icon name="lock" size={18} /></i>
              </div>
              <div className="bd">
                <h3>{a.title}</h3>
                <p>{a.text}</p>
                <span className="na">Not available yet</span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
