import Link from "next/link";
import { Icon } from "./icons";

const SERVICES = ["Mobile", "Broadband", "Landline & voice", "Business services"];
const POINTS = [
  "“No information” never means “all working”",
  "Updates show the time and the area affected",
  "Until then, report a fault through Contact Support",
];

export default function ServiceStatusSection() {
  return (
    <section className="alt" id="service-status">
      <div className="w st">
        <div>
          <span className="soon">Coming soon</span>
          <div className="sh l">
            <i className="ey"><em>04</em>Service status</i>
            <h2>Is there a <span className="grad">known problem?</span></h2>
          </div>
          <p className="lead">
            We’ll only show service status from a real, monitored source — with the time it was last updated.
          </p>
          <ul className="ck">
            {POINTS.map((p) => (
              <li key={p}><Icon name="check" size={14} /> {p}</li>
            ))}
          </ul>
          <Link className="lk" href="/report-a-problem">
            Report a fault <Icon name="chevronRight" size={14} />
          </Link>
        </div>

        <div className="stc">
          <header>
            <h3>Service status</h3>
            <span className="soon">Not live yet</span>
          </header>
          <table>
            <caption className="sr-only">Service status placeholder — no live data yet</caption>
            <tbody>
              {SERVICES.map((s) => (
                <tr key={s}>
                  <th scope="row">{s}</th>
                  <td><i aria-hidden="true" /><span className="nd">No data</span></td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="upd">Last updated: —</p>
        </div>
      </div>
    </section>
  );
}
