// عامل الخدمة للأفندي: التثبيت كتطبيق، صفحة عند انقطاع الإنترنت، واستقبال إشعارات الجوال.
// الصفحات تُجلب من الشبكة أولاً حتى تصل التحديثات فوراً، وبيانات Supabase لا تُحفظ أبداً.
const V = 'afandi-v1';
const SHELL = ['/', '/style.css', '/app.js', '/assets/icon-192.png', '/offline.html'];
self.addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin) return;
  if (r.mode === 'navigate') {
    e.respondWith(fetch(r).then(res => { if (res.ok) { const c = res.clone(); caches.open(V).then(x => x.put('/', c)); } return res; })
      .catch(() => caches.match('/').then(x => x || caches.match('/offline.html'))));
    return;
  }
  e.respondWith(fetch(r).then(res => { if (res.ok) { const c = res.clone(); caches.open(V).then(x => x.put(r, c)); } return res; })
    .catch(() => caches.match(r, { ignoreSearch: true })));
});
self.addEventListener('push', e => {
  let d = {}; try { d = e.data ? e.data.json() : {}; } catch { d = { body: e.data && e.data.text() }; }
  e.waitUntil(self.registration.showNotification(d.title || 'الأفندي', {
    body: d.body || '', icon: '/assets/icon-192.png', badge: '/assets/icon-192.png', dir: 'rtl', lang: 'ar',
    tag: d.tag || undefined, renotify: !!d.tag, data: { url: d.url || '/#home' }
  }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const url = new URL(e.notification.data?.url || '/#home', self.location.origin).href;
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
    for (const c of list) { if (c.url.startsWith(self.location.origin)) { c.navigate(url); return c.focus(); } }
    return self.clients.openWindow(url);
  }));
});
