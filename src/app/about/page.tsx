import "../../components/desk.css";

export const metadata = { title: "About this machine" };

export default function About() {
  return (
    <main className="room">
      <section className="mon" style={{ margin: "48px auto" }}>
        <div className="screen">
          <h1><span className="sub">ABOUT THIS MACHINE</span></h1>
          <p className="why">This is the last desktop computer in the world still running: a 1997 family PC on one window of sunlight. Every missing page on this site ends up in its room.</p>
          <p className="why">Every unknown address returns a real HTTP 404 status. Check it with: curl.exe -I https://insert-disk-404-chi.vercel.app/ghost</p>
          <p className="why">Built with Next.js and React. All art is original pixel art drawn in code. Fonts are your system monospace. No trackers and no external requests. Guestbook notes stay on your own device.</p>
          {/* Add every AI tool your team used before submitting. */}
          <p className="why">AI disclosure: - Claude (Anthropic): idea development, code writing, modification, UI creation (using my idea) and setup guidance.
            - ChatGpt: For final modifications.</p>
          <p className="why">Source: <a href="https://github.com/Vi007799/insert-disk-404">github.com/Vi007799/insert-disk-404</a></p>
          <p className="why"><a href="/">Home</a> &nbsp; <a href="/map">Site map</a></p>
        </div>
      </section>
    </main>
  );
}
