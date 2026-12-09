"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import SectionHead from "./SectionHead";
import { Icon, type IconName } from "./icons";

const TOPICS: { id: string; name: string; icon: IconName; color: string; img: string; alt: string; text: string }[] = [
  { id: "broadband", name: "Broadband & Wi-Fi", icon: "wifi", color: "#3d7bff", img: "topic-broadband", alt: "Network cables in a patch panel", text: "Speeds, set-up and getting a better signal at home." },
  { id: "mobile", name: "Mobile & eSIM", icon: "phone", color: "#e0127c", img: "topic-mobile", alt: "A smartphone resting on a laptop", text: "Plans, eSIM and making the most of your phone." },
  { id: "switching", name: "Switching provider", icon: "compass", color: "#7b3fe4", img: "topic-switching", alt: "A laptop on a desk by a bright window", text: "What to know before you switch." },
  { id: "business", name: "Business connectivity", icon: "briefcase", color: "#1b2a6b", img: "topic-business", alt: "A team meeting in front of a sticky-note wall", text: "Connectivity for small businesses and teams." },
  { id: "safety", name: "Staying safe online", icon: "shield", color: "#a3237d", img: "topic-safety", alt: "Someone holding a bank card at a laptop", text: "Spotting scams and protecting your accounts." },
  { id: "home", name: "Home tech", icon: "home", color: "#b07a00", img: "topic-home-tech", alt: "A smart lock controlled from a phone", text: "Smart devices and getting connected at home." },
];

export default function TopicsSection() {
  const [active, setActive] = useState("all");
  const shown = active === "all" ? TOPICS : TOPICS.filter((t) => t.id === active);

  return (
    <section id="topics" aria-labelledby="nb-01">
      <div className="w">
        <SectionHead n="01" label="Topics" id="nb-01" title="What we" hl="write about"
          intro="Choose a topic. Topic pages will open once articles have been reviewed and tagged." />
        <div className="flt" role="group" aria-label="Filter topics">
          {[{ id: "all", name: "All" }, ...TOPICS].map((t) => (
            <button key={t.id} type="button" aria-pressed={active === t.id} onClick={() => setActive(t.id)}>{t.name}</button>
          ))}
        </div>
        <p className="count" role="status">{shown.length} {shown.length === 1 ? "topic" : "topics"} shown</p>
        <ul className="tp">
          {shown.map((t) => (
            <li key={t.id} style={{ ["--c" as string]: t.color }}>
              <div className="pic">
                <Image src={`/Images/news-blogs/${t.img}.webp`} alt={t.alt} width={386} height={180} />
                <i><Icon name={t.icon} size={20} /></i>
              </div>
              <div className="bd">
                <h3>{t.name}</h3>
                <p>{t.text}</p>
                <Link href="/blogs-news">Read on Blogs &amp; News →</Link>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
