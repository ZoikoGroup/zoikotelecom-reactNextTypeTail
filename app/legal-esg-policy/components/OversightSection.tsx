import { Icon } from "./icons";

/** [role, reviews claims, signs off their area, publishes] */
const ROLES: [string, boolean, boolean, boolean][] = [
  ["ESG reviewer", true, true, false],
  ["Finance reviewer", true, true, false],
  ["Legal reviewer", true, true, false],
  ["Accessibility & privacy", true, true, false],
  ["Publisher", false, false, true],
];

function Cell({ on }: { on: boolean }) {
  return (
    <td>
      {on ? <i className="yes"><Icon name="check" size={12} /><span className="sr">Yes</span></i> : <span className="no">—<span className="sr">No</span></span>}
    </td>
  );
}

export default function OversightSection() {
  return (
    <section className="ovs" id="oversight" aria-labelledby="esg-05">
      <div className="w">
        <div className="sh c">
          <i className="ey"><em>05</em>Governance</i>
          <h2 id="esg-05">Who checks <span>what we say</span></h2>
          <p>The review process we’re putting in place — nobody approves their own claims.</p>
        </div>
        <div className="rt">
          <table>
            <caption className="sr">Review responsibilities by role</caption>
            <thead>
              <tr><th scope="col">Role</th><th scope="col">Reviews claims</th><th scope="col">Signs off their area</th><th scope="col">Publishes</th></tr>
            </thead>
            <tbody>
              {ROLES.map(([r, a, b, c]) => (
                <tr key={r}><th scope="row">{r}</th><Cell on={a} /><Cell on={b} /><Cell on={c} /></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="planned">Planned process — being set up</p>
      </div>
    </section>
  );
}
