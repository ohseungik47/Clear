// v96: HI(ChatGPT 교차검수) 결과 반영 + 숫자 터치 게임 힌트 영어 폴백 수정 — 힌디어 195개 항목 교정(치명 오역 #313·#1607 빈 번역 · #600/#601 대상포진 · #1305 안전 "उसे अकेला न छोड़ें"+119/109 कोरिया · #5 미묘한 차이 · #187 큰술 · #361/#619/#761/#1216 누락 복원 · #620 29% · #785/#954/#921/#977/#1000/#1003/#1138/#1150/#1175/#1328/#1329/#1350/#1493/#1700/#1770 · Clear 앱명 18곳+리터럴 · 데바나가리 오타 23건 · 처리속도 प्रसंस्करण गति · MCI · 뇌 건강 점수 मस्तिष्क स्वास्थ्य स्कोर · 이모지 공백 10곳) + dictLookup 리터럴 숫자 템플릿(1부터 {n}까지…) 매칭 수정, 이전: v95 RU
//      페이지 이동은 네트워크 우선(오프라인이면 캐시), 정적 자산은 캐시 우선으로 비행기 모드에서도 동작
const CACHE_NAME = 'mindgarden-v96';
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
