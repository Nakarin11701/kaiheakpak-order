/* หลังร้าน · service worker — ทำให้ติดตั้งเป็นแอปบน Android ได้
   โหลดหน้าใหม่จากเน็ตก่อนเสมอ (ได้เวอร์ชันล่าสุด) · เน็ตหลุดค่อยใช้หน้าที่เก็บไว้ · ไม่ยุ่งกับข้อมูล Supabase */
const CACHE = 'kt-shop-v1';
const PAGE = './shop.html';
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll([PAGE, './shop.webmanifest', './icons/shop-192.png', './icons/shop-512.png'])).catch(() => {}));
  self.skipWaiting();
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('kt-shop-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || req.mode !== 'navigate') return;   // เฉพาะการเปิดหน้า
  e.respondWith(
    fetch(req).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(PAGE, copy)); }
      return res;
    }).catch(() => caches.match(PAGE))
  );
});
