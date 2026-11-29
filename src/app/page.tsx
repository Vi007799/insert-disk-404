import "../components/desk.css";

export default function Home() {
  return (
    <main className="room">
      <section className="mon" style={{ margin: "48px auto" }}>
        <div className="screen">
          <h1><span>C:\FAMILY</span></h1>
          <p className="why">Everything is fine here. The machine is running and this folder works.</p>
          <p className="why">Missing pages end up in the next room. <a href="/ghost">Visit one</a>.</p>
        </div>
      </section>
    </main>
  );
}
