// v95: RU(ChatGPT 교차검수) 결과 반영 — 러시아어 221개 항목 교정(치명 오역·안전(#933 숨 참기→호흡 유지)·누락 복원(#361·#619·#1030·#1426·#1429) · Clear 앱명 19곳+리터럴 · 빈 번역 #1607 партий(#313 шт. 유지) · 119/109 (в Корее) · 처리속도 скорость обработки информации 통일 · 5분 처방→план на 5 минут · 치매안심센터 Центр помощи при деменции · 통계 기준 누락 복원 · 의학 단정 완화 · 95% CI→ДИ), 이전: v94 DE — 영어 233개 항목 교정(오역·누락·의학 표현 완화 · 자연스러움·문법·용어 통일), 이전: v88 JA — 일본어 510항목 교정(오역·안전·의학 표현 완화 · Clear 브랜드·용어/표기 통일 · です・ます · 문장 다듬기) — 오프라인 PWA — 앱 셸·문서·아이콘·OG 이미지·운동 동작 일러스트 16종 전체 프리캐시
//      페이지 이동은 네트워크 우선(오프라인이면 캐시), 정적 자산은 캐시 우선으로 비행기 모드에서도 동작
const CACHE_NAME = 'mindgarden-v95';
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
