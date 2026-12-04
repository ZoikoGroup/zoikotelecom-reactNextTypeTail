import { Icon, type IconName } from "./icons";

const AUDIENCE = ["Registered businesses and sole traders", "A named person authorised to apply", "A clear idea of the services you’d offer"];
const DUTIES = ["Treat customers fairly and sell honestly", "Protect customer data and privacy", "Follow anti-bribery and ethical practices"];

function Card({ icon, color, title, text, items }: { icon: IconName; color: string; title: string; text: string; items: string[] }) {
  return (
    <div className="box">
      <div className="ic" style={{ background: color }}><Icon name={icon} size={22} /></div>
      <h3>{title}</h3>
      <p>{text}</p>
      <ul className="ck">{items.map((i) => (<li key={i}><Icon name="check" size={16} />{i}</li>))}</ul>
    </div>
  );
}

export default function AudienceResponsibilitiesSection() {
  return (
    <section className="alt" style={{ padding: "56px 0" }}>
      <div className="w two">
        <Card icon="flag" color="#3b6bff" title="Who the programme is for"
          text="Businesses that want to introduce, sell or build on Zoiko services. Accepted business types, sizes and countries are confirmed during review — we don’t publish thresholds we can’t stand behind."
          items={AUDIENCE} />
        <Card icon="shield" color="var(--pink)" title="Your responsibilities"
          text="Partners represent Zoiko to customers, so some duties come with it. These are previews — your agreement sets the detail."
          items={DUTIES} />
      </div>
    </section>
  );
}
