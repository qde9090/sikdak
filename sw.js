// 식사딸깍 오프라인 앱 · 자동 생성 파일 (앱만들기.ps1)
const CACHE = 'sikdak-6e0ee69d3afa';
const FILES = ['./', './index.html', './saver.html', './manifest.webmanifest', './icon-192.png', './icon-512.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('sikdak-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
// 같은 사이트의 앱 파일만: 저장해 둔 것을 먼저 씀 (인터넷 없어도 켜짐). 구글 시트 전송 등 다른 주소는 건드리지 않음
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request)));
});
