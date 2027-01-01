const CACHE = "arenapy-v17";
const NETWORK_TIMEOUT_MS = 3500;

const ASSETS = [
  "./",
  "./index.html",
  "./style.css",
  "./app.js",
  "./questions.js",
  "./debug_questions.js",
  "./logic_data.js",
  "./logic.js",
  "./quest_data.js",
  "./quest.js",
  "./playground-worker.js",
  "./manifest.webmanifest",
  "./arena.png",
  "./favicon.png",
  "./icon-192.png",
  "./icon-512.png"
];

self.addEventListener("install", (event) => {
  // "reload" tarayıcının HTTP önbelleğini atlar; yeni sürüm eski dosyalarla kurulmaz.
  const requests = ASSETS.map((path) => new Request(path, { cache: "reload" }));
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(requests)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key)))
    ).then(() => self.clients.claim())
  );
});

// Önce ağ, olmazsa önbellek. Böylece eski index.html ile yeni app.js yan yana gelmez.
async function respond(event) {
  const { request } = event;
  const cache = await caches.open(CACHE);

  const network = fetch(request);
  event.waitUntil(
    network
      .then((response) => (response.status === 200 ? cache.put(request, response.clone()) : undefined))
      .catch(() => {})
  );

  const cached = await cache.match(request, { ignoreSearch: true });
  if (cached) {
    const timeout = new Promise((resolve) => setTimeout(() => resolve(cached), NETWORK_TIMEOUT_MS));
    return Promise.race([network.catch(() => cached), timeout]);
  }

  try {
    return await network;
  } catch (error) {
    const fallback = request.mode === "navigate" ? await cache.match("./index.html") : null;
    return fallback || Response.error();
  }
}

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET" || new URL(request.url).origin !== location.origin) {
    return;
  }
  event.respondWith(respond(event));
});
