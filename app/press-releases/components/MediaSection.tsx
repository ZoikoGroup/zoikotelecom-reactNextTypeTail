import Image from "next/image";
import Link from "next/link";
import { Icon } from "./icons";

const TELL = ["Tell us your name and organisation", "What your enquiry is about", "Any deadline you’re working to"];

export default function MediaSection() {
  return (
    <section className="tint" id="media" aria-labelledby="pr-media">
      <div className="w">
        <div className="md">
          <Image src="/Images/press-releases/media-journalist.webp" alt="A journalist holding a newspaper and a coffee" width={564} height={461} />
          <div>
            <small>Media enquiries</small>
            <h2 id="pr-media">Are you a journalist?</h2>
            <p>A dedicated media contact isn’t published yet. For now, use Contact Support and say your enquiry is from the media.</p>
            <ul className="cl">
              {TELL.map((t) => <li key={t}><Icon name="check" size={15} />{t}</li>)}
            </ul>
            <Link className="btn pk glow" href="/contact">Contact Support <Icon name="chevronRight" size={16} /></Link>
          </div>
        </div>
      </div>
    </section>
  );
}
