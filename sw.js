// v207: 온라인 복구·429 Retry-After 대기·빈 상태 마감 — 순위표 오류 중 online 시 1회 자동 재조회 · 429 대기(1~300s)·카운트다운·버튼 잠금 · 오프라인 안내 · 다크 코스 대비 · 빈 상태 2 · 카드 연속 0일 · pecan 파일명 · 링 100% 축하 · 사전 ?v=176
// v206: 중복 CSS·퇴역 게임 잔여 정리 + 순위표 네트워크 방어 — 캐스케이드 동일한 중복 CSS 74블록 제거(앞선 사본만, 마지막 사본 유지) · 퇴역 speed·nback 전용 CSS 155규칙+혼합 선택자 9개와 게임 엔진 제거(레거시 GAME_META·GAME_ICON·기록 라벨·RETIRED_GAMES·isRetiredGame·setGame/openLeaderboard/lbSelectGame/parseChallenge 가드·benchAvg 제외는 유지) · 순위표 본문(res.json)까지 상한 유지 · 제출 POST 12초 상한+오프라인 즉시 실패 · 비배열 200 응답 오류 처리 · 내 순위 실패 시 재시도 버튼 · 사전 변경 없음(?v=175) · 캐시 v206
// v205: 보안·예외처리·연말날짜·10게임 회귀 — ?ch=·백업 JSON·손상 localStorage 입력 정리 강화 (빈 _backup 전용 파일이 기록을 비우지 않게 · _brain.a 프로토타입 키 제외 · getBenchMap 읽기 정리) · dayScore/isGameDoneToday 퇴역 게임·손상 기록 방어 · BMI _body 읽기 방어 · 연도 경계 날짜 검증(숫자 파트) · 사전 변경 없음(?v=175) · 캐시 v205
// v204: PWA 캐시 경량화 · 프리캐시 29→26개(4.30MB→2.42MB, −43.7%) — 중복 루트 './'(index.html 1.88MB 두 벌) 제거 · robots.txt·sitemap.xml 제외 · 미사용 ASSETS 상수 제거
//       · 페이지 이동 HTML 캐시 저장을 navShellFor()의 세 셸 주소(./index.html·./about.html·./privacy.html)로 정규화 — '/Pecan/'·'/Pecan/index.html'이 한 벌만 쌓이고 모르는 경로는 저장 안 함(오프라인은 navShellFor 폴백이 같은 셸 제공)
//       · 역사 주석 56KB 정리(sw.js 74KB→약 27KB, gzip 약 24KB→약 9KB) · 사전 8개 ?v=175 이관(de 'Ersten Check starten'·hi 'पहली जाँच शुरू करें' 용어 정리, __i18nV '175')
//       · 설정 백업 안내가 320×568 큰 글자에서 시트 아래로 잘리지 않게 scrollIntoView · 설정 푸터 '피칸 v204' (Pecan v204)
// v203: 캐시 v203 갱신 · 사전 8개 ?v=174 이관(첫 사용 홈 안내·첫 체크 CTA·백업 오류 안내 4키, __i18nV '174') · 포커스 링 Royal Blue(#2563EB/#60A5FA) · 첫 사용 히어로/CTA · 백업 오류 안내 세분화
// v202: 캐시 v202 갱신(사전 변경 없음 · ?v=173 유지) · OG 카드 Midnight Navy/Royal Blue 재제작(?v=202) · index 메타·JSON-LD 최신화 · about '건강' 필러 10개국어
// v199~v201: 12→10게임 정리(사전 ?v=173) · 전 화면 폴리시(v200) · about/privacy 리디자인·대비 4.8 여유 마감(v201)
// v194~v198: Midnight Navy × Royal Blue 리디자인 · 고대비·강제다크 차단 · 사전 ?v=172 · v114~v193 이력은 각 라운드 릴리스 노트(work/_vNNN/RESULTS.md)에 있어요
//
// 동작 원칙(고정): 페이지 이동(내비게이션)은 네트워크 우선(3.5초 상한 → 실패·오프라인이면 캐시 → navShellFor() 셸 폴백)
//   · 같은 출처 정적 자산은 캐시 우선(미스 시 네트워크 9초 상한) · 외부 웹폰트만 교차 출처 캐시(7초 상한) · sw.js는 캐시하지 않음
// 버전 표기 분리(중요): CACHE_NAME(mindgarden-v207)은 앱 셸·서비스 워커 버전이고, 언어 사전 주소의 ?v= 값(현재 '176')은 index.html의 __i18nV()가 정해요(activate의 사전 이관 대상과 같은 값).
//   사전 문구가 바뀐 라운드에서만 __i18nV와 이관 쿼리를 함께 올리고, 문구가 그대로인 라운드는 CACHE_NAME만 올린 채 예전 ?v= 값을 그대로 재사용해요 — 둘은 따로 움직여요.
const CACHE_NAME = 'mindgarden-v207';
// 버전 표기 분리(중요): CACHE_NAME(mindgarden-v207)은 앱 셸·서비스 워커의 버전이고,
//   언어 사전 주소의 ?v= 값(현재 '176')은 index.html의 __i18nV()가 정해요(activate의 사전 이관 대상과 같은 값).
//   사전 문구가 바뀐 라운드에서만 __i18nV와 이관 쿼리를 함께 올리고, 문구가 그대로인 라운드는 CACHE_NAME만 올린 채 예전 ?v= 값을 그대로 재사용해요 — 둘은 따로 움직여요.
// v124: 페이지 이동(navigation)은 네트워크를 3.5초까지만 기다려요 — 지하철·불안정한 모바일에서 페이지가 영영 안 열리지 않고,
//      그 안에 응답이 없으면 캐시된 같은 페이지(없으면 경로에 맞는 about/privacy/index)로 바로 보여줘요.
const NAV_TIMEOUT_MS = 3500;
// v125: 같은 출처 정적 파일(캐시 미스)은 9초까지만 기다려요 — 흐린 모바일 회선에서 큰 파일 요청이 영영 매달리지 않게요.
const STATIC_TIMEOUT_MS = 9000;
// v152 (2-4): install 단계 필수 앱 셸도 자산별로 이 상한을 넘기면 AbortController로 끊어요 — 멈춘 요청 하나가 설치를 영영 막지 않게요.
const REQUIRED_TIMEOUT_MS = 8000;
// v125/v152: 활성화 때 2.5초 상한에 걸려 옛 사전으로 폴백된 언어 사전은 클레임 뒤 백그라운드에서 한 번 더 받아요(요청당 8초·전체 9초 상한).
//   v152 (2-2): 이 재시도와 아래 선택 자산 백필은 activate의 waitUntil과 분리해 활성화 완료를 붙잡지 않아요.
const DICT_RETRY_TIMEOUT_MS = 8000;
const DICT_RETRY_WAIT_MS = 9000;
// v127: 활성화 뒤 선택 자산 이어받기 상한(8초 → 12초)과 우선 순서 — 근거·개인정보 문서(about.html·privacy.html)를 먼저 받고
//       운동 일러스트(webp)는 그 뒤에 이어받아요. 느린 모바일 회선에서도 두 문서가 장식용 이미지에 밀리지 않게요.
const OPTIONAL_BACKFILL_WAIT_MS = 12000;
const OPTIONAL_BACKFILL_FIRST = ['./about.html', './privacy.html'];
// v130: 구 캐시에서 새 캐시로 이어받을 문서(소개·개인정보) — v126에서 OPTIONAL로 내려간 뒤 구 캐시 삭제 때 함께 사라지던 문제를 막아요 (SW-1)
const MIGRATE_DOCS = ['./about.html', './privacy.html'];
// v130: 외부 웹폰트 요청 상한 — 멈춘 폰트 요청을 영영 기다리지 않고 대체 글꼴로 넘어가요 (SW-5)
const FONT_TIMEOUT_MS = 7000;
// 필수 앱 셸: 하나라도 캐시에 들어오지 못하면 설치를 실패시켜 기존 정상 캐시와 구 워커를 그대로 둬요.
const REQUIRED_ASSETS = [
  // v204: 루트 './' 는 './index.html'과 같은 1.88MB 응답을 한 벌 더 쌓던 중복이라 뺐어요 — 오프라인 '/Pecan/' 이동은 navShellFor()가 './index.html' 셸로 받아요
  './index.html',
  // v126: about.html(155KB)·privacy.html(43KB)은 첫 설치를 가볍게 하려고 OPTIONAL_ASSETS로 내렸어요 — activate가 백그라운드에서 이어받아 오프라인 열람은 그대로예요
  './manifest.json',
  './icon-32.png',
  './icon-64.png',
  './icon-180.png',
  './icon-192.png',
  './icon-256.png',
  './icon-512.png'
  // v118: og-clear.png(235KB)는 SNS 미리보기용이라 앱 셸 프리캐시에서 빼요 (첫 설치 가벼움)
];
// 선택 자산(소개·개인정보 문서, 운동 일러스트 등): 실패해도 설치는 계속하되, 가능한 것은 모두 캐시해요.
const OPTIONAL_ASSETS = [
  // v204: robots.txt·sitemap.xml 은 크롤러용 파일이라 앱이 오프라인에서 쓸 일이 없어 프리캐시에서 뺐어요(설치 요청 2개↓)
  // v126: v125까지 REQUIRE였던 소개·개인정보 문서 — 첫 설치는 가볍게, 오프라인 열람은 activate 이어받기로 유지
  './about.html',
  './privacy.html',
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
// v127: 오프라인·타임아웃 내비게이션 폴백이 돌려줄 캐시 셸을 정해요 — 앱 범위 안의 알려진 페이지 경로만(null이면 폴백하지 않아요).
//   범위 루트('' 또는 'index'/'index.html') → index.html, 'about'/'about.html' → about.html, 'privacy'/'privacy.html' → privacy.html
//   확장자 없는 주소(./about, ./privacy)와 쿼리 실행 주소(./?ch=…)는 경로만 보므로 그대로 알려진 경로로 풀려요.
function navShellFor(pathname) {
  try {
    const pth = String(pathname || '').toLowerCase();
    const base = new URL('./', self.location.href).pathname.toLowerCase();
    const roots = [base];
    if (base.length > 1 && base.charAt(base.length - 1) === '/') roots.push(base.slice(0, -1));
    let tail = null;
    for (const r of roots) {
      const pre = r.charAt(r.length - 1) === '/' ? r : r + '/';
      if (pth === r) { tail = ''; break; }
      if (pth.indexOf(pre) === 0) { tail = pth.slice(pre.length); break; }
    }
    if (tail === null) return null;
    if (tail === '' || tail === 'index' || tail === 'index.html') return './index.html';
    if (/^about(\.html)?$/.test(tail)) return './about.html';
    if (/^privacy(\.html)?$/.test(tail)) return './privacy.html';
    return null;
  } catch (e) { return null; }
}

// v151: 런타임 캐시 조회는 항상 현재 CACHE_NAME으로만 열어요 — 부분 이관으로 남은 구 캐시가
//       같은 주소의 옛 응답으로 현재 버전을 가리지 않게 해요 (구 캐시 보존 정책은 그대로).
async function cacheMatchCurrent(req, opts) {
  try { const cache = await caches.open(CACHE_NAME); return await cache.match(req, opts); } catch (e) { return undefined; }
}

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    try {
      // v152 (2-4): cache.addAll은 상한이 없어 멈춘 요청 하나가 설치를 영영 붙잡아요 → 자산별 AbortController + REQUIRED_TIMEOUT_MS(8초) 상한.
      //   하나라도 실패·시간 초과면 아래 catch에서 반쪽 캐시를 지우고 reject → 설치 실패(기존 정상 캐시·구 워커 유지). 거짓 성공 없음.
      const fetchRequired = (url) => new Promise((resolve, reject) => {
        let ac = null;
        try { ac = new AbortController(); } catch (e) { ac = null; }
        let settled = false, tm = null;
        const finish = (ok, val) => {
          if (settled) return;
          settled = true;
          if (tm) { clearTimeout(tm); tm = null; }
          if (ok) resolve(val); else reject(val);
        };
        tm = setTimeout(() => {
          try { if (ac) ac.abort(); } catch (e) {}
          finish(false, new Error('required asset timeout: ' + url));
        }, REQUIRED_TIMEOUT_MS);
        try {
          const p = fetch(url, ac ? { signal: ac.signal } : undefined);
          p.then((res) => {
            if (!res || !res.ok) { finish(false, new Error('required asset failed: ' + url)); return; }
            finish(true, res);
          }, (err) => { finish(false, err || new Error('required asset failed: ' + url)); });
        } catch (e) { finish(false, e); }
      });
      const responses = await Promise.all(REQUIRED_ASSETS.map((url) => fetchRequired(url)));
      for (let i = 0; i < REQUIRED_ASSETS.length; i++) await cache.put(REQUIRED_ASSETS[i], responses[i]);
    } catch (e) {
      // 반쪽 캐시를 남기지 않아요
      try { await caches.delete(CACHE_NAME); } catch (e2) {}
      throw e;
    }
    // 선택 자산은 개별 실패를 허용. v111: 한 자산이 오래 걸려도 새 워커 활성화를 3.5초 이상 막지 않아요
    const optAdds = Promise.all(OPTIONAL_ASSETS.map((url) => cache.add(url).catch(() => {})));
    await Promise.race([optAdds, new Promise((resolve) => setTimeout(resolve, 3500))]);
    await self.skipWaiting();
  })());
});

