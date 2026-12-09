import Image from "next/image";
import { IMG, LABEL_TEXT, REASONS } from "./why-zoiko-data";

export default function ReasonsSection() {
  return (
    <section className="tint" id="reasons" aria-labelledby="awz-02">
      <div className="w">
        <div className="sh c">
          <i className="ey"><em>02</em>Reasons to choose us</i>
          <h2 id="awz-02">Four reasons — <span className="hl">with their proof</span></h2>
          <p>Each reason is labelled: a commitment, conditional on the product, or still being verified.</p>
        </div>
        <ul className="reasons">
          {REASONS.map((r) => (
            <li key={r.title}>
              <Image src={`${IMG}/${r.img}.webp`} alt="" width={286} height={150} sizes="(max-width: 640px) 100vw, 286px" />
              <div>
                <h3>{r.title}</h3>
                <p>{r.body}</p>
                <span className={`lb dot t-${r.tone}`}>{LABEL_TEXT[r.label]}</span>
                <small>{r.note}</small>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
