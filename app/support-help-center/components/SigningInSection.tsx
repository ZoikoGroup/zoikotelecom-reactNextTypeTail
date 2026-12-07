import Link from "next/link";
import { Icon, type IconName } from "./icons";

const CARDS: { icon: IconName; title: string; text: string; color: string; bg: string }[] = [
  {
    icon: "users",
    title: "Signing in",
    text: "Use the official MyZoiko sign-in page — never a link from a message.",
    color: "#3b6bff",
    bg: "#3b6bff1a",
  },
  {
    icon: "lock",
    title: "Recovering access",
    text: "Use the official recovery steps. We’ll never ask for your password, codes or recovery codes.",
    color: "#7c3aed",
    bg: "#7c3aed1a",
  },
  {
    icon: "alert",
    title: "Fraud or takeover",
    text: "Think someone’s accessed your account or moved your number? Contact us straight away.",
    color: "#e6177e",
    bg: "#e6177e1a",
  },
];

export default function SigningInSection() {
  return (
    <section id="signing-in">
      <div className="w">
        <div className="sh">
          <i className="ey"><em>03</em>Account access &amp; security</i>
          <h2>Signing in, <span className="grad">safely</span></h2>
        </div>
        <div className="three">
          {CARDS.map((c) => (
            <article className="si" key={c.title}>
              <span className="ic" style={{ color: c.color, background: c.bg }}>
                <Icon name={c.icon} size={20} />
              </span>
              <h3>{c.title}</h3>
              <p>{c.text}</p>
            </article>
          ))}
        </div>
        <div className="ctr">
          <Link className="lk" href="/login">
            Go to MyZoiko sign-in <Icon name="chevronRight" size={14} />
          </Link>
        </div>
      </div>
    </section>
  );
}
