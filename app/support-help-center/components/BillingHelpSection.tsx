import Image from "next/image";
import Link from "next/link";
import { Icon } from "./icons";

const POINTS = [
  { label: "Common bill questions", href: "/support-billing-payments#billing-faqs" },
  { label: "Paying safely — and spotting scams", href: "/support-billing-payments#payment-guidance" },
  { label: "Disputing a charge", href: "/support-billing-payments#dispute-a-charge" },
];

export default function BillingHelpSection() {
  return (
    <section className="alt" id="billing">
      <div className="w">
        <div className="feat">
          <Image
            src="/Images/support-help-centre/billing-help.webp"
            alt="A person checking a printed bill with a calculator"
            width={570}
            height={420}
            sizes="(max-width: 900px) 100vw, 540px"
          />
          <div>
            <span className="pill">Billing</span>
            <h2>Billing &amp; payment help</h2>
            <p>
              Understand your bill, ways to pay and what to do if a charge looks wrong. This page never shows your bills
              or asks for card details.
            </p>
            <ul className="ck">
              {POINTS.map((p) => (
                <li key={p.label}>
                  <Icon name="check" size={14} />
                  <Link href={p.href}>{p.label}</Link>
                </li>
              ))}
            </ul>
            <div className="lks">
              <Link className="lk" href="/support-billing-payments">
                Billing &amp; Payments help <Icon name="chevronRight" size={14} />
              </Link>
              <Link className="lk" href="/support-billing-payments#understand-my-charges">
                Billing words explained <Icon name="chevronRight" size={14} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
