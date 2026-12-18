// Makes the installed game open with no signal. build.py fills in the version, so each new build replaces the old cache.
const CACHE = "ski-mt-brighton-c37f41e3ed";
const CORE = ["./", "manifest.webmanifest", "icons/icon-192.png", "icons/icon-512.png", "icons/apple-touch-icon.png"];
const ENGINE = "https://cdn.jsdelivr.net/npm/three@0.159.0/build/three.min.js", FONTS = "https://fonts.googleapis.com/css2?family=Overpass:wght@500;700;900&family=Press+Start+2P&display=swap";

self.addEventListener("install", e => e.waitUntil((async () => {
  const c = await caches.open(CACHE);
  await c.addAll(CORE.map(u => new Request(u, { cache: "reload" })));
  await c.add(new Request(ENGINE, { mode: "cors" }));
  try { // the sign lettering is nice to have: never fail the install over it
    const r = await fetch(FONTS, { mode: "cors" }), css = await r.clone().text();
    await c.put(FONTS, r);
    const latin = css.split("/*").filter(b => /^\s*latin\s*\*\//.test(b)).join("") || css;
    await Promise.allSettled([...latin.matchAll(/url\((https:[^)]+)\)/g)].map(m => c.add(new Request(m[1], { mode: "cors" }))));
  } catch (err) {}
  self.skipWaiting();
})()));

self.addEventListener("activate", e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith("ski-mt-brighton-") && k !== CACHE) await caches.delete(k);
  await self.clients.claim();
})()));

self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  // The page itself: newest version when online, saved copy when not (or when the signal is hopeless).
  if (e.request.mode === "navigate") return e.respondWith((async () => {
    const c = await caches.open(CACHE), saved = await c.match("./");
    const fresh = fetch(e.request, { cache: "no-cache" }).then(r => { if (r.ok) c.put("./", r.clone()); return r; });
    if (!saved) return fresh;
    fresh.catch(() => {});
    return Promise.race([fresh.catch(() => saved), new Promise(r => setTimeout(() => r(saved), 4000))]);
  })());
  // Everything else never changes within a version.
  e.respondWith((async () => {
    const hit = await caches.match(e.request, { ignoreVary: true });
    if (hit) return hit;
    const r = await fetch(e.request);
    if (r.ok && /^https?:/.test(e.request.url)) (await caches.open(CACHE)).put(e.request, r.clone());
    return r;
  })());
});
