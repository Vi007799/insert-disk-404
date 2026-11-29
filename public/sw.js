const CACHE = "disk404-v1";
const OFFLINE_URL = "/__offline-404"; // a URL that does not exist, so it returns the real 404 page

async function precache() {
  const cache = await caches.open(CACHE);
  const assets = new Set(["/favicon.ico"]);
  for (const path of ["/", OFFLINE_URL]) {
    const res = await fetch(path, { cache: "reload" });
    await cache.put(path, res.clone()); // the 404 response is stored as a 404
    const html = await res.text();
    for (const m of html.matchAll(/\/_next\/static\/[^"'\s\\)<>]+/g)) {
      assets.add(m[0].replace(/&amp;/g, "&"));
    }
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
          return await fetch(req); // online: the real response, including real 404s
        } catch {
          const cache = await caches.open(CACHE);
          const key = url.pathname === "/" ? "/" : OFFLINE_URL;
          return (await cache.match(key, { ignoreVary: true })) || Response.error();
        }
      })()
    );
    return;
  }

  if (url.pathname.startsWith("/_next/static/") || url.pathname === "/favicon.ico") {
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