// v152 (2-2): 클레임 뒤 백그라운드 작업(사전 재시도·선택 자산 백필) — activate 이벤트의 waitUntil과 분리했어요.
//   activate는 필수 자산 검증·이관·clients.claim()까지만 붙잡고, 이 작업은 타이머로 따로 시작해요.
//   워커가 잠들기 전 다음 fetch/message 이벤트가 오면 거기서 waitUntil로 이어서 마저 해요(멱등).
let __postActivate = { dictRetry: [], needBackfill: false, running: null };

function postActivatePending() {
  return __postActivate.dictRetry.length > 0 || !!__postActivate.needBackfill;
}

function schedulePostActivate(dictRetry, needBackfill) {
  try {
    if (dictRetry && dictRetry.length) {
      for (const nu of dictRetry) { if (__postActivate.dictRetry.indexOf(nu) < 0) __postActivate.dictRetry.push(nu); }
    }
    if (needBackfill) __postActivate.needBackfill = true;
    if (!postActivatePending() || __postActivate.running) return;
    setTimeout(() => { try { runPostActivate(); } catch (e) {} }, 0);
  } catch (e) {}
}

function runPostActivate() {
  if (__postActivate.running) return __postActivate.running;
  const p = (async () => {
    if (__postActivate.dictRetry.length) {
      const list = __postActivate.dictRetry.splice(0);
      try {
        const cache = await caches.open(CACHE_NAME);
        const retryOne = async (nu) => {
          let ac = null;
          try { ac = new AbortController(); } catch (e) { ac = null; }
          let tm = null;
          try {
            const netP = fetch(nu, ac ? { cache: 'no-store', signal: ac.signal } : { cache: 'no-store' });
            const guarded = netP.then((res) => ({ res: res }), () => ({ res: null }));
            const timeoutP = new Promise((resolve) => { tm = setTimeout(() => resolve({ timeout: true }), DICT_RETRY_TIMEOUT_MS); });
            const winner = await Promise.race([guarded, timeoutP]);
            if (tm) { clearTimeout(tm); tm = null; }
            if (winner && winner.res) {
              // 200 OK 일 때만 캐시를 덮어써요 — 실패 응답·오프라인은 옛 사전 유지
              if (winner.res.ok) await cache.put(nu, winner.res);
            } else if (winner && winner.timeout && ac) { try { ac.abort(); } catch (e) {} }
          } catch (e) {
            if (tm) { clearTimeout(tm); tm = null; }
          }
        };
        await Promise.race([
          Promise.all(list.map(retryOne)),
          new Promise((resolve) => setTimeout(resolve, DICT_RETRY_WAIT_MS))
        ]);
      } catch (e) {}
    }
    if (__postActivate.needBackfill) {
      __postActivate.needBackfill = false;
      try {
        const cache = await caches.open(CACHE_NAME);
        const missing = [];
        for (const url of OPTIONAL_ASSETS) {
          const hit = await cache.match(url).catch(() => null);
          if (!hit) missing.push(url);
        }
        if (missing.length) {
          const first = missing.filter((url) => OPTIONAL_BACKFILL_FIRST.indexOf(url) >= 0);
          const rest = missing.filter((url) => OPTIONAL_BACKFILL_FIRST.indexOf(url) < 0);
          await Promise.race([
            (async () => {
              if (first.length) await Promise.all(first.map((url) => cache.add(url).catch(() => {})));
              if (rest.length) await Promise.all(rest.map((url) => cache.add(url).catch(() => {})));
            })(),
            new Promise((resolve) => setTimeout(resolve, OPTIONAL_BACKFILL_WAIT_MS))
          ]);
        }
      } catch (e) {}
    }
  })().catch(() => {}).then(() => {
    __postActivate.running = null;
    if (postActivatePending()) return runPostActivate();
  });
  __postActivate.running = p;
  return p;
}

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    let full = false;
    // v125: 2.5초 상한 안에 새 내용을 못 받아 옛 사전으로 폴백된 사전 주소들 — 클레임 뒤 백그라운드에서 1회 재시도해요
    const dictRetry = [];
    try {
      const cache = await caches.open(CACHE_NAME);
      // v106: 개수만 세지 않고 필수 자산이 하나도 빠짐없이 실제로 들어 있는지 확인해요
      const have = await Promise.all(REQUIRED_ASSETS.map((url) => cache.match(url).then((r) => !!r).catch(() => false)));
      full = have.every(Boolean);
    } catch (e) { full = false; }
    // 새 캐시가 필수 자산을 모두 갖췄을 때만 구 캐시를 정리해요
    if (full) {
      const names = await caches.keys();
      // v111: 이 앱의 캐시(mindgarden-*)만 정리해요 — 같은 출처의 다른 프로젝트 캐시는 건드리지 않아요 (C-3)
      // v152 (2-3): 이관 사본을 고를 때 버전이 높은(최신) 구 캐시가 먼저 오도록 이름의 vNNN 숫자 내림차순으로 정렬해요.
      //   같은 버전이 아니거나 이름 규칙 밖이면 caches.keys() 순서를 유지해요.
      const olds = names.filter((k) => k !== CACHE_NAME && k.indexOf('mindgarden-') === 0)
        .map((k, idx) => {
          let ver = -1;
          const m = /^mindgarden-v(\d+)$/.exec(k);
          if (m) ver = Number(m[1]);
          return { k: k, idx: idx, ver: ver };
        })
        .sort((a, b) => (b.ver - a.ver) || (a.idx - b.idx))
        .map((x) => x.k);
      // v116: 사전 분리 — 구 캐시에 이미 받아 둔 i18n/*.js 는 새 캐시로 이관(버전 업 직후 오프라인에서도 사용 언어 유지)
      // v130 SW-1: 구 캐시에서 about.html·privacy.html(근거·개인정보 문서)도 함께 이어받아요 — 새 설치 뒤 12초 백필이 끝나기 전에 구 캐시를 지워버리면
      //            오프라인에서 두 문서가 사라지던 문제를 막아요. 옮겨 담을 항목(i18n·문서)이 새 캐시에 모두 들어간 것을 확인한 구 캐시만 지우고,
      //            하나라도 빠진 구 캐시는 남겨 둬요(다음 활성화·백필에서 다시 시도).
      try {
        const nc = await caches.open(CACHE_NAME);
        // v123: 사전 이관을 Promise.all로 병렬화 — 캐시된 언어가 여럿이어도 2.5초 상한(공유 deadline)이 전체에 한 번만 걸려요
        //       (v121~v122는 언어마다 2.5초씩 순차라 8개 언어면 최대 20초까지 활성화가 늦어졌어요)
        const deadline = new Promise((resolve) => setTimeout(() => resolve(null), 2500));
        const groups = [];
        const dictJobs = new Map(); // lang -> { nu, cands: [{ oc, r }] }  (cands는 최신 캐시 순)
        const docJobs = new Map();  // docRel -> { dnu, cands: [{ oc, r }] }
        for (const k of olds) {
          const oc = await caches.open(k);
          const reqs = await oc.keys();
          const g = { k: k, expect: [] };
          for (const r of reqs) {
            let pth = '';
            try { pth = new URL(r.url).pathname; } catch (e) { pth = ''; }
            const dm = pth.match(/\/i18n\/([a-z]{2})\.js$/);
            if (dm) {
              let nu = r.url;
              try {
                const uu = new URL(r.url);
                // v204: 이관 대상은 항상 현재 __i18nV 값(현재 ?v=176) 하나예요 — 구 캐시에 어떤 ?v= 사본이 있어도 이 주소 하나로 옮겨 담아요(사전 이관 이력은 v119~v199 주석 대신 상단 헤더 참고).
                if (dm) { uu.search = '?v=176'; nu = uu.href; }
              } catch (e2) {}
              g.expect.push(nu);
              if (!dictJobs.has(dm[1])) dictJobs.set(dm[1], { nu: nu, cands: [] });
              dictJobs.get(dm[1]).cands.push({ oc: oc, r: r });
              continue;
            }
            // v130 SW-1: about.html·privacy.html — 새 캐시에 아직 없을 때만 네트워크 우선(공유 2.5초 상한, 실패·오프라인이면 구 캐시 사본)으로 이어받아요
            let docRel = '';
            for (const d of MIGRATE_DOCS) { const suf = d.slice(1).toLowerCase(); if (pth.toLowerCase().slice(-suf.length) === suf) { docRel = d; break; } }
            if (!docRel) continue;
            const dnu = new URL(docRel, self.location.href).href;
            g.expect.push(dnu);
            if (!docJobs.has(docRel)) docJobs.set(docRel, { dnu: dnu, cands: [] });
            docJobs.get(docRel).cands.push({ oc: oc, r: r });
          }
          groups.push(g);
        }
        // v152 (2-3): 구 캐시가 여러 개여도 같은 새 주소(?v=159 사전·문서)에는 작업을 딱 하나만 만들어요.
        //   · 새 사전: 네트워크에서 새 사본을 먼저 받고(공유 2.5초 상한) 성공 시에만 기록 → 실패·오프라인이면 dictRetry 목록에 넣고,
        //     새 캐시에 이미 있으면 덮어쓰지 않고, 없을 때만 "버전이 가장 높은(최신) 구 캐시"의 사본 하나를 담아요(병렬 put 경합 없음).
        //   · 문서(about/privacy): 새 캐시에 없을 때만 네트워크 우선, 실패 시 최신 구 캐시 사본 하나를 담아요.
        const jobs = [];
        dictJobs.forEach((job) => {
          jobs.push((async () => {
            try {
              let fresh = null;
              try {
                fresh = await Promise.race([fetch(job.nu, { cache: 'no-store' }), deadline]);
                if (!fresh || !fresh.ok) fresh = null;
              } catch (e3) { fresh = null; }
              if (fresh) { await nc.put(job.nu, fresh); return; }
              dictRetry.push(job.nu);
              let have = null;
              try { have = await nc.match(job.nu); } catch (e4) { have = null; }
              if (have) return;
              for (const c of job.cands) {
                let hit = null;
                try { hit = await c.oc.match(c.r); } catch (e5) { hit = null; }
                if (hit) { await nc.put(job.nu, hit); return; }
              }
            } catch (e6) {}
          })());
        });
        docJobs.forEach((job) => {
          jobs.push((async () => {
            try {
              let have = null;
              try { have = await nc.match(job.dnu); } catch (e) { have = null; }
              if (have) return;
              let res = null;
              try {
                const fresh = await Promise.race([fetch(job.dnu, { cache: 'no-store' }), deadline]);
                if (fresh && fresh.ok) res = fresh;
              } catch (e) { res = null; }
              if (!res) {
                for (const c of job.cands) {
                  let hit = null;
                  try { hit = await c.oc.match(c.r); } catch (e) { hit = null; }
                  if (hit) { res = hit; break; }
                }
              }
              if (res) await nc.put(job.dnu, res);
            } catch (e) {}
          })());
        });
        await Promise.all(jobs);
        // v130 SW-1: 이관 확인 — 이 구 캐시에서 옮겨 담기로 한 항목이 하나라도 새 캐시에 없으면 그 구 캐시는 지우지 않아요
        for (const g of groups) {
          let migrated = true;
          for (const nu of g.expect) {
            let ok = false;
            try { ok = !!(await nc.match(nu)); } catch (e8) { ok = false; }
            if (!ok) { migrated = false; break; }
          }
          if (migrated) { try { await caches.delete(g.k); } catch (e9) {} }
        }
      } catch (e) {}
    }
    await self.clients.claim();
    // v152 (2-2): 사전 재시도(최대 9초)·선택 자산 백필(최대 12초)은 여기서 activate의 waitUntil을 붙잡지 않고 백그라운드로 넘겨요
    schedulePostActivate(dictRetry, full);
  })());
});

