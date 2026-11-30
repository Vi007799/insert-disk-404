"use client";
import { useEffect, useRef, useState } from "react";
import "./desk.css";

type Id = "calendar" | "mug" | "floppy" | "keyboard" | "plant";
type Clue = { name: string; frag: string; clue: string; hint: string };

const CLUES: Record<Id, Clue> = {
  calendar: { name: "calendar", frag: "WE LEFT",
    clue: `EVERY DAY IS CROSSED OUT BUT ONE, CIRCLED IN RED. BESIDE IT: “WE LEFT”.`,
    hint: "LOOK AT THE DAY THAT WAS NEVER CROSSED OUT." },
  mug: { name: "mug", frag: "THE LIGHT",
    clue: `THE COFFEE IS 29 YEARS OLD AND STILL WARM. I DON’T KNOW WHY. THE STICKY NOTE SAYS “THE LIGHT”.`,
    hint: "TRY THE THING THAT IS STILL WARM." },
  floppy: { name: "floppy disk", frag: "ON FOR",
    clue: `DISK 404, LABELLED IN CRAYON: “ON FOR”.`,
    hint: "SOMEONE LABELLED A DISK IN CRAYON." },
  keyboard: { name: "keyboard", frag: "WHOEVER",
    clue: `ONE KEY IS WORN SMOOTH. UNDER IT, A FOLDED NOTE: “WHOEVER”.`,
    hint: "ONE KEY WAS PRESSED MORE THAN THE REST." },
  plant: { name: "plant", frag: "COMES NEXT",
    clue: `A SPROUT IN A YOGHURT CUP. A TINY FLAG IN THE SOIL: “COMES NEXT”.`,
    hint: "THE ONLY OTHER LIVING THING IN THE ROOM." },
};
const ORDER: Id[] = ["calendar", "mug", "floppy", "keyboard", "plant"];

type Lang = "en" | "hi" | "hing";
type GuestNote = { name: string; message: string; createdAt: string };
const T = {
  en: { hint: "Hint", reset: "Reset", back: "Back", bar: "Home", name: "English" },
  hi: { hint: "संकेत", reset: "रीसेट", back: "पीछे", bar: "होम", name: "हिन्दी" },
  hing: { hint: "Hint", reset: "Reset", back: "Back", bar: "Home", name: "Hinglish" },
};
const px = { viewBox: "", "aria-hidden": true, shapeRendering: "crispEdges" } as const;

