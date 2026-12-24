// v110: 삼중 모드·펼친 접기·의사요소 대비 보정, 온보딩 이미지 지연 로딩 | v109: 접근성(대비·터치·포커스 트랩)·게임 엣지·새 버전 안내 | v107: about·privacy 10개 언어 정밀 검수(근거 링크 FINGER PMID 교정·문장/격식/국가 맥락) + 주간 통계 횟수 단수·복수 + v106 설치 원자성 유지
//      페이지 이동은 네트워크 우선(오프라인이면 캐시), 정적 자산은 캐시 우선으로 비행기 모드에서도 동작
const CACHE_NAME = 'mindgarden-v110';
// 필수 앱 셸: 하나라도 캐시에 들어오지 못하면 설치를 실패시켜 기존 정상 캐시와 구 워커를 그대로 둬요.
const REQUIRED_ASSETS = [
  './',
  './index.html',
  './about.html',
  './privacy.html',
  './manifest.json',
  './icon-32.png',
  './icon-64.png',
  './icon-180.png',
  './icon-192.png',
  './icon-256.png',
  './icon-512.png',
  './assets/og-clear.png'
];
// 선택 자산(운동 일러스트 등): 실패해도 설치는 계속하되, 가능한 것은 모두 캐시해요.
const OPTIONAL_ASSETS = [
  './robots.txt',
  './sitemap.xml',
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
const ASSETS = REQUIRED_ASSETS.concat(OPTIONAL_ASSETS);

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    try {
      // 핵심 앱 셸은 원자적으로: 하나라도 실패하면 reject → 설치 실패 → 구 캐시 유지
      await cache.addAll(REQUIRED_ASSETS);
    } catch (e) {
      // 반쪽 캐시를 남기지 않아요
      try { await caches.delete(CACHE_NAME); } catch (e2) {}
      throw e;
    }
    // 선택 자산은 개별 실패를 허용
    await Promise.all(OPTIONAL_ASSETS.map((url) => cache.add(url).catch(() => {})));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    let full = false;
    try {
      const cache = await caches.open(CACHE_NAME);
      // v106: 개수만 세지 않고 필수 자산이 하나도 빠짐없이 실제로 들어 있는지 확인해요
      const have = await Promise.all(REQUIRED_ASSETS.map((url) => cache.match(url).then((r) => !!r).catch(() => false)));
      full = have.every(Boolean);
    } catch (e) { full = false; }
    // 새 캐시가 필수 자산을 모두 갖췄을 때만 구 캐시를 정리해요
    if (full) {
      const names = await caches.keys();
      await Promise.all(names.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)));
    }
    await self.clients.claim();
  })());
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
        // v106: 쿼리 문자열이 붙은 주소(?utm= 등)는 캐시에 쌓지 않아요 — 오프라인에선 아래 ignoreSearch로 원래 페이지를 찾아요
        if (res && res.ok && !url.search) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, copy)).catch(() => {});
        }
        return res;
      }).catch(() =>
        caches.match(req, { ignoreSearch: true })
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