// v116: 활성 언어 사전을 페이지가 알려 주면 캐시에 담아 둬요(첫 방문은 SW가 페이지를 제어하지 않아 런타임 캐시를 못 거침)
self.addEventListener('message', (event) => {
  // v152 (2-2): 백그라운드 작업이 남아 있으면 다음 메시지 이벤트에서 이어서 마무리해요(멱등)
  if (postActivatePending()) { try { event.waitUntil(runPostActivate()); } catch (e) {} }
  const data = event.data || {};
  if (data.type !== 'cache-locale' || typeof data.url !== 'string') return;
  let u;
  try {
    u = new URL(data.url, self.location.href);
    if (u.origin !== self.location.origin || !/\/i18n\/[a-z]{2}\.js$/.test(u.pathname)) return;
  } catch (e) { return; }
  const url = data.url;
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      cache.match(url).then((hit) => hit || cache.add(url).catch(() => {}))
    ).catch(() => {})
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  // v152 (2-2): 활성화 직후 백그라운드 작업이 남아 있으면 다음 fetch 이벤트에서 이어서 마무리해요(응답을 막지 않아요)
  if (postActivatePending()) { try { event.waitUntil(runPostActivate()); } catch (e) {} }
  let url;
  try { url = new URL(req.url); } catch (e) { return; }

  // 1) 페이지 이동: 네트워크 우선 → (v124) NAV_TIMEOUT_MS(3.5초) 넘게 응답이 없으면 AbortController로 끊고 캐시된 페이지로
  //    → 오프라인이면 캐시된 페이지 → 요청 경로에 맞는 셸(about.html / privacy.html / index.html) → Response.error()
  if (req.mode === 'navigate') {
    event.respondWith((async () => {
      const fallback = async () => {
        try {
          const hit = await cacheMatchCurrent(req, { ignoreSearch: true });
          if (hit) return hit;
          // v124: 캐시에 같은 주소가 없으면(예: ./about 처럼 확장자 없는 주소) 요청 경로에 맞는 페이지를 돌려줘요
          // v127: 셸 폴백은 알려진 앱 경로만 — 앱 범위(/Pecan/)의 빈 경로·index(.html)·about(.html)·privacy(.html)만 캐시 셸로 돌려주고,
          //       모르는 경로(예: /Pecan/nonexistent.html)는 index.html로 속이지 않고 Response.error()로 끝내요.
          //       ?ch=… 같은 쿼리 실행 주소는 위 ignoreSearch 캐시 조회에서, 그 캐시가 비었으면 아래 범위 경로 계산에서 index 셸로 이어져요.
          const rel = navShellFor(url.pathname || '');
          if (!rel) return Response.error();
          const shell = await cacheMatchCurrent(rel);
          if (shell) return shell;
          // v130 SW-3: about.html·privacy.html 셸이 캐시에 없으면 index.html로 속이지 않고 오류로 끝내요 (근거·개인정보 문서 요청에 홈 앱을 보여주지 않게)
          if (rel !== './index.html') return Response.error();
          const idx = await cacheMatchCurrent('./index.html');
          return idx || Response.error();
        } catch (e) { return Response.error(); }
      };
      let ac = null;
      try { ac = new AbortController(); } catch (e) { ac = null; }
      let timer = null;
      try {
        const netP = fetch(req, ac ? { signal: ac.signal } : undefined);
        // v124: 느린·끊긴 연결에서 무한 대기하지 않도록 네트워크와 타임아웃을 경기시켜요
        const guarded = netP.then((res) => ({ res: res }), () => ({ res: null }));
        const timeoutP = new Promise((resolve) => { timer = setTimeout(() => resolve({ timeout: true }), NAV_TIMEOUT_MS); });
        const winner = await Promise.race([guarded, timeoutP]);
        if (timer) { clearTimeout(timer); timer = null; }
        if (winner && winner.res) {
          const res = winner.res;
          // v106: 쿼리 문자열이 붙은 주소(?utm= 등)는 캐시에 쌓지 않아요 — 오프라인에선 아래 ignoreSearch로 원래 페이지를 찾아요
          // v111: HTML 응답만 캐시 (캡티브 포털 등의 페이지가 앱 셸 캐시를 덮지 않도록) (O-11)
          if (res.ok && !url.search && /text\/html/i.test(res.headers.get('content-type') || '')) {
            // v204: 앱 셸 HTML은 navShellFor()가 아는 세 문서 주소로 정규화해 저장해요 —
            //   '/Pecan/'·'/Pecan/index.html'·'/Pecan/about'이 같은 문서를 두 벌로 쌓지 않게 하고, 오프라인에서 쓸 수 없는 모르는 경로는 저장하지 않아요.
            const putRel = navShellFor(url.pathname || '');
            if (putRel) {
              const copy = res.clone();
              const putP = caches.open(CACHE_NAME).then((cache) => cache.put(putRel, copy)).catch(() => {});
              try { event.waitUntil(putP); } catch (e) {}
            }
          }
          return res;
        }
        // 타임아웃이 먼저 끝났으면 아직 붙잡고 있는 요청을 끊어요 (늦게 온 응답은 버려요)
        if (winner && winner.timeout && ac) { try { ac.abort(); } catch (e) {} }
      } catch (e) {
        if (timer) { clearTimeout(timer); timer = null; }
      }
      return fallback();
    })());
    return;
  }

  // 2) 같은 출처 정적 파일(스크립트·아이콘·운동 이미지 등): 캐시 우선 → 없으면 네트워크에서 받아 저장
  //    v125: 캐시 미스 요청은 STATIC_TIMEOUT_MS(9초)까지만 기다려요 — 넘기면 AbortController로 끊고 Response.error()로 끝내요.
  //          쿼리가 붙은 주소는 임시 요청(예: index.html?raw=…)이라 캐시에 쌓지 않아요 — 버전 붙은 사전(i18n/xx.js?v=N)만 예외.
  //    v126: sw.js 자체 요청은 캐시를 읽지도 쓰지도 않아요(항상 네트워크로 전달) — 옛 워커 스크립트가 캐시에서 나오지 않게요.
  if (url.origin === location.origin) {
    event.respondWith((async () => {
      try {
        // v126: sw.js(쿼리 없는 요청 포함)는 CacheStorage를 거치지 않아요 — 브라우저의 워커 업데이트 확인은 fetch 핸들러를 거치지 않지만, 페이지가 ./sw.js를 직접 받을 때도 캐시된 옛 스크립트를 주지 않게요
        const isSwScript = /\/sw\.js$/.test(url.pathname);
        const cached = isSwScript ? undefined : await cacheMatchCurrent(req);
        if (cached) return cached;
        // v125: 버전 쿼리가 붙은 언어 사전만 쿼리 주소로 캐시해요 — 그 밖의 쿼리(?raw=…, ?utm=…)는 받아만 주고 캐시하지 않아요
        const versionedDict = /\/i18n\/[a-z]{2}\.js$/.test(url.pathname) && /^\?v=\d+$/.test(url.search);
        // v126: sw.js는 쿼리 유무와 상관없이 캐시에 저장하지 않아요
        const cacheable = !isSwScript && (!url.search || versionedDict);
        let ac = null;
        try { ac = new AbortController(); } catch (e) { ac = null; }
        let timer = null;
        const netP = fetch(req, ac ? { signal: ac.signal } : undefined);
        const guarded = netP.then((res) => ({ res: res }), () => ({ res: null }));
        const timeoutP = new Promise((resolve) => { timer = setTimeout(() => resolve({ timeout: true }), STATIC_TIMEOUT_MS); });
        const winner = await Promise.race([guarded, timeoutP]);
        if (timer) { clearTimeout(timer); timer = null; }
        if (winner && winner.res) {
          const res = winner.res;
          if (cacheable && res.ok) {
            const copy = res.clone();
            const putP = caches.open(CACHE_NAME).then((cache) => cache.put(req, copy)).catch(() => {});
            try { event.waitUntil(putP); } catch (e) {}
          }
          return res;
        }
        // 상한을 넘겼으면 아직 붙잡고 있는 요청을 끊어요 (늦게 온 응답은 버려요)
        if (winner && winner.timeout && ac) { try { ac.abort(); } catch (e) {} }
      } catch (e) {
        if (timer) { clearTimeout(timer); timer = null; }
      }
      return Response.error();
    })());
    return;
  }

  // 3) 외부 정적 자원(웹폰트)만 캐시 우선으로 처리해요.
  //    v111: Supabase API 같은 다른 교차 출처 GET 응답까지 캐시해 순위표가 기기에서 갱신되지 않던 문제 수정 —
  //    폰트 호스트가 아닌 외부 요청은 event.respondWith를 호출하지 않아 브라우저가 네트워크로 직접 보내요. (BOTH-1)
  if (/^fonts\.(googleapis|gstatic)\.com$/i.test(url.hostname)) { // v116: hostname에는 스킴이 없어 v111정규식이 절대 매칭되지 않던 것 수정
    // v130 SW-5: 외부 웹폰트 요청도 FONT_TIMEOUT_MS(7초) 상한 — 응답이 멈춘 폰트를 영영 기다리지 않고 AbortController로 끊어 Response.error()로 끝내요
    //            (브라우저는 대체 글꼴로 바로 그려요)
    event.respondWith((async () => {
      try {
        const cached = await cacheMatchCurrent(req);
        if (cached) return cached;
        let ac = null;
        try { ac = new AbortController(); } catch (e) { ac = null; }
        let timer = null;
        const netP = fetch(req, ac ? { signal: ac.signal } : undefined);
        const guarded = netP.then((res) => ({ res: res }), () => ({ res: null }));
        const timeoutP = new Promise((resolve) => { timer = setTimeout(() => resolve({ timeout: true }), FONT_TIMEOUT_MS); });
        const winner = await Promise.race([guarded, timeoutP]);
        if (timer) { clearTimeout(timer); timer = null; }
        if (winner && winner.res) {
          const res = winner.res;
          if (res && (res.ok || res.type === 'opaque')) {
            const copy = res.clone();
            const putP = caches.open(CACHE_NAME).then((cache) => cache.put(req, copy)).catch(() => {});
            try { event.waitUntil(putP); } catch (e) {}
          }
          return res;
        }
        // 상한을 넘겼으면 아직 붙잡고 있는 요청을 끊어요
        if (winner && winner.timeout && ac) { try { ac.abort(); } catch (e) {} }
      } catch (e) {}
      return Response.error();
    })());
  }
});
// v204 최종 배포: 캐시 mindgarden-v204(프리캐시 26개 = index·manifest·아이콘 6·about·privacy·운동 webp 16) · 사전 8개 ?v=175 · v183~v192 최종 배포 노트는 git 히스토리로 대신해요
// v205 최종 배포: 캐시 mindgarden-v205(프리캐시 26개 그대로 — v204와 동일 목록) · 사전 8개 ?v=175 그대로 · 입력 위생·손상 저장·연도 경계 날짜·NaN 방어 · 설정 푸터 '피칸 v205'
// v207 최종 배포: 캐시 mindgarden-v207 · 사전 ?v=176 · online 복구·429 대기 · 다크 대비 · 빈 상태 2 · 카드 0일 · pecan 파일명 · 100% 축하
// v206 최종 배포: 캐시 mindgarden-v206(프리캐시 26개 그대로) · 사전 8개 ?v=175 그대로 · 중복 CSS 74블록 제거(−5,427B) · 퇴역 게임 CSS 155규칙+선택자 9개·엔진 제거 · 순위표 타임아웃(헤더+본문)·제출 상한·오프라인·비배열 응답·내 순위 재시도 · 설정 푸터 '피칸 v206'
