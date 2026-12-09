import { Icon, type IconName } from "./icons";

const ITEMS: { label: string; value: string; note: string; icon: IconName; cls: string }[] = [
  { label: "Approved", value: "4 May 2024, by management", note: "As stated on the current policy", icon: "calendar", cls: "" },
  { label: "Latest review", value: "Not yet confirmed", note: "We’ll show the date once it’s set", icon: "clock", cls: "am" },
  { label: "Policy owner", value: "Shown once confirmed", note: "Named owners review this policy", icon: "users", cls: "bl" },
];

export default function StatusStrip() {
  return (
    <div className="strip">
      <dl className="w">
        {ITEMS.map((i) => (
          <div key={i.label}>
            <i className={i.cls}><Icon name={i.icon} size={16} /></i>
            <span>
              <dt>{i.label}</dt>
              <dd>{i.value}</dd>
              <dd className="mut">{i.note}</dd>
            </span>
          </div>
        ))}
      </dl>
    </div>
  );
}
