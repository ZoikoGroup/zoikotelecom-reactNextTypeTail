import Image from "next/image";
import Link from "next/link";

const IMG = "/Images/support-help-centre";
const CATEGORIES = [
  { img: "category-mobile", tag: "Mobile", title: "Mobile", text: "SIMs, eSIM, calls and data.", href: "/help-center-faqs#esim-mobile", h: 130 },
  { img: "category-broadband", tag: "Broadband", title: "Broadband", text: "Connections, routers and Wi-Fi.", href: "/help-center-faqs#broadband-fibre", h: 130 },
  { img: "category-business", tag: "Business", title: "Business", text: "Help for business customers.", href: "/help-center-faqs#business-solutions", h: 130 },
  { img: "category-billing", tag: "Billing & payments", title: "Billing & payments", text: "Bills, charges and paying safely.", href: "/help-center-faqs#billing-payments", h: 136 },
  { img: "category-account", tag: "Account management", title: "Account management", text: "Signing in and keeping it secure.", href: "/help-center-faqs#account-management", h: 136 },
  { img: "category-general", tag: "General", title: "General", text: "Everything else — and how to reach us.", href: "/help-center-faqs#general-questions", h: 136 },
];

export default function CategoriesSection() {
  return (
    <section className="alt" id="categories">
      <div className="w">
        <div className="sh">
          <i className="ey"><em>01</em>Browse by category</i>
          <h2>Six places <span className="grad">to start</span></h2>
          <p>The same categories as our FAQs.</p>
        </div>
        <div className="cats">
          {CATEGORIES.map((c) => (
            <Link className="cat" href={c.href} key={c.title}>
              <Image src={`${IMG}/${c.img}.webp`} alt="" width={120} height={c.h} />
              <div>
                <span className="tg">{c.tag}</span>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
