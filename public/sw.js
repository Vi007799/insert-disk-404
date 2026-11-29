// Offline support. Online requests always go to the network, so a missing page stays a real HTTP 404.
const CACHE = "disk404-v2"; // bump this number before each final deploy
const PAGES = ["/", "/about", "/map"]; // keep in sync with src/lib/routes.ts
const OFFLINE_URL = "/__offline-404"; // not a real route: the server answers it with the 404 page
const ASSET = /(?:\/_next\/static\/|\/icon\.svg)[^"'\s\\)<>]*/g;
const isAsset = (p) => p.startsWith("/_next/static/") || p === "/icon.svg";

async function precache() {
  const cache = await caches.open(CACHE);
  const assets = new Set();
  for (const path of [...PAGES, OFFLINE_URL]) {
    try {
      const res = await fetch(path, { cache: "reload" });
      await cache.put(path, res.clone()); // the 404 is stored as a 404
      const html = await res.text();
      for (const m of html.matchAll(ASSET)) assets.add(m[0].replace(/&amp;/g, "&"));
    } catch {}
  }
  await Promise.all(
    [...assets].map(async (a) => {
      try {
        const r = await fetch(a);
        if (r.ok) await cache.put(a, r);
      } catch {}
    })
  );
}

self.addEventListener("install", (e) => {
  e.waitUntil(precache().then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    (async () => {
      for (const k of await caches.keys()) if (k !== CACHE) await caches.delete(k);
      await self.clients.claim();
    })()
  );
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  if (req.mode === "navigate") {
    e.respondWith(
      (async () => {
        try {
          return await fetch(req);
        } catch {
          const cache = await caches.open(CACHE);
          const key = PAGES.includes(url.pathname) ? url.pathname : OFFLINE_URL;
          return (await cache.match(key, { ignoreVary: true })) || Response.error();
        }
      })()
    );
    return;
  }

  if (isAsset(url.pathname)) {
    e.respondWith(
      (async () => {
        const cache = await caches.open(CACHE);
        const hit = await cache.match(req, { ignoreVary: true });
        if (hit) return hit;
        const res = await fetch(req);
        if (res.ok) cache.put(req, res.clone());
        return res;
      })()
    );
  }
});
