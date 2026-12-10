import Image from "next/image";
import Link from "next/link";
import { IMG, MORE } from "./network-data";

export default function MoreSection() {
  return (
    <section className="tint" id="more" aria-labelledby="aon-07">
      <div className="w">
        <div className="sh">
          <i className="ey"><em>07</em>More</i>
          <h2 id="aon-07">Related <span className="hl">pages</span></h2>
        </div>
        <ul className="more">
          {MORE.map((m) => (
            <li key={m.title}>
              <Image src={`${IMG}/${m.img}.webp`} alt="" width={386} height={190} sizes="(max-width: 900px) 100vw, 386px" />
              <div>
                <small>{m.kicker}</small>
                <h3>{m.title}</h3>
                <p>{m.body}</p>
                <Link className="lk" href={m.href}>
                  {m.link} →<span className="sr"> — {m.title}</span>
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
