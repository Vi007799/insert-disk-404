"use client";
import { useEffect, useRef, useState } from "react";
import { usePath } from "../lib/usePath";
import "./desk.css";
import { ROUTES } from "../lib/routes";

type Id = "calendar" | "mug" | "floppy" | "keyboard" | "plant";
type Clue = { name: string; frag: string; clue: string; hint: string; look: [number, number] };

const CLUES: Record<Id, Clue> = {
  calendar: { name: "calendar", frag: "WE LEFT", look: [-3, -2],
    clue: `EVERY DAY IS CROSSED OUT BUT ONE, CIRCLED IN RED. BESIDE IT: “WE LEFT”.`,
    hint: "LOOK AT THE DAY THAT WAS NEVER CROSSED OUT." },
  mug: { name: "mug", frag: "THE LIGHT", look: [-2, 3],
    clue: `THE COFFEE IS 29 YEARS OLD AND STILL WARM. I DON’T KNOW WHY. THE STICKY NOTE SAYS “THE LIGHT”.`,
    hint: "TRY THE THING THAT IS STILL WARM." },
  floppy: { name: "floppy disk", frag: "ON FOR", look: [3, 3],
    clue: `DISK 404, LABELLED IN CRAYON: “ON FOR”.`,
    hint: "SOMEONE LABELLED A DISK IN CRAYON." },
  keyboard: { name: "keyboard", frag: "WHOEVER", look: [0, 3],
    clue: `ONE KEY IS WORN SMOOTH. UNDER IT, A FOLDED NOTE: “WHOEVER”.`,
    hint: "ONE KEY WAS PRESSED MORE THAN THE REST." },
  plant: { name: "plant", frag: "COMES NEXT", look: [3, -1],
    clue: `A SPROUT IN A YOGHURT CUP. A TINY FLAG IN THE SOIL: “COMES NEXT”.`,
    hint: "THE ONLY OTHER LIVING THING IN THE ROOM." },
};
const ORDER: Id[] = ["calendar", "mug", "floppy", "keyboard", "plant"];

type Lang = "en" | "hi" | "hing";
const T = {
  en: { why: "This page does not exist on this site. The link may be mistyped, or the page was moved.", home: "Go to the home page", how: "Inspect the objects around the room to recover the 5 fragments.", hint: "Hint", reset: "Reset", back: "Back", bar: "Home", lost: "Where were you trying to go?", name: "English" },
  hi: { why: "यह पेज इस साइट पर मौजूद नहीं है। हो सकता है लिंक में गलती हो, या पेज हटा दिया गया हो।", home: "होम पेज पर जाएँ", how: "कमरे की चीज़ों को जाँचकर 5 टुकड़े खोजिए।", hint: "संकेत", reset: "रीसेट", back: "पीछे", bar: "होम", lost: "आप कहाँ जाना चाहते थे?", name: "हिन्दी" },
  hing: { why: "Yeh page is site par nahi hai. Ho sakta hai link mein galti ho, ya page hata diya gaya ho.", home: "Home page par jaaiye", how: "Kamre ki cheezein check karke 5 fragments dhoondhiye.", hint: "Hint", reset: "Reset", back: "Back", bar: "Home", lost: "Aap kahan jaana chahte the?", name: "Hinglish" },
};
const SEEDS = ["The last family: please water the plant.", "Dev: if you read this, the radio works on channel 4.", "Someone small: I drew a dog on the floppy. Sorry."];

