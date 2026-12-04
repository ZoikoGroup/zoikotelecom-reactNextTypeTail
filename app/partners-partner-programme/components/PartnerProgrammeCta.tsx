import Link from "next/link";
import { Icon } from "./icons";

export default function PartnerProgrammeCta() {
  return (
    <footer className="cta">
      <div className="w">
        <div>
          <h2>Find your place <span className="grad">in the programme</span></h2>
          <p>Compare the models, then apply when you’re ready.</p>
        </div>
        <div>
          <Link className="btn pk" href="/become-a-partner">Become a Partner <Icon name="chevronRight" size={16} /></Link>
          <Link className="btn ol" href="/channel-support">Channel Support</Link>
        </div>
      </div>
    </footer>
  );
}
