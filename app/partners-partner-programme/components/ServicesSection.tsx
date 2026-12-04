import { Icon, type IconName } from "./icons";

const SERVICES: { icon: IconName; name: string; sub: string; color: string }[] = [
  { icon: "smartphone", color: "#e6177e", name: "Mobile", sub: "SIM plans" },
  { icon: "wifi", color: "#7c3aed", name: "Broadband", sub: "Home & business" },
  { icon: "phone", color: "#3b6bff", name: "Voice", sub: "Lines & VoIP" },
  { icon: "cpu", color: "#c026a3", name: "IoT", sub: "Connected devices" },
  { icon: "briefcase", color: "#64608a", name: "Business", sub: "Solutions" },
  { icon: "server", color: "#e6177e", name: "Cloud", sub: "Hosting & tools" },
];

export default function ServicesSection() {
  return (
    <section>
      <div className="w">
        <div className="sh">
          <i><em>02</em>Services</i>
          <h2>What partners <span className="grad">may offer</span></h2>
          <p>Which services you can offer depends on your model, territory and agreement.</p>
        </div>
        <div className="svc box" style={{ padding: 12 }}>
          {SERVICES.map((s) => (
            <div key={s.name}><div className="ic" style={{ color: s.color, background: `${s.color}22` }}><Icon name={s.icon} size={20} /></div><b>{s.name}</b>{s.sub}</div>
          ))}
        </div>
        <div className="info"><Icon name="info" size={14} /> Showing interest in a service doesn’t give you the right to sell it — that comes only with an agreement.</div>
      </div>
    </section>
  );
}