const Mug = () => (
  <svg {...px} viewBox="0 0 16 16">
    <rect x="3" y="6" width="8" height="8" fill="#d9d2b8" /><rect x="3" y="6" width="8" height="2" fill="#5a3b22" />
    <rect x="3" y="13" width="8" height="1" fill="#a79e82" /><rect x="11" y="8" width="3" height="1" fill="#d9d2b8" />
    <rect x="13" y="8" width="1" height="4" fill="#d9d2b8" /><rect x="11" y="11" width="3" height="1" fill="#d9d2b8" />
    <g className="steam" fill="#ffcf7b"><rect x="5" y="2" width="1" height="2" /><rect x="7" y="1" width="1" height="3" /><rect x="9" y="2" width="1" height="2" /></g>
  </svg>
);
const Floppy = () => (
  <svg {...px} viewBox="0 0 16 16">
    <rect x="1" y="1" width="14" height="14" fill="#3a4a5c" /><rect x="4" y="1" width="8" height="5" fill="#c9c9c9" />
    <rect x="9" y="2" width="2" height="3" fill="#3a4a5c" /><rect x="3" y="8" width="10" height="7" fill="#f3ecd0" />
    <text x="8" y="13.6" fontSize="4.4" textAnchor="middle" fill="#b3202a" fontFamily="monospace">404</text>
  </svg>
);
const Keyboard = () => (
  <svg {...px} viewBox="0 0 40 12">
    <rect width="40" height="12" fill="#cfc6a8" /><rect y="10" width="40" height="2" fill="#a79e82" />
    {[0, 1].map((r) => [0, 1, 2, 3, 4, 5, 6, 7, 8].map((c) => (r === 1 && c === 8 ? null :
      <rect key={`${r}${c}`} x={2 + c * 4} y={2 + r * 3} width="3" height="2" fill="#e9e2c8" />)))}
    <rect x="34" y="5" width="4" height="2" fill="#ffcf7b" /><rect x="8" y="8" width="20" height="1" fill="#e9e2c8" />
  </svg>
);
const Calendar = () => (
  <svg {...px} viewBox="0 0 16 18">
    <rect x="1" y="1" width="14" height="16" fill="#f3ecd0" /><rect x="1" y="1" width="14" height="4" fill="#b3202a" />
    {[0, 1, 2].map((r) => [0, 1, 2, 3].map((c) => (
      <rect key={`${r}${c}`} x={3 + c * 3} y={7 + r * 4} width="2" height="2" fill={r === 2 && c === 2 ? "#b3202a" : "#8a826c"} />)))}
  </svg>
);
const Tower = () => (
  <svg {...px} aria-hidden="true" viewBox="0 0 14 22">
    <rect x="1" y="1" width="12" height="20" fill="#cfc6a8" /><rect x="1" y="19" width="12" height="2" fill="#a79e82" />
    <rect x="3" y="4" width="8" height="1" fill="#3a3a32" /><rect x="3" y="7" width="8" height="2" fill="#bdb494" />
    <rect className="led" x="10" y="12" width="2" height="1" fill="#9dff7a" />
    <rect x="3" y="15" width="8" height="1" fill="#a79e82" /><rect x="3" y="17" width="8" height="1" fill="#a79e82" />
  </svg>
);
const Plant = ({ n }: { n: number }) => (
  <svg {...px} viewBox="0 0 16 16">
    {n === 0 && <rect x="7" y="9" width="2" height="2" fill="#4f9a3c" />}
    {n >= 1 && <g fill="#4f9a3c"><rect x="7" y={n >= 3 ? 5 : n === 2 ? 6 : 8} width="2" height={n >= 3 ? 6 : n === 2 ? 5 : 3} /><rect x="5" y="9" width="2" height="1" /><rect x="9" y="8" width="2" height="1" /></g>}
    {n >= 2 && <g fill="#4f9a3c"><rect x="4" y="7" width="3" height="1" /><rect x="9" y="6" width="3" height="1" /></g>}
    {n >= 3 && <g fill="#ffcf7b"><rect x="7" y="2" width="2" height="2" fill="#fff3c4" /><rect x="6" y="2" width="1" height="2" /><rect x="9" y="2" width="1" height="2" /><rect x="7" y="1" width="2" height="1" /><rect x="7" y="4" width="2" height="1" /></g>}
    <rect x="3" y="11" width="10" height="1" fill="#4a3626" /><rect x="4" y="12" width="8" height="4" fill="#e8e4d2" /><rect x="4" y="14" width="8" height="1" fill="#b3202a" />
  </svg>
);

