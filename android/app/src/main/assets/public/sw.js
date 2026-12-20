const CACHE_NAME = "boards2027-kore-offline-v4";

const CORE_SHELL_URLS = [
  "/",
  "/index.html",
  "/manifest.webmanifest",
  "/favicon.png?v=3",
  "/assets/cuz-mom-said-icon-192.png?v=3",
  "/assets/cuz-mom-said-icon.png?v=3",
  "/assets/cuz-mom-said-icon-maskable.png?v=3",
  "/audio/manifest.json",
];

async function precacheKoreAudioPack() {
  try {
    const cache = await caches.open(CACHE_NAME);
    let manifestRes = await cache.match("/audio/manifest.json", { ignoreSearch: true });
    if (!manifestRes) {
      manifestRes = await fetch("/audio/manifest.json");
      if (manifestRes && manifestRes.ok) {
        await cache.put("/audio/manifest.json", manifestRes.clone());
      }
    }
    if (!manifestRes || !manifestRes.ok) return;

    const manifest = await manifestRes.json();
    const urls = Object.values((manifest && manifest.clips) || {})
      .map((clip) => (clip && typeof clip.url === "string" ? clip.url : null))
      .filter(Boolean);

    const batchSize = 10;
    for (let i = 0; i < urls.length; i += batchSize) {
      const batch = urls.slice(i, i + batchSize);
      await Promise.all(
        batch.map(async (url) => {
          try {
            const existing = await cache.match(url, { ignoreSearch: true });
            if (existing) return;
            const res = await fetch(url);
            const ct = res.headers.get("content-type") || "";
            if (res.ok && res.status === 200 && ct.toLowerCase().includes("audio")) {
              await cache.put(url, res);
            }
          } catch {
            // Skip individual clip error while offline; runtime fetch will retry later
          }
        })
      );
    }
  } catch {
    // Ignore manifest fetch failure if completely offline during background sync
  }
}

async function buildRangeAwareAudioResponse(req, cachedResponse) {
  const rangeHeader = req.headers.get("range");
  if (!rangeHeader) return cachedResponse;

  try {
    const buf = await cachedResponse.arrayBuffer();
    const total = buf.byteLength;
    const match = /bytes=(\d*)-(\d*)/.exec(rangeHeader);
    if (!match) return cachedResponse;

    const start = match[1] ? Number.parseInt(match[1], 10) : 0;
    const end = match[2] ? Math.min(total - 1, Number.parseInt(match[2], 10)) : total - 1;
    if (Number.isNaN(start) || Number.isNaN(end) || start > end || start >= total) {
      return new Response(null, {
        status: 416,
        headers: { "Content-Range": `bytes */${total}` },
      });
    }

    const sliced = buf.slice(start, end + 1);
    const contentType = cachedResponse.headers.get("content-type") || "audio/mpeg";
    return new Response(sliced, {
      status: 206,
      statusText: "Partial Content",
      headers: {
        "Content-Type": contentType,
        "Content-Range": `bytes ${start}-${end}/${total}`,
        "Content-Length": String(sliced.byteLength),
        "Accept-Ranges": "bytes",
      },
    });
  } catch {
    return cachedResponse;
  }
}

self.addEventListener("install", (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      try {
        await cache.addAll(CORE_SHELL_URLS);
      } catch {
        // Ignore install precache misses so SW activates cleanly
      }
    })
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((names) =>
        Promise.all(
          names
            .filter((n) => n.startsWith("boards2027-kore-offline-") && n !== CACHE_NAME)
            .map((n) => caches.delete(n))
        )
      )
      .then(() => self.clients.claim())
      .then(() => precacheKoreAudioPack())
  );
});

self.addEventListener("message", (event) => {
  if (event.data && event.data.type === "PRECACHE_KORE_PACK") {
    event.waitUntil(precacheKoreAudioPack());
  }
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // Never intercept API endpoints
  if (url.pathname.startsWith("/api/")) return;

  // Cache-first with Range support for inbuilt 655 Kore offline audio clips
  if (url.pathname.startsWith("/audio/cues/")) {
    event.respondWith(
      caches.open(CACHE_NAME).then(async (cache) => {
        const cached =
          (await cache.match(url.pathname)) || (await cache.match(req, { ignoreSearch: true }));
        if (cached) {
          return buildRangeAwareAudioResponse(req, cached);
        }
        const cleanReq = new Request(url.pathname, { method: "GET" });
        const fresh = await fetch(cleanReq);
        const ct = fresh.headers.get("content-type") || "";
        if (fresh.ok && fresh.status === 200 && ct.toLowerCase().includes("audio")) {
          await cache.put(url.pathname, fresh.clone());
        }
        return buildRangeAwareAudioResponse(req, fresh);
      })
    );
    return;
  }

  // Cache-first for static built bundles, icons & artwork
  if (url.pathname.startsWith("/assets/")) {
    event.respondWith(
      caches.open(CACHE_NAME).then(async (cache) => {
        const cached = await cache.match(req);
        if (cached) return cached;
        const fresh = await fetch(req);
        if (fresh.ok && fresh.status === 200) {
          cache.put(req, fresh.clone());
        }
        return fresh;
      })
    );
    return;
  }

  // Network-first with cache fallback for manifests & app navigation
  if (
    url.pathname === "/audio/manifest.json" ||
    url.pathname === "/manifest.webmanifest" ||
    req.mode === "navigate"
  ) {
    event.respondWith(
      caches.open(CACHE_NAME).then(async (cache) => {
        try {
          const fresh = await fetch(req);
          if (fresh.ok && fresh.status === 200) {
            cache.put(req, fresh.clone());
          }
          return fresh;
        } catch {
          const cached = await cache.match(req);
          if (cached) return cached;
          return (await cache.match("/index.html")) || Response.error();
        }
      })
    );
  }
});
