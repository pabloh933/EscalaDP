/* Guarda o Escala DP no aparelho para abrir rápido e sem internet.
   A publicação no GitHub troca VERSION sozinha; é isso que faz o aparelho baixar a versão nova. */
const VERSION = 'ed-dev';
const FILES = ['index.html', 'manifest.webmanifest', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png'];
// index.html é obrigatório; os demais (ícones, config.js) são guardados se existirem.
self.addEventListener('install', e => e.waitUntil(caches.open(VERSION).then(async c => {
  const req = f => new Request(f, { cache: 'reload' });
  await c.add(req('index.html'));
  await Promise.allSettled([...FILES.slice(1), 'config.js'].map(f => c.add(req(f))));
}).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys()
  .then(ks => Promise.all(ks.filter(k => k.startsWith('ed-') && k !== VERSION).map(k => caches.delete(k))))
  .then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  if (u.pathname.endsWith('/versao.json')) return; // sempre da internet: é por ele que o app sabe se está atualizado
  const page = e.request.mode === 'navigate';
  e.respondWith(caches.open(VERSION).then(async c => {
    const hit = await c.match(page ? 'index.html' : e.request, { ignoreSearch: true });
    if (hit && !u.pathname.endsWith('/config.js')) return hit;
    // config.js: abre com a cópia guardada e atualiza para a próxima vez.
    const net = fetch(e.request, { cache: 'no-cache' }).then(r => { if (r.ok) c.put(e.request, r.clone()); return r; });
    if (hit) { e.waitUntil(net.catch(() => {})); return hit; }
    return net;
  }));
});