export default function Desk() {
  const [found, setFound] = useState<Partial<Record<Id, boolean>>>({});
  const [line, setLine] = useState("I THINK SOMEONE FORGOT TO TURN ME OFF.");
  const [fileOpened, setFileOpened] = useState(false);
  const [off, setOff] = useState(false);
  const [lang, setLang] = useState<Lang>("en");
  const [snd, setSnd] = useState(false);
  const [guestbookOpen, setGuestbookOpen] = useState(false);
  const [guestName, setGuestName] = useState("");
  const [guestMessage, setGuestMessage] = useState("");
  const [guestNotes, setGuestNotes] = useState<GuestNote[]>([]);
  const sndOn = useRef(false);
  const ac = useRef<AudioContext | null>(null);
  const L = T[lang];
  const lc = lang === "hi" ? "hi" : "en";
  const eyes = useRef<HTMLButtonElement>(null);
  const reduce = useRef(false);

  const count = ORDER.filter((i) => found[i]).length;
  const done = count === 5;

  useEffect(() => {
    try { setGuestNotes(JSON.parse(localStorage.getItem("insert-disk-404-guestbook") || "[]")); } catch {}
    reduce.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let v = 1;
    try { v = Number(localStorage.getItem("d404v") || 0) + 1; localStorage.setItem("d404v", String(v)); } catch {}
    if (v === 2) setLine("YOU CAME BACK. I KEPT YOUR PLACE.");
    else if (v > 2) setLine("HELLO AGAIN. THE PLANT MISSED YOU.");
  }, []);

  useEffect(() => {
    document.title = done ? "Humanity found (1)" : "Humanity Not Found";
  }, [done]);
  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if (/INPUT|TEXTAREA/.test((e.target as HTMLElement).tagName) || e.ctrlKey || e.metaKey || e.altKey) return;
      const k = e.key.toLowerCase();
      if (k.startsWith("arrow")) {
        const els = Array.from(document.querySelectorAll<HTMLElement>(".obj"));
        const at = els.indexOf(document.activeElement as HTMLElement);
        if (at < 0) return;
        e.preventDefault();
        els[(at + (k === "arrowright" || k === "arrowdown" ? 1 : -1) + els.length) % els.length].focus();
      } else if (k === "h") window.location.assign("/");
      else if (k === "b") window.history.length > 1 ? window.history.back() : window.location.assign("/");
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, []);

  const look = (x: number, y: number) => {
    eyes.current?.style.setProperty("--ex", x + "px");
    eyes.current?.style.setProperty("--ey", y + "px");
  };
  const onMove = (e: React.PointerEvent) => {
    if (reduce.current || !eyes.current) return;
    const r = eyes.current.getBoundingClientRect();
    const c = (v: number) => Math.max(-3, Math.min(3, Math.round(v / 90)));
    look(c(e.clientX - (r.left + r.width / 2)), c(e.clientY - (r.top + r.height / 2)));
  };
  const open = (id: Id) => {
    if (found[id]) {
      setLine("FRAGMENT ALREADY RECOVERED. FIND THE NEXT ONE.");
      return;
    }
    const expected = ORDER[count];
    if (id !== expected) {
      setLine("WRONG CLUE! READ CLUE.");
      beep(180, 0.16, 0, "sawtooth");
      return;
    }
    const nextCount = count + 1;
    setFound((f) => ({ ...f, [id]: true }));
    setLine(CLUES[id].clue);
    if (nextCount === 5) [523, 659, 784, 1047].forEach((f, i) => beep(f, 0.18, i * 0.13));
    else { beep(660, 0.08); beep(880, 0.1, 0.09); }
  };
  const giveHint = () => {
    const n = ORDER.find((i) => !found[i]);
    if (!n) return setLine("NOTHING LEFT TO FIND. EXCEPT THE WAY HOME.");
    setLine(CLUES[n].hint); beep(300, 0.1);
  };
  const reset = () => { setFound({}); setFileOpened(false); setLine("I THINK SOMEONE FORGOT TO TURN ME OFF."); };
  const addGuestNote = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const message = guestMessage.trim();
    if (!message) return;
    const next = [{ name: guestName.trim() || "ANONYMOUS", message, createdAt: new Date().toLocaleString() }, ...guestNotes].slice(0, 50);
    setGuestNotes(next);
    try { localStorage.setItem("insert-disk-404-guestbook", JSON.stringify(next)); } catch {}
    setGuestName(""); setGuestMessage(""); setLine("NOTE SAVED TO THE LOCAL GUESTBOOK.");
  };
  const back = () => (window.history.length > 1 ? window.history.back() : window.location.assign("/"));
  const powerOff = () => { setOff(true); beep(400, 0.2); beep(200, 0.3, 0.2); beep(90, 0.5, 0.45, "sawtooth"); setTimeout(() => window.location.assign("/"), reduce.current ? 1200 : 2600); };

  const beep = (f: number, d = 0.12, delay = 0, type: OscillatorType = "square") => {
    const a = ac.current;
    if (!sndOn.current || !a) return;
    const o = a.createOscillator(), g = a.createGain(), t = a.currentTime + delay;
    o.type = type; o.frequency.value = f; o.connect(g); g.connect(a.destination);
    g.gain.setValueAtTime(0.04, t); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
    o.start(t); o.stop(t + d + 0.02);
  };
  const toggleSnd = () => {
    sndOn.current = !sndOn.current; setSnd(sndOn.current);
    if (sndOn.current) { ac.current = ac.current || new AudioContext(); ac.current.resume(); beep(220, 0.15); beep(440, 0.15, 0.13); }
  };
  const obj = (id: Id, cls: string, art: React.ReactNode) => (
    <button type="button" className={`obj ${cls}${found[id] ? " got" : ""}`} onClick={() => open(id)}
      aria-label={`Inspect the ${CLUES[id].name}${found[id] ? " (fragment recovered)" : ""}`}>
      {art}<span className="lab">{CLUES[id].name}{found[id] ? " ✓" : ""}</span>
    </button>
  );
  const plantStage = count === 0 ? 0 : count < 3 ? 1 : count < 5 ? 2 : 3;
  const mask = ORDER.map((i) => (found[i] ? CLUES[i].frag : "▒".repeat(CLUES[i].frag.length))).join(" ");

  return (
    <div className={`room${done ? " lit" : ""}`} onPointerMove={onMove}>
      <div className="beam" aria-hidden="true" />
      <div className="crt" aria-hidden="true">
        <b className="snow" /><b className="roll" /><b className="tear t1" /><b className="tear t2" />
      </div>
      <header className="bar">
        <div className="bar-left">
          <a href="/" lang={lc}>{L.bar}</a>
          <button type="button" onClick={back} lang={lc}>{L.back}</button>
          <a href="/map" aria-label="Open site map">Map</a>
          <button type="button" onClick={() => setGuestbookOpen((v) => !v)} aria-expanded={guestbookOpen} aria-controls="guestbook-panel">Guestbook</button>
        </div>
        <div className="bar-right">
          <button type="button" onClick={() => setLang((l) => (l === "en" ? "hi" : l === "hi" ? "hing" : "en"))} aria-label={`Language: ${L.name}. Activate to change.`}>{L.name}</button>
          <button type="button" onClick={toggleSnd} aria-pressed={snd}>Sound: {snd ? "on" : "off"}</button>
        </div>
      </header>
      <main className="stage">
        <section className="mon" aria-labelledby="h">
          <div className="screen">
            <h1 id="h">
              <span className="sr-only">404</span>
              <span className="row404" aria-label="404">
                <svg className="four" viewBox="0 0 6 9" aria-hidden="true"><path d="M0 0h2v3h2V0h2v9H4V5H0z" /></svg>
                <button type="button" className="face" ref={eyes} aria-label="Poke the face" onClick={(e) => e.currentTarget.classList.toggle("poked")}>
                  <span className="fly f1" aria-hidden="true"><i /></span>
                  <span className="fly f2" aria-hidden="true"><i /></span>
                  <svg viewBox="0 0 60 60" aria-hidden="true">
                    <rect className="frame" x="2" y="2" width="56" height="56" />
                    <path className="xeyes" d="M13 18l11 11M24 18L13 29M36 18l11 11M47 18L36 29" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="square" />
                    <rect className="mouth" x="20" y="43" width="20" height="3" />
                  </svg>
                </button>
                <svg className="four" viewBox="0 0 6 9" aria-hidden="true"><path d="M0 0h2v3h2V0h2v9H4V5H0z" /></svg>
              </span>
              <span className="sub">HUMANITY NOT FOUND<em className="cur" aria-hidden="true" /></span>
            </h1>
            <p className="err">404 // MISSING FILE: LAST_MESSAGE.DAT</p>
            <p className="why recovery-instruction">Inspect the five surviving objects to rebuild the missing file.</p>
            <p className="say" role="status" aria-live="polite" key={line}>&gt; {line}</p>
            <div className="dat">
              <div>LAST_MESSAGE.DAT [{"▮".repeat(count)}{"▯".repeat(5 - count)}] {count}/5 FRAGMENTS RECOVERED</div>
              <div className="msg" aria-label={`${count} of 5 fragments recovered`}>{mask}</div>
            </div>
            {done ? (
              <div className="fin">
                <p className="recovered-label">FILE RECOVERY COMPLETE // 100%</p>
                <button type="button" className="recovered-file file-button" onClick={() => { setFileOpened(true); setLine("LAST_MESSAGE.DAT OPENED. A MESSAGE WAS LEFT FOR YOU."); beep(740, 0.12); }} aria-expanded={fileOpened}>
                  <span className="recovered-file-head">▣ &nbsp; C:\RECOVERED\LAST_MESSAGE.DAT</span>
                  <span className="file-open-prompt">{fileOpened ? "FILE OPENED" : "CLICK TO OPEN RECOVERED FILE"}</span>
                  <span className="file-stamp">STATUS: RESTORED &nbsp; // &nbsp; 5/5 FRAGMENTS VERIFIED</span>
                </button>
                {fileOpened && <section className="recovered-message" aria-label="Contents of LAST_MESSAGE.DAT">
                  <p className="final-message">WE LEFT THE LIGHT ON FOR WHOEVER COMES NEXT.</p>
                </section>}
                <a className="go root-action" href="/">RETURN TO ROOT DIRECTORY</a>
                <button type="button" onClick={reset}>Recover again</button>
              </div>
            ) : (
              <div className="acts">
                <div className="hint-console">
                  <span className="hint-signal" aria-hidden="true">!! INCOMING TRANSMISSION // HELP SIGNAL !!</span>
                  <button type="button" className="hint-beacon" onClick={giveHint} lang={lc}>
                    <span className="hint-mark" aria-hidden="true">☞</span>
                    <span>{L.hint}</span>
                    <span className="hint-mark" aria-hidden="true">◄</span>
                  </button>
                  <span className="hint-sub">PRESS TO LOCATE THE NEXT SURVIVING CLUE</span>
                </div>
                <button type="button" className="reset-control" onClick={reset} lang={lc}>{L.reset}</button>
              </div>
            )}
          </div>
        </section>
        {obj("calendar", "cal", <Calendar />)}
        {obj("mug", "mug", <Mug />)}
        {obj("floppy", "flop", <Floppy />)}
        {obj("keyboard", "kbd", <Keyboard />)}
        <div className="tow">
          {obj("plant", "plant", <Plant n={plantStage} />)}
          <Tower />
          <button type="button" className="pwr" onClick={powerOff}>Turn off and go home</button>
        </div>
      </main>
      {guestbookOpen && (
        <section className="guestbook-panel" id="guestbook-panel" aria-labelledby="guestbook-title">
          <div className="guestbook-heading">
            <h2 id="guestbook-title">VISITOR GUESTBOOK</h2>
            <button type="button" className="guestbook-close" onClick={() => setGuestbookOpen(false)} aria-label="Close guestbook">×</button>
          </div>
          <p className="guestbook-note">LEAVE A NOTE FOR THE NEXT PERSON WHO FINDS THIS MACHINE.</p>
          <form className="guestbook-form" onSubmit={addGuestNote}>
            <label htmlFor="guest-name">NAME (OPTIONAL)</label>
            <input id="guest-name" value={guestName} onChange={(e) => setGuestName(e.target.value)} maxLength={40} placeholder="ANONYMOUS" />
            <label htmlFor="guest-message">YOUR NOTE</label>
            <textarea id="guest-message" value={guestMessage} onChange={(e) => setGuestMessage(e.target.value)} maxLength={500} required rows={3} placeholder="WRITE SOMETHING..." />
            <button type="submit" disabled={!guestMessage.trim()}>SAVE NOTE</button>
          </form>
          <p className="guestbook-storage">NOTES ARE SAVED ON THIS DEVICE ONLY.</p>
          <div className="guestbook-entries" aria-live="polite">
            {guestNotes.length === 0 ? <p>NO NOTES YET. BE THE FIRST TO LEAVE ONE.</p> : guestNotes.map((note, i) => (
              <article className="guestbook-entry" key={`${note.createdAt}-${i}`}>
                <div><strong>{note.name}</strong><time>{note.createdAt}</time></div>
                <p>{note.message}</p>
              </article>
            ))}
          </div>
        </section>
      )}
      {off && (
        <div className="off" role="alertdialog" aria-label="Shutting down">
          <div><div className="dotl" aria-hidden="true" /><p>It is now safe to turn off your computer.</p><a href="/">Go home</a></div>
        </div>
      )}
    </div>
  );
}
