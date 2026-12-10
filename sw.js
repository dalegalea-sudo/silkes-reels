// Keep offers and reviews current. Show a reconnect page when navigation fails.
self.addEventListener('fetch', event => {
  if (event.request.mode !== 'navigate' || event.request.method !== 'GET') return;
  event.respondWith(fetch(event.request).catch(() => new Response(
    `<!doctype html><html lang="en-GB"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Offline | Silke's Reels</title><style>body{background:#09051b;color:white;font:1.15rem/1.5 system-ui;margin:12vh auto;padding:1.5rem;max-width:30rem}a{color:#72ecff}</style><main><p>Silke’s Reels</p><h1>You’re offline</h1><p>Reconnect to view current bonuses and operator reviews.</p><a href="">Try again</a></main></html>`,
    { headers: { 'Content-Type': 'text/html; charset=utf-8' } }
  )));
});
