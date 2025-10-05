// Service Worker that emulates a backend endpoint at /api/hello-world
self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);

  // Only intercept GET /api/hello-world (host-agnostic)
  if (event.request.method === 'GET' && url.pathname === '/api/hello-world') {
    const body = JSON.stringify({ message: 'Hello, world!' });
    const headers = { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' };
    event.respondWith(new Response(body, { status: 200, headers }));
    return;
  }

  // fallthrough: default fetch
  event.respondWith(fetch(event.request));
});
