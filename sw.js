// v104: 하단 탭 약칭(es/pt/fr/de/ru)·좁은 화면 하단 탭 바 보정 · 9개 언어 288건 3차 정독 감사 반영(딕셔너리·문자열 전수 교정, 공통 폴백/치환자/단위 공백/식단 힌트/로케일 수정) · v102 마감(숨은 광고 슬롯 CSS·HTML·JS 및 ads.txt 정리, privacy.html OG/메타 보강, 320px 쉬운 화면 하단 탭 말줄임 완화)
//      페이지 이동은 네트워크 우선(오프라인이면 캐시), 정적 자산은 캐시 우선으로 비행기 모드에서도 동작
const CACHE_NAME = 'mindgarden-v104';
const ASSETS = [
  './',
  './index.html',
  './about.html',
  './privacy.html',
  './manifest.json',
  './robots.txt',
  './sitemap.xml',
  './icon-32.png',
  './icon-64.png',
  './icon-180.png',
  './icon-192.png',
  './icon-256.png',
  './icon-512.png',
  './assets/og-clear.png',
  './assets/exercise/bottle-lift.webp',
  './assets/exercise/brisk-walk.webp',
  './assets/exercise/clap-rhythm.webp',
  './assets/exercise/cycling.webp',
  './assets/exercise/hamstring-stretch.webp',
  './assets/exercise/heel-raise.webp',
  './assets/exercise/hip-ankle.webp',
  './assets/exercise/marching.webp',
  './assets/exercise/naming-walk.webp',
  './assets/exercise/shoulder-neck.webp',
  './assets/exercise/single-leg.webp',
  './assets/exercise/sit-to-stand.webp',
  './assets/exercise/swimming-dance.webp',
  './assets/exercise/tandem-walk.webp',
  './assets/exercise/walking-countdown.webp',
  './assets/exercise/wall-pushup.webp'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => Promise.all(ASSETS.map((url) => cache.add(url).catch(() => {}))))
      .then(() => self.skipWaiting())
      .catch(() => {})
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  let url;
  try { url = new URL(req.url); } catch (e) { return; }

  // 1) 페이지 이동: 네트워크 우선 → 오프라인이면 캐시된 페이지 → index.html
  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req).then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, copy)).catch(() => {});
        }
        return res;
      }).catch(() =>
        caches.match(req)
          .then((r) => r || caches.match('./index.html'))
          .then((r) => r || Response.error())
      )
    );
    return;
  }

  // 2) 같은 출처 정적 파일(스크립트·아이콘·운동 이미지 등): 캐시 우선 → 없으면 네트워크에서 받아 저장
  if (url.origin === location.origin) {
    event.respondWith(
      caches.match(req).then((cached) => {
        if (cached) return cached;
        return fetch(req).then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, copy)).catch(() => {});
          }
          return res;
        }).catch(() => Response.error());
      })
    );
    return;
  }

  // 3) 외부 자원(웹폰트 등): 캐시 우선 → 온라인일 때 받아 저장(opaque 응답 포함)
  event.respondWith(
    caches.match(req).then((cached) => {
      if (cached) return cached;
      return fetch(req).then((res) => {
        if (res && (res.ok || res.type === 'opaque')) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, copy)).catch(() => {});
        }
        return res;
      }).catch(() => Response.error());
    })
  );
});
