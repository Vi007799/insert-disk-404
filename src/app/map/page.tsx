import "../../components/desk.css";
import { ROUTES } from "../../lib/routes";

export const metadata = { title: "Site map" };

export default function SiteMap() {
  return (
    <main className="room">
      <section className="mon" style={{ margin: "48px auto" }}>
        <div className="screen">
          <h1><span className="sub">SITEMAP.TXT</span></h1>
          <p className="why">Every real page on this site:</p>
          <ul className="jump">
            {ROUTES.map((r) => (
              <li key={r.p}><a href={r.p}>{r.n}</a><small>{r.d}</small></li>
            ))}
          </ul>
          <p className="why">Anything else is a missing page. <a href="/ghost">Visit one</a>.</p>
        </div>
      </section>
    </main>
  );
}
