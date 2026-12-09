import { Icon } from "./icons";

const SCOPES = [
  ["Scope 1", "Direct, from our own activities"],
  ["Scope 2", "From energy we buy"],
  ["Scope 3", "Across our value chain"],
];
const POINTS = ["Scope 1, 2 and 3 shown separately", "The reporting period for each figure", "The method used and any assurance", "Blank means not published — never zero"];

export default function EmissionsSection() {
  return (
    <section className="tint" id="figures" aria-labelledby="esg-04">
      <div className="w">
        <div className="em">
          <div>
            <span className="np">Not published yet</span>
            <div className="sh l">
              <i className="ey"><em>04</em>Figures</i>
              <h2 id="esg-04">Carbon emissions</h2>
              <p>When we publish figures, each will show its period, method and any independent assurance.</p>
            </div>
            <ul className="cl">
              {POINTS.map((p) => <li key={p}><Icon name="check" size={14} />{p}</li>)}
            </ul>
          </div>
          <div className="tbl">
            <table>
              <caption className="sr">Carbon emissions by scope</caption>
              <thead>
                <tr><th scope="col">Emissions</th><th scope="col">Period</th><th scope="col">Figure</th><th scope="col">Assurance</th></tr>
              </thead>
              <tbody>
                {SCOPES.map(([s, d]) => (
                  <tr key={s}>
                    <th scope="row"><b>{s}</b><small>{d}</small></th>
                    <td><span className="na">Not published</span></td>
                    <td><span className="na">Not published</span></td>
                    <td><span className="na">Not published</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p>No emissions figures are published yet.</p>
          </div>
        </div>
        <p className="note"><Icon name="layers" size={16} />No ESG reports or evidence documents are published yet. When they are, each will show who it covers, the period, the method and its assurance level.</p>
      </div>
    </section>
  );
}
