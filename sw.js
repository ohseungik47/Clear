// v70: 운동 가이드 동작 일러스트(assets/exercise/*.webp)는 아래 fetch 핸들러의 런타임 캐시에 자동 저장됩니다.
// v79: 빈 광고 자리(#ad-banner-slot) 기본 숨김(--ad-h: 0px) · 캘린더 알림(.ics) · 맞춤 목표 · about.html 캐시
const CACHE_NAME = 'mindgarden-v79';
const ASSETS = ['./', './index.html', './manifest.json', './privacy.html', './about.html', './icon-32.png', './icon-64.png', './icon-180.png', './icon-192.png', './icon-256.png', './icon-512.png'];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)).catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request).then((response) => {
        // 정상 응답(또는 글꼴 같은 외부 응답)만 캐시에 저장
        if (response && (response.ok || response.type === 'opaque')) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy)).catch(() => {});
        }
        return response;
      }).catch(() =>
        // 오프라인일 때: 페이지 이동이면 앱 화면, 그 외에는 네트워크 오류로 처리
        event.request.mode === 'navigate'
          ? caches.match('./index.html').then((r) => r || Response.error())
          : Response.error()
      );
    })
  );
});
