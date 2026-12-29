import fs from "node:fs";
import path from "node:path";
import puppeteer from "puppeteer-core";

const OUT_PATH = path.resolve(
  process.cwd(),
  "public/images/cs-slides/stage-6/lecture-21.jpg",
);
const CHROME_PATH =
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";

const HTML = `<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="utf-8" />
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    width: 1600px;
    height: 900px;
    overflow: hidden;
    position: relative;
    background: #FFFFFF;
    color: #17263C;
    font-family: "Noto Sans KR", "Apple SD Gothic Neo", "Pretendard", -apple-system, sans-serif;
  }

  .abs { position: absolute; }
  .pill-stage {
    border-radius: 999px;
    font-size: 12px;
    font-weight: 700;
    color: #FFFFFF;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    height: 24px;
    padding: 0 12px;
  }
  .stage-box {
    border-radius: 10px;
    background: #F1F5F9;
    border: 1.5px solid #CBD5E1;
  }
  .redis-zone {
    border-radius: 12px;
    background: #F0FDFA;
    border: 2.5px solid #0F766E;
  }
  .defense-zone {
    border-radius: 10px;
    background: #FFFFFF;
    border: 1.5px dashed #475569;
  }
  .mini-chip {
    border-radius: 8px;
    background: #FFFFFF;
    border: 1px solid #17263C;
    font-size: 11px;
    font-weight: 700;
    color: #17263C;
    display: flex;
    align-items: center;
    justify-content: center;
    text-align: center;
    line-height: 1.15;
  }
  .card {
    border-radius: 10px;
    background: #FFFFFF;
    border: 1.5px solid #17263C;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    text-align: center;
  }
  .card-blue { border-color: #2563EB; }
  .card-amber { background: #FFF7ED; border: 2.5px solid #B45309; }
  .card-legacy { border: 1.5px dashed #475569; }
  .card-title { font-size: 15px; font-weight: 700; color: #17263C; }
  .card-sub { font-size: 12px; color: #64748B; margin-top: 2px; }

  /* ZSET / Stock Table Cards */
  .store-card {
    border-radius: 10px;
    background: #FFFFFF;
    padding: 8px 12px;
  }
  .store-head { font-size: 15px; font-weight: 700; margin-bottom: 4px; }
  .store-head span { font-size: 11px; font-weight: 400; color: #64748B; }
  .tbl-cols {
    display: grid;
    font-size: 11px;
    color: #64748B;
    margin-bottom: 3px;
  }
  .tbl-row {
    display: grid;
    margin-bottom: 2px;
  }
  .tbl-cell {
    border: 1px solid #94A3B8;
    background: #FFFFFF;
    height: 25px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 12px;
    color: #17263C;
  }

  /* Badges on arrows */
  .num-circle {
    width: 20px; height: 20px;
    border-radius: 999px;
    color: #FFFFFF;
    font-size: 12px; font-weight: 700;
    display: inline-flex; align-items: center; justify-content: center;
  }
  .num-pill {
    height: 20px;
    padding: 0 8px;
    border-radius: 999px;
    color: #FFFFFF;
    font-size: 12px; font-weight: 700;
    display: inline-flex; align-items: center; justify-content: center;
  }
  .lbl-row {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    background: rgba(255,255,255,0.92);
    padding: 1px 4px;
    border-radius: 4px;
  }
  .lbl-main { font-size: 12px; font-weight: 700; color: #17263C; }
  .lbl-sub { font-size: 11px; color: #64748B; font-weight: 400; }

  svg.overlay {
    position: absolute;
    inset: 0;
    width: 1600px;
    height: 900px;
    pointer-events: none;
  }
</style>
</head>
<body>
  <!-- Header -->
  <div class="abs" style="left:40px; top:22px; font-size:26px; font-weight:800; color:#17263C; letter-spacing:-0.02em;">
    명절 기차표 선착순 예매 — 대기열과 3단계 분리
  </div>
  <div class="abs" style="left:40px; top:64px; font-size:16px; color:#475569;">
    수백만 동시 요청을 대기열로 받아 두고, 백엔드가 처리할 수 있는 만큼만 들여보낸다
  </div>

  <!-- Out of Scope -->
  <div class="abs pill-stage" style="left:1060px; top:62px; background:#64748B;">범위 밖</div>
  <div class="abs" style="left:1132px; top:62px; height:24px; display:flex; align-items:center; font-size:14px; color:#17263C;">
    <strong>결제·좌석 번호 지정</strong>은 좌석을 확보한 사용자만 별도 단계에서 처리
  </div>

  <!-- 3 Stage Neutral Containers + Mint Redis Core -->
  <div class="abs stage-box" style="left:300px; top:110px; width:560px; height:160px;"></div>
  <div class="abs pill-stage" style="left:314px; top:122px; background:#2563EB;">1단계</div>
  <div class="abs" style="left:376px; top:122px; height:24px; display:flex; align-items:center; font-size:16px; font-weight:700;">대기열 등록</div>
  <div class="abs" style="left:316px; top:148px; font-size:12px; color:#475569;">접속한 순서대로 대기열에 등록한다</div>

  <div class="abs stage-box" style="left:880px; top:110px; width:680px; height:160px;"></div>
  <div class="abs pill-stage" style="left:894px; top:122px; background:#B45309;">2단계</div>
  <div class="abs" style="left:956px; top:122px; height:24px; display:flex; align-items:center; font-size:16px; font-weight:700;">입장 처리</div>
  <div class="abs" style="left:896px; top:148px; font-size:12px; color:#475569;">처리할 수 있는 만큼만 들여보낸다</div>

  <div class="abs redis-zone" style="left:300px; top:282px; width:1260px; height:246px;"></div>
  <div class="abs pill-stage" style="left:1182px; top:290px; background:#0F766E; font-size:13.5px; height:26px; padding:0 14px;">In-Memory Store</div>
  <div class="abs pill-stage" style="left:1326px; top:290px; background:#FFFFFF; color:#0F766E; border:2px solid #0F766E; font-size:14.5px; height:26px; padding:0 14px;">Redis</div>
  <div class="abs" style="left:1404px; top:290px; height:26px; display:flex; align-items:center; font-size:12px; color:#475569;">1·2·3단계가 함께 참조</div>

  <div class="abs stage-box" style="left:300px; top:540px; width:1260px; height:212px;"></div>
  <div class="abs pill-stage" style="left:314px; top:552px; background:#17263C;">3단계</div>
  <div class="abs" style="left:376px; top:552px; height:24px; display:flex; align-items:center; font-size:16px; font-weight:700;">예매 처리</div>
  <div class="abs" style="left:316px; top:578px; font-size:12px; color:#475569;">좌석은 원자적으로 차감한다</div>

  <!-- Front Defense Strip -->
  <div class="abs defense-zone" style="left:232px; top:110px; width:60px; height:642px;"></div>
  <div class="abs" style="left:232px; top:122px; width:60px; text-align:center; font-size:12px; font-weight:700; line-height:1.25;">앞단<br/>방어선</div>
  <div class="abs mini-chip" style="left:238px; top:392px; width:48px; height:32px;">CDN</div>
  <div class="abs mini-chip" style="left:238px; top:442px; width:48px; height:32px;">WAF</div>
  <div class="abs mini-chip" style="left:238px; top:492px; width:48px; height:40px;">API<br/>GW</div>
  <div class="abs" style="left:232px; top:548px; width:60px; text-align:center; font-size:11px; color:#64748B; line-height:1.25;">매크로·<br/>비정상<br/>요청 차단</div>

  <!-- Users & Browser Mockup -->
  <svg class="abs" style="left:40px; top:98px; width:176px; height:60px;" viewBox="0 0 176 60">
    <!-- Left actor -->
    <circle cx="41" cy="22" r="8" fill="#E2E8F0" stroke="#17263C" stroke-width="1.5"/>
    <path d="M 27 50 C 27 36, 55 36, 55 50 Z" fill="#E2E8F0" stroke="#17263C" stroke-width="1.5"/>
    <!-- Right actor -->
    <circle cx="131" cy="22" r="8" fill="#E2E8F0" stroke="#17263C" stroke-width="1.5"/>
    <path d="M 117 50 C 117 36, 145 36, 145 50 Z" fill="#E2E8F0" stroke="#17263C" stroke-width="1.5"/>
    <!-- Center main actor -->
    <circle cx="85" cy="18" r="10" fill="#FFFFFF" stroke="#17263C" stroke-width="1.6"/>
    <path d="M 67 52 C 67 34, 103 34, 103 52 Z" fill="#FFFFFF" stroke="#17263C" stroke-width="1.6"/>
  </svg>
  <div class="abs" style="left:30px; top:162px; width:210px; text-align:center; font-size:14px;">
    <strong>사용자</strong> <span style="font-size:12px; color:#64748B;">수백만 명 동시 접속</span>
  </div>

  <!-- Browser Card -->
  <div class="abs" style="left:40px; top:192px; width:176px; height:100px; border-radius:8px; background:#FFFFFF; border:1.5px solid #17263C; overflow:hidden;">
    <div style="height:22px; border-bottom:1px solid #17263C; display:flex; align-items:center; padding:0 8px; gap:4px;">
      <span style="width:8px; height:8px; border-radius:999px; background:#F87171;"></span>
      <span style="width:8px; height:8px; border-radius:999px; background:#FBBF24;"></span>
      <span style="width:8px; height:8px; border-radius:999px; background:#34D399;"></span>
      <span style="margin-left:6px; flex:1; height:14px; border-radius:999px; background:#F8FAFC; border:1px solid #94A3B8; font-size:9px; color:#64748B; display:flex; align-items:center; justify-content:center;">예매 사이트</span>
    </div>
    <div style="height:76px; display:flex; flex-direction:column; align-items:center; justify-content:center; line-height:1.25;">
      <span style="font-size:12px; color:#64748B;">나의 대기 순번</span>
      <span style="font-size:20px; font-weight:800; color:#2563EB;">12,530번</span>
      <span style="font-size:12px; color:#64748B;">웹 브라우저</span>
    </div>
  </div>

  <!-- Stacked Queue API -->
  <div class="abs card card-blue" style="left:392px; top:184px; width:160px; height:52px;"></div>
  <div class="abs card card-blue" style="left:386px; top:190px; width:160px; height:52px;"></div>
  <div class="abs card card-blue" style="left:380px; top:196px; width:160px; height:52px;">
    <div class="card-title">대기열 API</div>
    <div class="card-sub">무상태 · 수평 확장</div>
  </div>

  <!-- Scheduler -->
  <div class="abs card card-amber" style="left:900px; top:170px; width:236px; height:60px; align-items:flex-start; padding-left:56px; text-align:left;">
    <div class="abs" style="left:14px; top:12px; width:32px; height:32px; border-radius:999px; background:#FFFFFF; border:2.5px solid #B45309;">
      <div class="abs" style="left:13px; top:5px; width:2.5px; height:10px; background:#B45309;"></div>
      <div class="abs" style="left:13px; top:13px; width:8px; height:2.5px; background:#B45309;"></div>
    </div>
    <div class="card-title">입장 스케줄러</div>
    <div class="card-sub">1초마다 먼저 온 N명 입장</div>
  </div>

  <!-- Redis 3 Concrete Store Cards -->
  <div class="abs store-card" style="left:330px; top:324px; width:240px; height:150px; background:#EFF6FF; border:3.5px solid #2563EB;">
    <div class="store-head" style="color:#2563EB;">대기열 <span>(ZSET)</span></div>
    <div class="tbl-cols" style="grid-template-columns:140px 76px;"><div>score (진입 시각)</div><div>member</div></div>
    <div class="tbl-row" style="grid-template-columns:140px 76px;"><div class="tbl-cell">10:00:00.012</div><div class="tbl-cell">a1f3…</div></div>
    <div class="tbl-row" style="grid-template-columns:140px 76px;"><div class="tbl-cell">10:00:00.015</div><div class="tbl-cell">7c2e…</div></div>
    <div class="tbl-row" style="grid-template-columns:140px 76px;"><div class="tbl-cell">…</div><div class="tbl-cell">…</div></div>
  </div>
  <div class="abs" style="left:330px; top:480px; font-size:11px; color:#64748B;">score = 진입 시각</div>

  <div class="abs store-card" style="left:775px; top:324px; width:240px; height:150px; background:#FFFFFF; border:2.5px solid #B45309;">
    <div class="store-head" style="color:#B45309; font-size:13px;">입장 목록 <span>(Active User · ZSET)</span></div>
    <div class="tbl-cols" style="grid-template-columns:140px 76px;"><div>score (만료 시각)</div><div>member</div></div>
    <div class="tbl-row" style="grid-template-columns:140px 76px;"><div class="tbl-cell">10:03:00.012</div><div class="tbl-cell">a1f3…</div></div>
    <div class="tbl-row" style="grid-template-columns:140px 76px;"><div class="tbl-cell">10:03:00.015</div><div class="tbl-cell">7c2e…</div></div>
    <div class="tbl-row" style="grid-template-columns:140px 76px;"><div class="tbl-cell">…</div><div class="tbl-cell">…</div></div>
  </div>
  <div class="abs" style="left:1028px; top:400px; font-size:11px; color:#64748B; line-height:1.35;">
    score = 입장 시각 + 3분(예시)<br/>지난 항목은 주기적으로<br/>삭제 (ZREMRANGEBYSCORE)
  </div>

  <div class="abs store-card" style="left:1220px; top:324px; width:310px; height:150px; background:#FFFFFF; border:2.5px solid #17263C;">
    <div class="store-head" style="color:#17263C; font-size:13.5px;">잔여 좌석 수 <span>(열차별 String 키)</span></div>
    <div class="tbl-cols" style="grid-template-columns:210px 76px;"><div>운행일 · 출발 · 열차</div><div>잔여</div></div>
    <div class="tbl-row" style="grid-template-columns:210px 76px;"><div class="tbl-cell">02/05 06:00 KTX-101</div><div class="tbl-cell" style="font-weight:700;">37</div></div>
    <div class="tbl-row" style="grid-template-columns:210px 76px;"><div class="tbl-cell">02/05 06:30 KTX-103</div><div class="tbl-cell" style="font-weight:700;">0</div></div>
    <div class="tbl-row" style="grid-template-columns:210px 76px;"><div class="tbl-cell">…</div><div class="tbl-cell" style="font-weight:700;">…</div></div>
  </div>
  <div class="abs" style="left:1300px; top:480px; font-size:11px; color:#64748B;">구간별 좌석 배분은 생략</div>

  <!-- Stage 3 Cards -->
  <div class="abs card card-legacy" style="left:420px; top:606px; width:150px; height:60px;">
    <div class="card-title">로그인</div>
    <div class="card-sub">기존 인증 서버</div>
  </div>
  <div class="abs" style="left:578px; top:610px; font-size:11px; color:#64748B; line-height:1.3;">입장한 사용자만<br/>로그인한다</div>

  <div class="abs card" style="left:702px; top:628px; width:200px; height:64px;"></div>
  <div class="abs card" style="left:696px; top:634px; width:200px; height:64px;"></div>
  <div class="abs card" style="left:690px; top:640px; width:200px; height:64px;">
    <div class="card-title">예매 API</div>
    <div class="card-sub">로그인 세션 · 입장 토큰 확인</div>
  </div>

  <div class="abs card" style="left:980px; top:640px; width:160px; height:64px;">
    <div class="card-title">MQ</div>
    <div class="card-sub">예매 성공 이벤트</div>
  </div>

  <div class="abs card" style="left:1200px; top:640px; width:150px; height:64px;">
    <div class="card-title">Worker</div>
    <div class="card-sub">자기 속도로 이벤트 소비</div>
  </div>

  <!-- RDB Cylinder -->
  <svg class="abs" style="left:1440px; top:632px; width:100px; height:80px;" viewBox="0 0 100 80">
    <path d="M 1 14 C 1 4, 99 4, 99 14 L 99 66 C 99 76, 1 76, 1 66 Z" fill="#FFFFFF" stroke="#17263C" stroke-width="1.5"/>
    <ellipse cx="50" cy="14" rx="49" ry="10" fill="#FFFFFF" stroke="#17263C" stroke-width="1.5"/>
    <text x="50" y="47" text-anchor="middle" font-size="15" font-weight="700" fill="#17263C">RDB</text>
    <text x="50" y="63" text-anchor="middle" font-size="12" fill="#64748B">예매 기록</text>
  </svg>

  <!-- Lua Atomic Callout Box -->
  <div class="abs" style="left:1278px; top:544px; width:262px; height:74px; border-radius:8px; background:#FFFFFF; border:2px solid #17263C; overflow:hidden;">
    <div style="height:20px; background:#17263C; color:#FFFFFF; font-size:12px; font-weight:700; display:flex; align-items:center; justify-content:center;">
      원자적 실행 (Lua 스크립트)
    </div>
    <div style="padding:4px 10px; font-size:12px; color:#17263C; line-height:1.35;">
      1. 잔여 좌석 읽기 <span style="font-size:11px; color:#64748B;">(GET)</span><br/>
      2. 잔여 ≥ 요청이면 차감 <span style="font-size:11px; color:#64748B;">(DECRBY)</span><br/>
      <strong>→ 실행 중엔 다른 요청이 끼어들 수 없다</strong>
    </div>
  </div>

  <!-- SVG Arrows (Exact Traffic Decay & Arc Jump) -->
  <svg class="overlay" viewBox="0 0 1600 900">
    <defs>
      <marker id="arr-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="4.5" markerHeight="4.5" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563EB" />
      </marker>
      <marker id="arr-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="4.5" markerHeight="4.5" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#B45309" />
      </marker>
      <marker id="arr-ink" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="4.5" markerHeight="4.5" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#17263C" />
      </marker>
    </defs>

    <!-- 1: Browser -> Queue API (thick 8px) -->
    <line x1="216" y1="214" x2="372" y2="214" stroke="#2563EB" stroke-width="8" marker-end="url(#arr-blue)" />
    <!-- 2: Queue API -> ZSET (thick 8px) -->
    <line x1="462" y1="248" x2="462" y2="316" stroke="#2563EB" stroke-width="8" marker-end="url(#arr-blue)" />
    <!-- 3: Browser <-> Queue API polling (1.5px dashed) -->
    <line x1="222" y1="236" x2="374" y2="236" stroke="#2563EB" stroke-width="1.5" stroke-dasharray="5 4" marker-start="url(#arr-blue)" marker-end="url(#arr-blue)" />
    <!-- 3-a: Queue API -> Active User (1.5px dashed) -->
    <path d="M 540 246 L 850 246 L 850 318" fill="none" stroke="#2563EB" stroke-width="1.5" stroke-dasharray="5 4" marker-end="url(#arr-blue)" />

    <!-- S1: Scheduler -> waiting_queue (4px amber) -->
    <path d="M 900 200 L 640 200 L 640 387 L 578 387" fill="none" stroke="#B45309" stroke-width="4" marker-end="url(#arr-amber)" />
    <!-- S2: Scheduler -> Active User (4px amber) -->
    <line x1="947" y1="230" x2="947" y2="318" stroke="#B45309" stroke-width="4" marker-end="url(#arr-amber)" />

    <!-- 4: Browser -> Legacy Login (4px ink) -->
    <path d="M 65 292 L 65 636 L 414 636" fill="none" stroke="#17263C" stroke-width="4" marker-end="url(#arr-ink)" />
    <!-- 5: Browser -> Booking API (4px ink) -->
    <path d="M 49 292 L 49 694 L 684 694" fill="none" stroke="#17263C" stroke-width="4" marker-end="url(#arr-ink)" />
    <!-- 5-a: Booking API -> Active User (1.5px dashed ink) -->
    <path d="M 750 640 L 750 560 L 835 560 L 835 480" fill="none" stroke="#17263C" stroke-width="1.5" stroke-dasharray="5 4" marker-end="url(#arr-ink)" />
    <!-- 5-b: Booking API -> Stock String (4px ink) -->
    <path d="M 840 640 L 840 596 L 1266 596 L 1266 480" fill="none" stroke="#17263C" stroke-width="4" marker-end="url(#arr-ink)" />

    <!-- 6: Booking -> MQ -> Worker -> RDB (2px ink) -->
    <line x1="890" y1="672" x2="974" y2="672" stroke="#17263C" stroke-width="2" marker-end="url(#arr-ink)" />
    <line x1="1140" y1="672" x2="1194" y2="672" stroke="#17263C" stroke-width="2" marker-end="url(#arr-ink)" />
    <line x1="1350" y1="672" x2="1434" y2="672" stroke="#17263C" stroke-width="2" marker-end="url(#arr-ink)" />
  </svg>

  <!-- Step Badges & Labels -->
  <div class="abs lbl-row" style="left:224px; top:190px;">
    <span class="num-circle" style="background:#2563EB;">1</span>
    <span class="lbl-main">예매 사이트 접속</span>
  </div>
  <div class="abs lbl-row" style="left:472px; top:292px;">
    <span class="num-circle" style="background:#2563EB;">2</span>
    <span class="lbl-main">대기열 등록 <span class="lbl-sub">(ZADD NX)</span></span>
  </div>
  <div class="abs lbl-row" style="left:224px; top:250px;">
    <span class="num-circle" style="background:#2563EB;">3</span>
    <span class="lbl-main">순번 조회 폴링 <span class="lbl-sub">(ZRANK)</span></span>
  </div>
  <div class="abs lbl-row" style="left:646px; top:250px;">
    <span class="num-pill" style="background:#2563EB;">3-a</span>
    <span class="lbl-main">입장 확인·토큰 발급 <span class="lbl-sub">(ZSCORE)</span></span>
  </div>

  <div class="abs lbl-row" style="left:654px; top:152px; align-items:flex-start;">
    <span class="num-pill" style="background:#B45309;">S1</span>
    <div style="line-height:1.25;">
      <div class="lbl-main">입장 대상 꺼내기 <span class="lbl-sub">(ZPOPMIN N)</span></div>
      <div class="lbl-sub">먼저 온 N명 · 초당 60~100명(예)</div>
    </div>
  </div>
  <div class="abs lbl-row" style="left:958px; top:240px;">
    <span class="num-pill" style="background:#B45309;">S2</span>
    <span class="lbl-main">입장 목록 등록 <span class="lbl-sub">(ZADD)</span></span>
  </div>

  <div class="abs lbl-row" style="left:316px; top:610px;">
    <span class="num-circle" style="background:#17263C;">4</span>
    <span class="lbl-main">로그인</span>
  </div>
  <div class="abs lbl-row" style="left:316px; top:672px;">
    <span class="num-circle" style="background:#17263C;">5</span>
    <span class="lbl-main">예매 요청</span>
    <span class="lbl-sub" style="margin-left:8px;">로그인 세션 + 입장 토큰</span>
  </div>
  <div class="abs lbl-row" style="left:762px; top:564px;">
    <span class="num-pill" style="background:#17263C;">5-a</span>
    <span class="lbl-main">입장 토큰 검증 <span class="lbl-sub">(ZSCORE)</span></span>
  </div>
  <div class="abs lbl-row" style="left:1040px; top:601px;">
    <span class="num-pill" style="background:#17263C;">5-b</span>
    <span class="lbl-main">잔여 좌석 원자적 차감 <span class="lbl-sub">(Lua 스크립트)</span></span>
  </div>
  <div class="abs" style="left:896px; top:646px; width:76px; text-align:center;">
    <span class="num-circle" style="background:#17263C;">6</span>
    <div style="font-size:11px; font-weight:700; color:#17263C; margin-top:4px; line-height:1.2;">성공 건만<br/>발행<br/><span style="font-weight:400; color:#64748B;">(비동기)</span></div>
  </div>
  <div class="abs" style="left:1150px; top:650px; width:40px; text-align:center; font-size:11px; color:#64748B;">소비</div>
  <div class="abs" style="left:1352px; top:646px; width:80px; text-align:center;">
    <span class="num-pill" style="background:#17263C;">6-a</span>
    <div style="font-size:11px; font-weight:700; color:#17263C; margin-top:4px; line-height:1.2;">예매 기록<br/>저장</div>
  </div>

  <!-- Inline Legend Bar inside Stage 3 bottom -->
  <div class="abs" style="left:316px; top:726px; display:flex; align-items:center; gap:18px; font-size:11px; color:#475569;">
    <span style="display:inline-flex; align-items:center; gap:6px;"><span style="width:24px; height:3px; background:#2563EB; display:inline-block;"></span>1단계</span>
    <span style="display:inline-flex; align-items:center; gap:6px;"><span style="width:24px; height:3px; background:#B45309; display:inline-block;"></span>2단계</span>
    <span style="display:inline-flex; align-items:center; gap:6px;"><span style="width:24px; height:3px; background:#17263C; display:inline-block;"></span>3단계</span>
    <span>──▶ 요청·쓰기</span>
    <span>- -▶ 조회</span>
    <span style="display:inline-flex; align-items:center; gap:6px;"><span style="width:24px; height:14px; border:1.2px dashed #475569; border-radius:4px; background:#FFFFFF; display:inline-block;"></span>기존 시스템</span>
    <span style="display:inline-flex; align-items:center; gap:3px;">
      <span style="width:14px; height:6px; background:#17263C; display:inline-block;"></span>
      <span style="width:14px; height:3px; background:#17263C; display:inline-block;"></span>
      <span style="width:14px; height:1.5px; background:#17263C; display:inline-block;"></span>
      <span style="margin-left:4px;">요청 규모</span>
    </span>
    <span style="display:inline-flex; align-items:center; gap:6px;"><span class="num-pill" style="background:#B45309;">S1</span>스케줄러 주기 작업 (사용자 요청과 별개)</span>
  </div>

  <!-- 4-Column Bottom Annotations -->
  <div class="abs" style="left:40px; top:782px; width:1520px; display:grid; grid-template-columns:repeat(4, 1fr); gap:20px;">
    <div style="display:flex; gap:10px; align-items:flex-start;">
      <span class="num-circle" style="background:#2563EB; flex-shrink:0; margin-top:2px;">2</span>
      <div style="font-size:13px; color:#17263C; line-height:1.45;"><strong>대기열 등록</strong> — 이미 등록된 UUID는 다시 넣지 않는다 (NX). 새로고침해도 내 순서는 그대로다.</div>
    </div>
    <div style="display:flex; gap:10px; align-items:flex-start;">
      <span class="num-circle" style="background:#2563EB; flex-shrink:0; margin-top:2px;">3</span>
      <div style="font-size:13px; color:#17263C; line-height:1.45;"><strong>폴링</strong> — 연결을 유지하지 않는 짧은 HTTP 요청이다. 다음 조회 시점은 서버가 정하고 지터로 분산한다.</div>
    </div>
    <div style="display:flex; gap:10px; align-items:flex-start;">
      <span class="num-pill" style="background:#B45309; flex-shrink:0; margin-top:2px;">S1</span>
      <div style="font-size:13px; color:#17263C; line-height:1.45;"><strong>스로틀링</strong> — 대기열이 길어도 예매 시스템에는 초당 N명만 들어간다. 백엔드 처리량에 맞춘 값이다.</div>
    </div>
    <div style="display:flex; gap:10px; align-items:flex-start;">
      <span class="num-pill" style="background:#17263C; flex-shrink:0; margin-top:2px;">5-b</span>
      <div style="font-size:13px; color:#17263C; line-height:1.45;"><strong>원자적 차감</strong> — 확인과 차감을 Lua로 한 번에 실행해 초과 예매를 막는다. 성공 건만 RDB에 저장한다.</div>
    </div>
  </div>

  <div class="abs" style="right:40px; bottom:10px; font-size:11px; color:#94A3B8;">
    TVR Architecture Diagram · 인프런 코딩하는기술사 방법론 기반
  </div>
</body>
</html>`;

async function main() {
  fs.mkdirSync(path.dirname(OUT_PATH), { recursive: true });
  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: true,
    args: ["--no-sandbox", "--disable-setuid-sandbox"],
  });
  try {
    const page = await browser.newPage();
    await page.setViewport({ width: 1600, height: 900, deviceScaleFactor: 2 });
    await page.setContent(HTML, { waitUntil: "load" });
    await page.screenshot({ path: OUT_PATH, type: "jpeg", quality: 92 });
    console.log("Rendered Light Editorial TVR Lecture 21:", OUT_PATH);
  } finally {
    await browser.close();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
