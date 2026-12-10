import { Icon } from "./icons";
import { CLAIMS } from "./network-data";

export default function ClaimsSection() {
  return (
    <section aria-labelledby="aon-05">
      <div className="w">
        <div className="sh c">
          <i className="ey"><em>05</em>Plain speaking</i>
          <h2 id="aon-05">Claims we <span className="hl">don’t make</span></h2>
          <p>You won’t see these from us without independent evidence.</p>
        </div>
        <ul className="claims">
          {CLAIMS.map((c) => (
            <li key={c}>
              <i><Icon name="x" size={11} /></i>
              <s>{c}</s>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
