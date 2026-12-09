import Image from "next/image";
import Link from "next/link";
import SectionHead from "./SectionHead";
import { Icon } from "./icons";

const FIELDS = ["Affected task", "Who it affects", "Way round it", "Fix status", "Last checked"];

export default function KnownIssuesSection() {
  return (
    <section id="known-issues" aria-labelledby="ac-02">
      <div className="w">
        <SectionHead n="02" label="Known issues" id="ac-02" title="Problems" hl="we know about"
          intro="When we find a barrier, we’ll list it here with a way round it." />
        <div className="ki">
          <article className="empty">
            <Image src="/Images/legal-accessibility/issues-device.webp" alt="Someone repairing the inside of an electronic device" width={565} height={170} />
            <div>
              <Icon name="search" size={34} className="ei" />
              <h3>No issues published yet</h3>
              <p>Testing isn’t complete, so this list is empty — that doesn’t mean there are no problems. If you find one, please tell us.</p>
              <Link className="btn pk glow" href="#help">Report a barrier</Link>
            </div>
          </article>
          <article className="preview" aria-label="How each issue will be listed">
            <div className="pv-hd">
              <small>Layout preview</small>
              <span><Icon name="clock" size={13} />Status shown in words</span>
            </div>
            <dl>
              {FIELDS.map((f) => (
                <div key={f}><dt>{f}</dt><dd><span className="sr">Not yet published</span></dd></div>
              ))}
            </dl>
          </article>
        </div>
      </div>
    </section>
  );
}
