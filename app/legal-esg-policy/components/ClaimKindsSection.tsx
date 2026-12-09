import { KINDS, countKind } from "./claims-data";

export default function ClaimKindsSection() {
  return (
    <section aria-labelledby="esg-01">
      <div className="w">
        <div className="sh c">
          <i className="ey"><em>01</em>How to read our claims</i>
          <h2 id="esg-01">Six kinds <span className="hl">of claim</span></h2>
          <p>Every statement on this page carries one of these labels — so a promise is never mistaken for a result.</p>
        </div>
        <ul className="kinds">
          {KINDS.map((k) => (
            <li key={k.kind} className={k.cls}>
              <b><i />{k.kind}</b>
              <p>{k.text}</p>
              <small>{countKind(k.kind)} on this page</small>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