const lev = (a: string, b: string) => {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++)
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[a.length][b.length];
};
const rank = (path: string) => {
  const toks = path.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
  const score = (r: (typeof ROUTES)[number]) => {
    const slug = r.p.replace(/\W/g, "") || "home";
    let best = 9;
    for (const t of toks.length ? toks : [""]) {
      best = Math.min(best, lev(t, slug));
      if (t.length > 2 && r.k.split(" ").some((w) => w.length > 2 && (w.startsWith(t.slice(0, 3)) || t.startsWith(w.slice(0, 3))))) best = Math.min(best, 1);
    }
    return best;
  };
  return [...ROUTES].sort((a, b) => score(a) - score(b));
};
const pad = (n: number) => String(n).padStart(2, "0");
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
  const path = usePath();
  const [found, setFound] = useState<Partial<Record<Id, boolean>>>({});
  const [line, setLine] = useState("I THINK SOMEONE FORGOT TO TURN ME OFF.");
  const [hint, setHint] = useState<Id | null>(null);
  const [off, setOff] = useState(false);
  const [secs, setSecs] = useState(0);
  const [lang, setLang] = useState<Lang>("en");
  const [snd, setSnd] = useState(false);
  const [gb, setGb] = useState(false);
  const [notes, setNotes] = useState<string[]>([]);
  const [draft, setDraft] = useState("");
  const [q, setQ] = useState("");
  const sndOn = useRef(false);
  const ac = useRef<AudioContext | null>(null);
  const L = T[lang];
  const lc = lang === "hi" ? "hi" : "en";
  const eyes = useRef<HTMLButtonElement>(null);
  const reduce = useRef(false);

  const count = ORDER.filter((i) => found[i]).length;
  const done = count === 5;
  const shown = ("C:" + path.replace(/\//g, "\\")).toUpperCase();
  const short = shown.length > 44 ? shown.slice(0, 41) + "..." : shown;
  const ranked = rank(path);
  const t = 15420 + secs;

  useEffect(() => {
    reduce.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let v = 1;
    try { v = Number(localStorage.getItem("d404v") || 0) + 1; localStorage.setItem("d404v", String(v)); } catch {}
    if (v === 2) setLine("YOU CAME BACK. I KEPT YOUR PLACE.");
    else if (v > 2) setLine("HELLO AGAIN. THE PLANT MISSED YOU.");
    try { setNotes(JSON.parse(localStorage.getItem("d404n") || "[]")); } catch {}
    const id = setInterval(() => setSecs((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    document.title = done ? "Humanity found (1)" : "Humanity Not Found";
  }, [done]);
  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if (/INPUT|TEXTAREA/.test((e.target as HTMLElement).tagName) || e.ctrlKey || e.metaKey || e.altKey) return;
      const k = e.key.toLowerCase(), i = Number(k);
      if (i >= 1 && i <= ROUTES.length) window.location.assign(rank(path)[i - 1].p);
      else if (k.startsWith("arrow")) {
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
  }, [path]);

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
      setHint(null);
      setLine("WRONG CLUE! READ CLUE.");
      beep(180, 0.16, 0, "sawtooth");
      return;
    }
    const nextCount = count + 1;
    setFound((f) => ({ ...f, [id]: true }));
    setHint(null);
    setLine(CLUES[id].clue);
    if (nextCount === 5) [523, 659, 784, 1047].forEach((f, i) => beep(f, 0.18, i * 0.13));
    else { beep(660, 0.08); beep(880, 0.1, 0.09); }
  };
  const giveHint = () => {
    const n = ORDER.find((i) => !found[i]);
    if (!n) return setLine("NOTHING LEFT TO FIND. EXCEPT THE WAY HOME.");
    setHint(n); setLine(CLUES[n].hint); beep(300, 0.1);
    if (!reduce.current) look(...CLUES[n].look);
    setTimeout(() => setHint(null), 4000);
  };
  const reset = () => { setFound({}); setHint(null); setLine("I THINK SOMEONE FORGOT TO TURN ME OFF."); };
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
  const saveNote = () => {
    const n = draft.trim().slice(0, 80);
    if (!n) return;
    const next = [n, ...notes].slice(0, 20);
    setNotes(next); setDraft(""); beep(500, 0.05);
    try { localStorage.setItem("d404n", JSON.stringify(next)); } catch {}
  };

  const copyCert = async () => {
    try {
      await navigator.clipboard.writeText(`HUMAN #1: I found the last desktop on Earth. Lost at ${shown}. ${window.location.origin}`);
      setLine("CERTIFICATE COPIED. SHOW SOMEONE.");
    } catch { setLine("COULD NOT COPY. SCREENSHOT IT INSTEAD."); }
  };
  const t0 = q.trim().toLowerCase();
  const hits = t0 ? ROUTES.filter((r) => `${r.n} ${r.k} ${r.d}`.toLowerCase().includes(t0) || t0.split(/\s+/).some((w) => w.length > 2 && r.k.includes(w))) : [];

  const obj = (id: Id, cls: string, art: React.ReactNode) => (
    <button type="button" className={`obj ${cls}${found[id] ? " got" : ""}${hint === id ? " hint" : ""}`} onClick={() => open(id)}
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
            <p className="err">FILE NOT FOUND &nbsp;{short}</p>
            <p className="why" lang={lc}>{L.why}</p>
            <p className="why"><a href="/" lang={lc}>{L.home}</a></p>
            <div className="lf">
              <h2 lang={lc}>{L.lost}</h2>
              <ul className="jump">
                {ranked.map((r, i) => (
                  <li key={r.p}><a href={r.p}><b>[{i + 1}]</b> {r.n}{i === 0 ? " (best guess)" : ""}</a><small>{r.d}</small></li>
                ))}
              </ul>
              <label htmlFor="sq">Search this site</label>
              <input id="sq" type="search" value={q} onChange={(e) => setQ(e.target.value)} />
              {t0 && (
                <ul className="hits" aria-live="polite">
                  {hits.length ? hits.map((r) => <li key={r.p}><a href={r.p}>{r.n}</a></li>) : <li>No match. Try home, about or map.</li>}
                </ul>
              )}
              <p className="keys">Keys: 1 2 3 jump, H home, B back, arrows move between objects.</p>
            </div>
            <p className="say" role="status" aria-live="polite" key={line}>&gt; {line}</p>
            <div className="dat">
              <div>HUMANITY.DAT [{"▮".repeat(count)}{"▯".repeat(5 - count)}] {count}/5 RECOVERED</div>
              <div className="msg" aria-label={`${count} of 5 fragments recovered`}>{mask}</div>
            </div>
            {done ? (
              <div className="fin">
                <p>{`...OH. YOU’RE STILL HERE.`}</p>
                <p className="final-message">WE LEFT THE LIGHT ON FOR WHOEVER COMES NEXT.</p>
                <div className="cert" role="group" aria-label="Certificate"><b>HUMAN #1</b><span>LAST ONE ONLINE</span><span>Lost at {short}</span></div>
                <p>WAYBACK.LNK RESTORED. THE PAGE YOU WANTED IS PROBABLY HERE:</p>
                <a className="go" href={ranked[0].p}>Take me to {ranked[0].n}</a>
                <a href="/">Go home</a>
                <button type="button" onClick={copyCert}>Copy my certificate</button>
                <button type="button" onClick={() => setLine("THANK YOU. 1 USER ONLINE.")}>Keep me company</button>
                <button type="button" onClick={reset}>Play again</button>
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
            <div className="tools"><button type="button" onClick={() => setGb((v) => !v)} aria-expanded={gb}>Guestbook</button></div>
            {gb && (
              <div className="gb">
                <p className="how">Leave a note for the next lost visitor. Your notes stay on this device.</p>
                <label htmlFor="gbn">Your note (80 characters)</label>
                <div className="gbrow">
                  <input id="gbn" maxLength={80} value={draft} onChange={(e) => setDraft(e.target.value)} onKeyDown={(e) => e.key === "Enter" && saveNote()} />
                  <button type="button" onClick={saveNote}>Save note</button>
                </div>
                <ul>{[...notes, ...SEEDS].map((n, i) => <li key={i}>{n}</li>)}</ul>
              </div>
            )}
            <p className="st">POWER: ONE WINDOW OF SUNLIGHT &nbsp; USERS ONLINE: 1 (YOU?)<br />UPTIME 10,957 DAYS {pad(Math.floor(t / 3600) % 24)}:{pad(Math.floor(t / 60) % 60)}:{pad(t % 60)}</p>
          </div>
        </section>
        {obj("calendar", "cal", <Calendar />)}
        {obj("mug", "mug", <Mug />)}
        {obj("floppy", "flop", <Floppy />)}
        {obj("keyboard", "kbd", <Keyboard />)}
        <div className="tow">
          {obj("plant", "plant", <Plant n={plantStage} />)}
          <Tower aria-hidden="true" />
          <button type="button" className="pwr" onClick={powerOff}>Turn off and go home</button>
        </div>
      </main>
      {off && (
        <div className="off" role="alertdialog" aria-label="Shutting down">
          <div><div className="dotl" aria-hidden="true" /><p>It is now safe to turn off your computer.</p><a href="/">Go home</a></div>
        </div>
      )}
    </div>
  );
}
