import "../../components/desk.css";

export const metadata = { title: "Site map" };

export default function SiteMap() {
  return (
    <main className="room">
      <section className="mon map-panel">
        <div className="screen">
          <h1><span className="sub">SITEMAP.TXT</span></h1>
          <p className="why">Choose where to go:</p>
          <nav className="map-links" aria-label="Site navigation">
            <a href="/about">ABOUT THIS MACHINE</a>
            <a href="/">HOME</a>
          </nav>
        </div>
      </section>
    </main>
  );
}
