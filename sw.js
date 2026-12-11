/* sw.js - lets the app open with NO internet after the first visit.
   Strategy: try the network briefly (so updates arrive), otherwise use the saved copy. */
const CACHE = "nature-vr-v1";
const SHELL = [
  "./", "index.html", "setup.html", "experiences.js", "store.js", "manifest.webmanifest",
  "lib/aframe.min.js",
  "icons/icon-192.png", "icons/icon-512.png",
  "fonts/Atkinson-Regular.json", "fonts/Atkinson-Regular.png",
  "fonts/Atkinson-Bold.json", "fonts/Atkinson-Bold.png",
  "fonts/Literata-SemiBold.json", "fonts/Literata-SemiBold.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

function timeout(ms) { return new Promise((_, rej) => setTimeout(() => rej(new Error("slow")), ms)); }

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  if (req.headers.has("range")) return;                 // let video/audio requests go straight through
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    try {
      const res = await Promise.race([fetch(req), timeout(3000)]);
      if (res && res.ok) cache.put(req, res.clone());
      return res;
    } catch (e) {
      const hit = await cache.match(req, { ignoreSearch: true });
      if (hit) return hit;
      if (req.mode === "navigate") { const home = await cache.match("index.html"); if (home) return home; }
      return Response.error();
    }
  })());
});
