import fs from "node:fs";
import path from "node:path";
import puppeteer from "puppeteer-core";

const OUT_DIR = path.resolve(process.cwd(), "public/images/cs-slides/stage-6");
const CHROME_PATH =
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";

interface EditorialSlide {
  file: string;
  title: string;
  subtitle: string;
  outOfScope?: string;
  bodyHtml: string;
  legendHtml?: string;
  notesHtml?: string;
}

function buildPage(s: EditorialSlide): string {
  return `<!DOCTYPE html>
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
  .pill {
    border-radius: 999px;
    font-size: 12px;
    font-weight: 700;
    color: #FFFFFF;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    height: 24px;
    padding: 0 12px;
    white-space: nowrap;
  }
  .stage-box {
    border-radius: 10px;
    background: #F1F5F9;
    border: 1.5px solid #CBD5E1;
  }
  .dashed-box {
    border-radius: 10px;
    background: #F8FAFC;
    border: 1.5px dashed #94A3B8;
  }
  .mint-zone {
    border-radius: 12px;
    background: #F0FDFA;
    border: 2.5px solid #0F766E;
  }
  .red-zone {
    border-radius: 10px;
    background: #FEF2F2;
    border: 1.5px solid #FECACA;
  }
  .green-zone {
    border-radius: 10px;
    background: #ECFDF5;
    border: 1.5px solid #A7F3D0;
  }
  .amber-zone {
    border-radius: 10px;
    background: #FFFBEB;
    border: 1.5px solid #FDE68A;
  }
  .card {
    border-radius: 10px;
    background: #FFFFFF;
    border: 1.5px solid #17263C;
    padding: 12px 16px;
  }
  .card-blue { border-color: #2563EB; background: #EFF6FF; }
  .card-blue-w { border-color: #2563EB; background: #FFFFFF; }
  .card-amber { border-color: #B45309; background: #FFF7ED; }
  .card-mint { border: 2px solid #0F766E; background: #FFFFFF; }
  .card-red { border-color: #DC2626; background: #FFFFFF; }
  .card-green { border-color: #059669; background: #FFFFFF; }
  .card-legacy { border: 1.5px dashed #475569; background: #FFFFFF; }
  .c-title { font-size: 16px; font-weight: 700; color: #17263C; margin-bottom: 4px; }
  .c-sub { font-size: 12.5px; color: #64748B; line-height: 1.45; }
  .c-body { font-size: 13px; color: #17263C; line-height: 1.5; }
  .code-chip {
    display: inline-block;
    font-family: "SF Mono", Menlo, monospace;
    font-size: 11.5px;
    padding: 1px 6px;
    border-radius: 4px;
    background: #F1F5F9;
    border: 1px solid #CBD5E1;
    color: #17263C;
  }
  .num-c {
    width: 22px; height: 22px; border-radius: 999px;
    color: #FFFFFF; font-size: 12px; font-weight: 700;
    display: inline-flex; align-items: center; justify-content: center; flex-shrink: 0;
  }
  .num-p {
    height: 22px; padding: 0 9px; border-radius: 999px;
    color: #FFFFFF; font-size: 12px; font-weight: 700;
    display: inline-flex; align-items: center; justify-content: center; flex-shrink: 0;
  }
  .tbl-cell {
    border: 1px solid #94A3B8; background: #FFFFFF; height: 26px;
    display: flex; align-items: center; justify-content: center; font-size: 12px;
  }
  .callout-dark {
    border-radius: 8px; background: #FFFFFF; border: 2px solid #17263C; overflow: hidden;
  }
  .callout-dark-head {
    height: 24px; background: #17263C; color: #FFFFFF; font-size: 12px; font-weight: 700;
    display: flex; align-items: center; justify-content: center;
  }
  svg.overlay { position: absolute; inset: 0; width: 1600px; height: 900px; pointer-events: none; }
</style>
</head>
<body>
  <div class="abs" style="left:40px; top:22px; font-size:26px; font-weight:800; color:#17263C; letter-spacing:-0.02em;">
    ${s.title}
  </div>
  <div class="abs" style="left:40px; top:64px; font-size:16px; color:#475569;">
    ${s.subtitle}
  </div>
  ${
    s.outOfScope
      ? `<div class="abs pill" style="left:1040px; top:62px; background:#64748B;">범위 밖</div>
         <div class="abs" style="left:1112px; top:62px; height:24px; display:flex; align-items:center; font-size:13.5px; color:#17263C;">${s.outOfScope}</div>`
      : ""
  }

  ${s.bodyHtml}

  ${
    s.legendHtml
      ? `<div class="abs" style="left:40px; top:736px; right:40px; height:32px; display:flex; align-items:center; gap:20px; font-size:12px; color:#475569; border-top:1px solid #E2E8F0; padding-top:8px;">
           ${s.legendHtml}
         </div>`
      : ""
  }
  ${
    s.notesHtml
      ? `<div class="abs" style="left:40px; top:782px; width:1520px; display:grid; grid-template-columns:repeat(4, 1fr); gap:20px;">
           ${s.notesHtml}
         </div>`
      : ""
  }
  <div class="abs" style="right:40px; bottom:10px; font-size:11px; color:#94A3B8;">
    TVR Architecture Diagram · 인프런 코딩하는기술사 방법론 기반
  </div>
</body>
</html>`;
}

const ARROW_DEFS = `
  <defs>
    <marker id="arr-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#2563EB" /></marker>
    <marker id="arr-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#B45309" /></marker>
    <marker id="arr-ink" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#17263C" /></marker>
    <marker id="arr-mint" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#0F766E" /></marker>
    <marker id="arr-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#DC2626" /></marker>
    <marker id="arr-green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#059669" /></marker>
  </defs>`;

const SLIDES: EditorialSlide[] = [
  {
    file: "hero.jpg",
    title: "글로벌·실무 아키텍처 케이스 스터디 12선 (TVR 블루프린트)",
    subtitle: "글로벌 4대 기업 사례부터 고동시성·플랫폼 경계·상태 전이·장애 격리·RAG 파이프라인까지",
    outOfScope: "<strong>세부 구현 코드</strong>는 각 강의 세부 페이지의 Shiki 예시로 분리",
    bodyHtml: `
      <div class="abs stage-box" style="left:40px; top:112px; width:746px; height:290px; padding:18px;">
        <div style="display:flex; align-items:center; gap:10px; margin-bottom:14px;">
          <span class="pill" style="background:#2563EB;">Track 1</span>
          <strong style="font-size:17px;">글로벌 기업 아키텍처 4선 (17~20강)</strong>
        </div>
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:12px;">
          <div class="card card-blue-w"><div class="c-title">17강 · [AWS] API 버전 관리</div><div class="c-sub">시퀀스 다이어그램으로 요청·스키마 변환·Deprecation 구체화</div></div>
          <div class="card card-blue-w"><div class="c-title">18강 · [Slack] 실시간 메시징</div><div class="c-sub">Bootstrap 초기 접속과 WebSocket 팬아웃 경로 분리</div></div>
          <div class="card card-blue-w"><div class="c-title">19강 · [Shopify] CDC 파이프라인</div><div class="c-sub">Dual-Write → Debezium Binlog → Kafka 3단계 진화</div></div>
          <div class="card card-blue-w"><div class="c-title">20강 · [Netflix] CQRS 개선</div><div class="c-sub">Before(분산 조인 병목) vs After(Read View 분리) 대비</div></div>
        </div>
      </div>

      <div class="abs stage-box" style="left:814px; top:112px; width:746px; height:290px; padding:18px;">
        <div style="display:flex; align-items:center; gap:10px; margin-bottom:14px;">
          <span class="pill" style="background:#B45309;">Track 2</span>
          <strong style="font-size:17px;">고동시성 실전 설계 (21~23강)</strong>
        </div>
        <div style="display:grid; grid-template-columns:1fr; gap:12px;">
          <div class="card card-amber"><div class="c-title">21강 · 명절 기차표 선착순 예매 (구조도)</div><div class="c-sub">앞단 방어선 + 3단계 분리 + Redis ZSet/Lua + 트래픽 감쇠 화살표</div></div>
          <div style="display:grid; grid-template-columns:1fr 1fr; gap:12px;">
            <div class="card"><div class="c-title">22강 · 선착순 예매 (시퀀스)</div><div class="c-sub">폴링(ZRANK)·토큰 TTL(alt 분기) 경합 검증</div></div>
            <div class="card"><div class="c-title">23강 · 실시간 게임 랭킹</div><div class="c-sub">RDBMS ORDER BY → Redis ZSet O(log N) 전환</div></div>
          </div>
        </div>
      </div>

      <div class="abs stage-box" style="left:40px; top:422px; width:746px; height:290px; padding:18px;">
        <div style="display:flex; align-items:center; gap:10px; margin-bottom:14px;">
          <span class="pill" style="background:#17263C;">Track 3</span>
          <strong style="font-size:17px;">플랫폼 경계와 정합성 (24~26강)</strong>
        </div>
        <div style="display:grid; grid-template-columns:1fr; gap:12px;">
          <div class="card" style="border-color:#17263C;"><div class="c-title">26강 · 주문과 결제의 데이터 정합성 (상태 전이)</div><div class="c-sub">UNKNOWN 미확정 상태 분리 + Webhook/PG 조회 점선 복구 + 역전 덮어쓰기 방지</div></div>
          <div style="display:grid; grid-template-columns:1fr 1fr; gap:12px;">
            <div class="card"><div class="c-title">24강 · API Gateway 확대</div><div class="c-sub">C4 Zoom-in으로 내부 필터 5단계 분리</div></div>
            <div class="card"><div class="c-title">25강 · 게임 통합 운영 플랫폼</div><div class="c-sub">도메인·역할 기준 논리 그룹화</div></div>
          </div>
        </div>
      </div>

      <div class="abs mint-zone" style="left:814px; top:422px; width:746px; height:290px; padding:18px;">
        <div style="display:flex; align-items:center; gap:10px; margin-bottom:14px;">
          <span class="pill" style="background:#0F766E;">Track 4</span>
          <strong style="font-size:17px;">장애 격리 &amp; AI 파이프라인 (27~28강)</strong>
        </div>
        <div style="display:grid; grid-template-columns:1fr; gap:14px;">
          <div class="card card-mint"><div class="c-title">27강 · Kafka 메시지 재시도와 Dead Letter Queue</div><div class="c-sub">일시적 오류(Retry-1m/5m/30m 백오프)와 영구적 독약 메시지(즉시 DLQ) 경로 분기</div></div>
          <div class="card card-mint"><div class="c-title">28강 · RAG 기반 AI 상담 서비스 파이프라인</div><div class="c-sub">Offline 문서 색인(Chunking·Embedding→Vector DB)과 Online 검색·생성 분리</div></div>
        </div>
      </div>`,
    legendHtml: `
      <span><span class="num-p" style="background:#2563EB;">Track 1</span> 시퀀스·진화·Before/After</span>
      <span><span class="num-p" style="background:#B45309;">Track 2</span> 고동시성·트래픽 감쇠</span>
      <span><span class="num-p" style="background:#17263C;">Track 3</span> 확대뷰·그룹화·상태 전이</span>
      <span><span class="num-p" style="background:#0F766E;">Track 4</span> 장애 분기·AI 파이프라인</span>`,
    notesHtml: `
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#2563EB;">T</span><div class="c-body"><strong>Target 고정</strong> — 모든 그림은 독자와 전달 목적을 먼저 정해 범위를 자른다.</div></div>
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#B45309;">V</span><div class="c-body"><strong>핵심만 상세화</strong> — 강조 대상(Redis/상태/필터)만 깊게, 나머지는 역할명만 표기.</div></div>
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#17263C;">R</span><div class="c-body"><strong>시나리오 검증</strong> — 구조도 옆에 시퀀스·상태 전이를 두어 타이밍 버그를 잡는다.</div></div>
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#0F766E;">★</span><div class="c-body"><strong>일관된 문법</strong> — 실선(요청/쓰기), 점선(조회/복구), 선 두께(트래픽 규모) 통일.</div></div>`,
  },
  {
    file: "lecture-17.jpg",
    title: "[AWS] API 버전 관리 아키텍처 — 시퀀스 다이어그램",
    subtitle: "하위 호환성을 유지하며 구버전(v1)과 신버전(v2) 요청을 단일 내부 표준 도메인으로 수렴시킨다",
    outOfScope: "<strong>인증/인가 토큰 발급</strong> 및 CI/CD 배포 파이프라인 상세는 생략",
    bodyHtml: `
      <div class="abs stage-box" style="left:40px; top:110px; width:1520px; height:604px;"></div>

      <!-- 5 Sequence Lifelines Headers -->
      <div class="abs card card-blue-w" style="left:70px; top:130px; width:210px; height:58px; text-align:center;"><div class="c-title">Client (v1 / v2)</div><div class="c-sub">외부 소비자</div></div>
      <div class="abs card card-blue" style="left:368px; top:130px; width:220px; height:58px; text-align:center;"><div class="c-title">API Gateway</div><div class="c-sub">버전 라우팅 · Deprecation</div></div>
      <div class="abs card card-amber" style="left:678px; top:130px; width:230px; height:58px; text-align:center;"><div class="c-title">Version Adapter</div><div class="c-sub">v1 ↔ Canonical 변환</div></div>
      <div class="abs card card-mint" style="left:998px; top:130px; width:230px; height:58px; text-align:center;"><div class="c-title">Core Domain Service</div><div class="c-sub">단일 비즈니스 로직</div></div>
      <div class="abs card" style="left:1318px; top:130px; width:210px; height:58px; text-align:center;"><div class="c-title">Canonical DB</div><div class="c-sub">통합 최신 스키마</div></div>

      <svg class="overlay" viewBox="0 0 1600 900">
        ${ARROW_DEFS}
        <!-- Lifelines -->
        <line x1="175" y1="188" x2="175" y2="690" stroke="#94A3B8" stroke-width="1.5" stroke-dasharray="6 5" />
        <line x1="478" y1="188" x2="478" y2="690" stroke="#94A3B8" stroke-width="1.5" stroke-dasharray="6 5" />
        <line x1="793" y1="188" x2="793" y2="690" stroke="#94A3B8" stroke-width="1.5" stroke-dasharray="6 5" />
        <line x1="1113" y1="188" x2="1113" y2="690" stroke="#94A3B8" stroke-width="1.5" stroke-dasharray="6 5" />
        <line x1="1423" y1="188" x2="1423" y2="690" stroke="#94A3B8" stroke-width="1.5" stroke-dasharray="6 5" />

        <!-- Activation Bars -->
        <rect x="470" y="232" width="16" height="420" rx="3" fill="#EFF6FF" stroke="#2563EB" stroke-width="1.5" />
        <rect x="785" y="294" width="16" height="296" rx="3" fill="#FFF7ED" stroke="#B45309" stroke-width="1.5" />
        <rect x="1105" y="356" width="16" height="172" rx="3" fill="#F0FDFA" stroke="#0F766E" stroke-width="1.5" />
        <rect x="1415" y="408" width="16" height="72" rx="3" fill="#FFFFFF" stroke="#17263C" stroke-width="1.5" />

        <!-- Arrows 1..6 -->
        <line x1="175" y1="246" x2="466" y2="246" stroke="#2563EB" stroke-width="3" marker-end="url(#arr-blue)" />
        <line x1="486" y1="308" x2="781" y2="308" stroke="#2563EB" stroke-width="2.5" marker-end="url(#arr-blue)" />
        <line x1="801" y1="368" x2="1101" y2="368" stroke="#0F766E" stroke-width="2.5" marker-end="url(#arr-mint)" />
        <line x1="1121" y1="422" x2="1411" y2="422" stroke="#17263C" stroke-width="2" marker-end="url(#arr-ink)" />
        <line x1="1415" y1="466" x2="1125" y2="466" stroke="#17263C" stroke-width="1.8" stroke-dasharray="5 4" marker-end="url(#arr-ink)" />
        <line x1="1105" y1="518" x2="805" y2="518" stroke="#0F766E" stroke-width="1.8" stroke-dasharray="5 4" marker-end="url(#arr-mint)" />
        <line x1="785" y1="578" x2="490" y2="578" stroke="#B45309" stroke-width="1.8" stroke-dasharray="5 4" marker-end="url(#arr-amber)" />
        <line x1="470" y1="636" x2="181" y2="636" stroke="#2563EB" stroke-width="2.5" stroke-dasharray="5 4" marker-end="url(#arr-blue)" />
      </svg>

      <!-- Sequence Labels -->
      <div class="abs" style="left:192px; top:218px; background:#F1F5F9; padding:2px 6px;"><span class="num-c" style="background:#2563EB; margin-right:6px;">1</span><strong style="font-size:12.5px;">GET /v1/orders</strong> <span style="font-size:11.5px; color:#64748B;">(또는 Accept-Version 헤더)</span></div>
      <div class="abs" style="left:502px; top:280px; background:#F1F5F9; padding:2px 6px;"><span class="num-c" style="background:#2563EB; margin-right:6px;">2</span><strong style="font-size:12.5px;">v1 버전 식별 → Adapter 라우팅</strong></div>
      <div class="abs" style="left:814px; top:340px; background:#F1F5F9; padding:2px 6px;"><span class="num-c" style="background:#0F766E; margin-right:6px;">3</span><strong style="font-size:12.5px;">Canonical Schema 정규화 호출</strong></div>
      <div class="abs" style="left:1138px; top:394px; background:#F1F5F9; padding:2px 6px;"><span class="num-c" style="background:#17263C; margin-right:6px;">4</span><strong style="font-size:12.5px;">단일 스키마 조회/저장</strong></div>
      <div class="abs" style="left:818px; top:490px; background:#F1F5F9; padding:2px 6px;"><span class="num-p" style="background:#0F766E; margin-right:6px;">4-a</span><span style="font-size:12px;">최신 도메인 응답 반환</span></div>
      <div class="abs" style="left:504px; top:550px; background:#F1F5F9; padding:2px 6px;"><span class="num-c" style="background:#B45309; margin-right:6px;">5</span><strong style="font-size:12.5px;">v1 포맷 역변환 응답</strong></div>
      <div class="abs" style="left:192px; top:608px; background:#F1F5F9; padding:2px 6px;"><span class="num-c" style="background:#2563EB; margin-right:6px;">6</span><strong style="font-size:12.5px;">v1 응답 + Deprecation / Sunset 헤더</strong></div>`,
    legendHtml: `
      <span>──▶ 동기 요청 (실선)</span>
      <span>- -▶ 응답 반환 (점선)</span>
      <span><span class="num-c" style="background:#2563EB;">1</span> Gateway 라우팅</span>
      <span><span class="num-c" style="background:#B45309;">5</span> 스키마 역변환</span>`,
    notesHtml: `
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#2563EB;">1</span><div class="c-body"><strong>버전 라우팅</strong> — Gateway가 URL/헤더 버전을 해석해 구버전 변환기로 보낸다.</div></div>
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#0F766E;">3</span><div class="c-body"><strong>단일 코어</strong> — Core Service와 DB는 버전별 분기 없이 최신 Canonical 모델만 유지한다.</div></div>
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#B45309;">5</span><div class="c-body"><strong>호환성 격리</strong> — 구버전 스키마 유지 비용을 Adapter 계층에만 가둔다.</div></div>
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#2563EB;">6</span><div class="c-body"><strong>단계적 종료</strong> — Sunset 헤더로 클라이언트의 v2 마이그레이션을 유도한다.</div></div>`,
  },
  {
    file: "lecture-18.jpg",
    title: "[Slack] 대규모 실시간 메시징 — 접속과 팬아웃 경로 분리",
    subtitle: "초기 연결(Bootstrap)과 실시간 메시지 브로드캐스트 흐름을 분리해 수백만 채널 동시성을 제어한다",
    outOfScope: "<strong>파일 업로드</strong> 및 전체 텍스트 검색 색인 파이프라인은 분리",
    bodyHtml: `
      <!-- Path A: Bootstrap -->
      <div class="abs stage-box" style="left:40px; top:112px; width:1520px; height:180px;"></div>
      <div class="abs pill" style="left:60px; top:126px; background:#2563EB;">Path A</div>
      <div class="abs" style="left:134px; top:126px; height:24px; display:flex; align-items:center; font-size:16px; font-weight:700;">초기 접속 &amp; 상태 동기화 (Bootstrap Flow)</div>

      <div class="abs card" style="left:64px; top:176px; width:220px; height:90px; text-align:center;"><div class="c-title">Client Boot</div><div class="c-sub">rtm.connect / 세션 시작</div></div>
      <div class="abs card card-blue-w" style="left:390px; top:176px; width:260px; height:90px; text-align:center;"><div class="c-title">Admin / Auth API</div><div class="c-sub">워크스페이스·채널 목록 스냅샷</div></div>
      <div class="abs card card-mint" style="left:770px; top:176px; width:280px; height:90px; text-align:center;"><div class="c-title">Gateway Edge (WS)</div><div class="c-sub">장기 WebSocket 커넥션 수립</div></div>
      <div class="abs card card-legacy" style="left:1170px; top:176px; width:350px; height:90px; text-align:center;"><div class="c-title">Presence / Channel Registry</div><div class="c-sub">유저→Edge 매핑 및 온라인 상태 캐싱</div></div>

      <!-- Path B: Realtime Messaging -->
      <div class="abs mint-zone" style="left:40px; top:316px; width:1520px; height:394px;"></div>
      <div class="abs pill" style="left:60px; top:332px; background:#0F766E;">Path B</div>
      <div class="abs" style="left:134px; top:332px; height:24px; display:flex; align-items:center; font-size:16px; font-weight:700;">실시간 메시지 전송 &amp; 비동기 팬아웃 (Realtime Fan-out)</div>

      <div class="abs card" style="left:64px; top:390px; width:200px; height:100px; text-align:center;"><div class="c-title">Sender Client</div><div class="c-sub">채널 메시지 발신</div></div>
      <div class="abs card card-blue-w" style="left:340px; top:390px; width:230px; height:100px; text-align:center;"><div class="c-title">Edge Gateway</div><div class="c-sub">WebSocket 수신 · 검증</div></div>
      <div class="abs card card-amber" style="left:650px; top:390px; width:260px; height:100px; text-align:center;"><div class="c-title">Channel Server</div><div class="c-sub">Consistent Hash 채널 라우팅</div></div>
      <div class="abs card" style="left:990px; top:390px; width:230px; height:100px; text-align:center;"><div class="c-title">Message Store</div><div class="c-sub">Vitess/MySQL 영속 저장</div></div>
      <div class="abs card card-mint" style="left:1300px; top:390px; width:230px; height:100px; text-align:center;"><div class="c-title">Fan-out Push</div><div class="c-sub">접속 중 WS + 모바일 푸시</div></div>

      <div class="abs card" style="left:650px; top:566px; width:570px; height:114px; background:#FFFFFF; border-color:#0F766E;">
        <div class="c-title" style="color:#0F766E;">Async Job Queue (Kafka) — 비동기 팬아웃 &amp; 오프라인 알림 분리</div>
        <div class="c-sub" style="margin-top:4px;">메시지 저장 직후 응답(ACK)을 돌려주고, 수만 명 채널 팬아웃·모바일 Push·멘션 알림은 비동기 워커가 병렬 처리</div>
      </div>

      <svg class="overlay" viewBox="0 0 1600 900">
        ${ARROW_DEFS}
        <line x1="284" y1="221" x2="384" y2="221" stroke="#2563EB" stroke-width="3" marker-end="url(#arr-blue)" />
        <line x1="650" y1="221" x2="764" y2="221" stroke="#2563EB" stroke-width="3" marker-end="url(#arr-blue)" />
        <line x1="1050" y1="221" x2="1164" y2="221" stroke="#475569" stroke-width="2" stroke-dasharray="5 4" marker-end="url(#arr-ink)" />

        <line x1="264" y1="440" x2="334" y2="440" stroke="#0F766E" stroke-width="4" marker-end="url(#arr-mint)" />
        <line x1="570" y1="440" x2="644" y2="440" stroke="#0F766E" stroke-width="4" marker-end="url(#arr-mint)" />
        <line x1="910" y1="440" x2="984" y2="440" stroke="#17263C" stroke-width="3" marker-end="url(#arr-ink)" />
        <path d="M 780 490 L 780 560" fill="none" stroke="#B45309" stroke-width="3" stroke-dasharray="5 4" marker-end="url(#arr-amber)" />
        <path d="M 1220 623 L 1415 623 L 1415 496" fill="none" stroke="#0F766E" stroke-width="3" marker-end="url(#arr-mint)" />
      </svg>

      <div class="abs" style="left:318px; top:194px;"><span class="num-c" style="background:#2563EB;">1</span></div>
      <div class="abs" style="left:694px; top:194px;"><span class="num-c" style="background:#2563EB;">2</span></div>
      <div class="abs" style="left:288px; top:412px;"><span class="num-c" style="background:#0F766E;">3</span></div>
      <div class="abs" style="left:596px; top:412px;"><span class="num-c" style="background:#0F766E;">4</span></div>
      <div class="abs" style="left:936px; top:412px;"><span class="num-c" style="background:#17263C;">5</span></div>
      <div class="abs" style="left:792px; top:514px;"><span class="num-p" style="background:#B45309;">5-a</span> <span style="font-size:12px; font-weight:700;">비동기 팬아웃 발행</span></div>`,
    legendHtml: `
      <span><span class="num-p" style="background:#2563EB;">Path A</span> 초기 연결(Bootstrap)</span>
      <span><span class="num-p" style="background:#0F766E;">Path B</span> 실시간 메시지 흐름</span>
      <span>──▶ 동기 저장/라우팅</span>
      <span>- -▶ 비동기 큐/상태 등록</span>`,
    notesHtml: `
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#2563EB;">1</span><div class="c-body"><strong>경로 분리</strong> — 초기 스냅샷 로딩과 실시간 웹소켓 전송을 분리해 연결 폭주를 막는다.</div></div>
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#0F766E;">4</span><div class="c-body"><strong>Consistent Hash</strong> — 동일 채널 메시지를 같은 Channel Server로 모아 순서를 지킨다.</div></div>
      <div style="display:flex; gap:10px;"><span class="num-p" style="background:#B45309;">5-a</span><div class="c-body"><strong>비동기 팬아웃</strong> — 저장 즉시 ACK를 주고 대량 푸시는 Kafka 워커로 넘긴다.</div></div>
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#17263C;">★</span><div class="c-body"><strong>시각적 교훈</strong> — 복합 시스템은 연결 경로와 데이터 경로를 층으로 갈라 그린다.</div></div>`,
  },
  {
    file: "lecture-19.jpg",
    title: "[Shopify] 대규모 CDC 데이터 파이프라인 — 3단계 진화",
    subtitle: "이중 쓰기(Dual-Write)의 한계에서 샤딩된 Binlog CDC와 Kafka 스트림 팬아웃으로 확장된 과정",
    outOfScope: "<strong>분석 DW 내부 쿼리</strong> 및 BI 대시보드 시각화 계층은 제외",
    bodyHtml: `
      <div class="abs red-zone" style="left:40px; top:112px; width:430px; height:596px; padding:18px;">
        <span class="pill" style="background:#DC2626;">1단계 (한계)</span>
        <h3 style="margin-top:10px; font-size:18px;">애플리케이션 이중 쓰기</h3>
        <p style="font-size:12.5px; color:#64748B; margin-top:4px;">DB와 검색/분석 저장소를 코드에서 직접 동시 갱신</p>
        <div class="card card-red" style="margin-top:24px;"><div class="c-title">Order / Commerce API</div><div class="c-sub">1) MySQL 쓰기 + 2) Search/DW 직접 쓰기</div></div>
        <div class="card" style="margin-top:22px;"><div class="c-title">부분 실패 불일치</div><div class="c-sub">• DB 커밋 성공 후 검색 API 실패 시 영구 누락<br/>• 배치 폴링 전환 시 OLTP DB CPU 폭증</div></div>
      </div>

      <div class="abs amber-zone" style="left:498px; top:112px; width:520px; height:596px; padding:18px;">
        <span class="pill" style="background:#B45309;">2단계 (전환)</span>
        <h3 style="margin-top:10px; font-size:18px;">Sharded MySQL + Debezium CDC</h3>
        <p style="font-size:12.5px; color:#64748B; margin-top:4px;">도메인 DB 커밋만 수행하고 Binlog를 비동기 테일링</p>
        <div class="card card-amber" style="margin-top:20px;">
          <div class="c-title">Sharded MySQL (Binlog)</div>
          <div style="display:grid; grid-template-columns:90px 1fr 90px; margin-top:8px;">
            <div class="tbl-cell" style="background:#F1F5F9; font-weight:700;">LSN/Pos</div><div class="tbl-cell" style="background:#F1F5F9; font-weight:700;">Table / Op</div><div class="tbl-cell" style="background:#F1F5F9; font-weight:700;">Shard</div>
            <div class="tbl-cell">bin.0041</div><div class="tbl-cell">orders (INSERT)</div><div class="tbl-cell">Shard-03</div>
            <div class="tbl-cell">bin.0042</div><div class="tbl-cell">items (UPDATE)</div><div class="tbl-cell">Shard-03</div>
          </div>
        </div>
        <div class="card" style="margin-top:18px; border-color:#B45309;"><div class="c-title">Debezium CDC Connector</div><div class="c-sub">• 트랜잭션 커밋 순서(LSN) 그대로 변경 이벤트 추출<br/>• 애플리케이션에 추가 지연 0ms</div></div>
      </div>

      <div class="abs mint-zone" style="left:1046px; top:112px; width:514px; height:596px; padding:18px;">
        <span class="pill" style="background:#0F766E;">3단계 (완성)</span>
        <h3 style="margin-top:10px; font-size:18px;">Kafka 스트림 &amp; 독립 Sink</h3>
        <p style="font-size:12.5px; color:#64748B; margin-top:4px;">파티션 순서 보장으로 검색·캐시·DW에 독립 복제</p>
        <div class="card card-mint" style="margin-top:20px;"><div class="c-title">Kafka Partitioned Topics</div><div class="c-sub">• <span class="code-chip">shop_id</span> 파티션 키로 순서 보장<br/>• Replay 및 다중 Consumer Group 지원</div></div>
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:12px; margin-top:18px;">
          <div class="card"><div class="c-title">Search Sink</div><div class="c-sub">Elasticsearch 색인</div></div>
          <div class="card"><div class="c-title">Warehouse Sink</div><div class="c-sub">BigQuery / Iceberg</div></div>
        </div>
        <div class="callout-dark" style="margin-top:18px;">
          <div class="callout-dark-head">At-least-once + 멱등 Consumer</div>
          <div style="padding:8px 12px; font-size:12px;">재시작 시 중복 이벤트가 발행돼도 <span class="code-chip">LSN/event_id</span> 버전 비교로 멱등 적재한다.</div>
        </div>
      </div>

      <svg class="overlay" viewBox="0 0 1600 900">
        ${ARROW_DEFS}
        <line x1="470" y1="410" x2="494" y2="410" stroke="#B45309" stroke-width="4" marker-end="url(#arr-amber)" />
        <line x1="1018" y1="410" x2="1042" y2="410" stroke="#0F766E" stroke-width="4" marker-end="url(#arr-mint)" />
      </svg>`,
    legendHtml: `
      <span><span class="num-p" style="background:#DC2626;">1단계</span> Dual-Write 문제</span>
      <span><span class="num-p" style="background:#B45309;">2단계</span> Binlog CDC 추출</span>
      <span><span class="num-p" style="background:#0F766E;">3단계</span> Kafka 팬아웃 완성</span>`,
    notesHtml: `
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#DC2626;">1</span><div class="c-body"><strong>진화 맥락</strong> — 최종 구조만 던지지 말고 왜 Dual-Write가 실패했는지 먼저 보여준다.</div></div>
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#B45309;">2</span><div class="c-body"><strong>Binlog 테일링</strong> — 애플리케이션 수정 없이 커밋 로그에서 변경분을 안전하게 뽑는다.</div></div>
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#0F766E;">3</span><div class="c-body"><strong>부하 격리</strong> — 검색·DW 장애가 나도 Kafka가 버퍼링해 운영 MySQL은 영향이 없다.</div></div>
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#17263C;">★</span><div class="c-body"><strong>멱등 적재</strong> — Sink 워커는 LSN 기반 Upsert로 중복 이벤트를 안전히 무시한다.</div></div>`,
  },
  {
    file: "lecture-20.jpg",
    title: "[Netflix] CQRS 아키텍처 개선 — Before vs After 대비",
    subtitle: "분산 동기 조인 병목(Before)을 Command·Query 분리와 비정규화 Read View(After)로 해소한 사례",
    outOfScope: "<strong>인증/인가</strong> 및 CDN 정적 미디어 전송 경로는 생략",
    bodyHtml: `
      <!-- Left: BEFORE -->
      <div class="abs red-zone" style="left:40px; top:112px; width:744px; height:596px; padding:20px;">
        <div style="display:flex; align-items:center; gap:10px;">
          <span class="pill" style="background:#DC2626;">BEFORE</span>
          <strong style="font-size:18px;">단일 모델 동기 분산 조인 (병목 구조)</strong>
        </div>
        <div class="card card-red" style="margin-top:22px; text-align:center;"><div class="c-title">API Gateway / BFF</div><div class="c-sub">단일 요청에서 3개 서비스 동시 동기 호출 후 메모리 조인</div></div>
        <div style="display:grid; grid-template-columns:repeat(3,1fr); gap:14px; margin-top:54px;">
          <div class="card"><div class="c-title">User Service</div><div class="c-sub">정규화 MySQL</div></div>
          <div class="card"><div class="c-title">Title Service</div><div class="c-sub">정규화 MySQL</div></div>
          <div class="card"><div class="c-title">History Service</div><div class="c-sub">대용량 쓰기/읽기 경합</div></div>
        </div>
        <div class="callout-dark" style="margin-top:58px; border-color:#DC2626;">
          <div class="callout-dark-head" style="background:#DC2626;">발생하는 병목 &amp; 장애 전파</div>
          <div style="padding:10px 14px; font-size:13px; line-height:1.55;">
            • <strong>Tail Latency(p99) 증폭:</strong> 가장 느린 하위 1개 서비스에 전체 응답이 묶임<br/>
            • <strong>읽기/쓰기 락 경합:</strong> 대량 조회가 쓰기 트랜잭션 성능을 갉아먹음
          </div>
        </div>
      </div>

      <!-- Right: AFTER -->
      <div class="abs green-zone" style="left:816px; top:112px; width:744px; height:596px; padding:20px;">
        <div style="display:flex; align-items:center; gap:10px;">
          <span class="pill" style="background:#059669;">AFTER</span>
          <strong style="font-size:18px;">CQRS Command / Query 모델 분리 (개선 구조)</strong>
        </div>
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:16px; margin-top:22px;">
          <div class="card card-blue-w"><div class="c-title" style="color:#2563EB;">Command Path (쓰기)</div><div class="c-sub">Write API → 정규화 Write DB 커밋</div></div>
          <div class="card card-mint"><div class="c-title" style="color:#0F766E;">Query Path (읽기)</div><div class="c-sub">Read API → 비정규화 Read View 조회</div></div>
        </div>
        <div class="card card-amber" style="margin-top:54px; text-align:center;"><div class="c-title">CDC / Kafka → Materializer Worker</div><div class="c-sub">쓰기 변경 이벤트를 비동기로 소비해 조회 전용 모델로 사전 조립(Materialize)</div></div>
        <div class="callout-dark" style="margin-top:58px; border-color:#059669;">
          <div class="callout-dark-head" style="background:#059669;">개선 효과 &amp; 수용한 트레이드오프</div>
          <div style="padding:10px 14px; font-size:13px; line-height:1.55;">
            • <strong>단일 조회 O(1):</strong> 조인 없이 ES/Redis에서 5ms 내 응답, 쓰기 장애와 읽기 격리<br/>
            • <strong>트레이드오프:</strong> 수백 ms의 최종 일관성(Eventual Consistency)을 도메인이 수용
          </div>
        </div>
      </div>

      <svg class="overlay" viewBox="0 0 1600 900">
        ${ARROW_DEFS}
        <!-- Before fanout arrows -->
        <line x1="412" y1="258" x2="180" y2="306" stroke="#DC2626" stroke-width="2.5" marker-end="url(#arr-red)" />
        <line x1="412" y1="258" x2="412" y2="306" stroke="#DC2626" stroke-width="2.5" marker-end="url(#arr-red)" />
        <line x1="412" y1="258" x2="644" y2="306" stroke="#DC2626" stroke-width="2.5" marker-end="url(#arr-red)" />
        <!-- After CDC sync arrows -->
        <line x1="1002" y1="258" x2="1002" y2="306" stroke="#B45309" stroke-width="2.5" stroke-dasharray="5 4" marker-end="url(#arr-amber)" />
        <line x1="1374" y1="312" x2="1374" y2="264" stroke="#059669" stroke-width="3" marker-end="url(#arr-green)" />
      </svg>`,
    legendHtml: `
      <span><span class="num-p" style="background:#DC2626;">BEFORE</span> 동기 조인·락 경합</span>
      <span><span class="num-p" style="background:#059669;">AFTER</span> CQRS 비정규화 Read View</span>
      <span>──▶ 동기 호출</span>
      <span>- -▶ CDC 비동기 동기화</span>`,
    notesHtml: `
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#DC2626;">B</span><div class="c-body"><strong>문제 가시화</strong> — Before 영역에 붉은 선과 병목 원인을 먼저 찍어 변경 명분을 만든다.</div></div>
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#2563EB;">C</span><div class="c-body"><strong>Command 분리</strong> — 쓰기 DB는 정합성 중심의 정규화 스키마에 집중한다.</div></div>
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#0F766E;">Q</span><div class="c-body"><strong>Query 최적화</strong> — 읽기 화면에 맞춘 사전 조립 뷰로 조인과 p99 지연을 없앤다.</div></div>
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#B45309;">⚖</span><div class="c-body"><strong>트레이드오프</strong> — 복제 지연(Eventual Consistency) 허용 여부를 함께 명시한다.</div></div>`,
  },
  {
    file: "lecture-22.jpg",
    title: "명절 기차표 선착순 예매 — 시퀀스 다이어그램 (동작 검증)",
    subtitle: "대기열 진입, 순번 폴링, 입장 토큰 발급 및 TTL 만료·이탈 시나리오를 시간 순서로 검증한다",
    outOfScope: "<strong>결제 완료 후 발권</strong>은 예매 확정 이후 비동기 단계",
    bodyHtml: `
      <div class="abs stage-box" style="left:40px; top:110px; width:1520px; height:604px;"></div>

      <div class="abs card" style="left:70px; top:128px; width:200px; height:54px; text-align:center;"><div class="c-title">사용자 브라우저</div><div class="c-sub">Client</div></div>
      <div class="abs card card-blue" style="left:368px; top:128px; width:210px; height:54px; text-align:center;"><div class="c-title">대기열 / 예매 API</div><div class="c-sub">WAS</div></div>
      <div class="abs card card-mint" style="left:676px; top:128px; width:230px; height:54px; text-align:center;"><div class="c-title">Redis (ZSet + Lua)</div><div class="c-sub">waiting · active · stock</div></div>
      <div class="abs card card-amber" style="left:1004px; top:128px; width:220px; height:54px; text-align:center;"><div class="c-title">입장 스케줄러</div><div class="c-sub">S1/S2 백그라운드</div></div>
      <div class="abs card" style="left:1322px; top:128px; width:200px; height:54px; text-align:center;"><div class="c-title">MQ + Worker + RDB</div><div class="c-sub">비동기 영속화</div></div>

      <!-- alt TTL Expiration Frame -->
      <div class="abs" style="left:70px; top:518px; width:1452px; height:174px; border:1.5px dashed #B45309; border-radius:8px; background:rgba(255,247,237,0.55);">
        <div class="abs pill" style="left:12px; top:10px; background:#B45309;">alt [유저 이탈 / 3분 TTL 만료 vs 정상 예매]</div>
      </div>

      <svg class="overlay" viewBox="0 0 1600 900">
        ${ARROW_DEFS}
        <line x1="170" y1="182" x2="170" y2="686" stroke="#94A3B8" stroke-width="1.5" stroke-dasharray="6 5" />
        <line x1="473" y1="182" x2="473" y2="686" stroke="#94A3B8" stroke-width="1.5" stroke-dasharray="6 5" />
        <line x1="791" y1="182" x2="791" y2="686" stroke="#94A3B8" stroke-width="1.5" stroke-dasharray="6 5" />
        <line x1="1114" y1="182" x2="1114" y2="686" stroke="#94A3B8" stroke-width="1.5" stroke-dasharray="6 5" />
        <line x1="1422" y1="182" x2="1422" y2="686" stroke="#94A3B8" stroke-width="1.5" stroke-dasharray="6 5" />

        <line x1="170" y1="224" x2="467" y2="224" stroke="#2563EB" stroke-width="4" marker-end="url(#arr-blue)" />
        <line x1="473" y1="264" x2="785" y2="264" stroke="#2563EB" stroke-width="3" marker-end="url(#arr-blue)" />
        <line x1="170" y1="316" x2="467" y2="316" stroke="#2563EB" stroke-width="1.8" stroke-dasharray="5 4" marker-end="url(#arr-blue)" />
        <line x1="473" y1="354" x2="785" y2="354" stroke="#2563EB" stroke-width="1.8" stroke-dasharray="5 4" marker-end="url(#arr-blue)" />

        <line x1="1114" y1="412" x2="797" y2="412" stroke="#B45309" stroke-width="3" marker-end="url(#arr-amber)" />
        <line x1="473" y1="464" x2="176" y2="464" stroke="#0F766E" stroke-width="2.5" stroke-dasharray="5 4" marker-end="url(#arr-mint)" />

        <!-- alt branches -->
        <line x1="1114" y1="576" x2="797" y2="576" stroke="#B45309" stroke-width="2.5" stroke-dasharray="5 4" marker-end="url(#arr-amber)" />
        <line x1="170" y1="628" x2="467" y2="628" stroke="#17263C" stroke-width="2.5" marker-end="url(#arr-ink)" />
        <line x1="473" y1="656" x2="785" y2="656" stroke="#17263C" stroke-width="2.5" marker-end="url(#arr-ink)" />
        <line x1="473" y1="674" x2="1416" y2="674" stroke="#17263C" stroke-width="2" marker-end="url(#arr-ink)" />
      </svg>

      <div class="abs" style="left:192px; top:198px; background:#F1F5F9; padding:1px 6px;"><span class="num-c" style="background:#2563EB; margin-right:6px;">1</span><strong style="font-size:12px;">접속 &amp; 대기열 진입 요청</strong></div>
      <div class="abs" style="left:492px; top:238px; background:#F1F5F9; padding:1px 6px;"><span class="num-c" style="background:#2563EB; margin-right:6px;">2</span><strong style="font-size:12px;">ZADD waiting_queue NX (UUID)</strong></div>
      <div class="abs" style="left:192px; top:290px; background:#F1F5F9; padding:1px 6px;"><span class="num-c" style="background:#2563EB; margin-right:6px;">3</span><strong style="font-size:12px;">순번 폴링 (JIT 분산)</strong></div>
      <div class="abs" style="left:492px; top:328px; background:#F1F5F9; padding:1px 6px;"><span class="num-p" style="background:#2563EB; margin-right:6px;">3-a</span><span style="font-size:12px;">ZRANK / ZSCORE 확인</span></div>
      <div class="abs" style="left:814px; top:386px; background:#F1F5F9; padding:1px 6px;"><span class="num-p" style="background:#B45309; margin-right:6px;">S1</span><strong style="font-size:12px;">ZPOPMIN N → ActiveUser (TTL 3분)</strong></div>
      <div class="abs" style="left:212px; top:438px; background:#F1F5F9; padding:1px 6px;"><span class="num-p" style="background:#0F766E; margin-right:6px;">3-b</span><strong style="font-size:12px;">입장 허가 &amp; 토큰 반환</strong></div>

      <div class="abs" style="left:814px; top:550px; background:#FFFBEB; padding:1px 6px;"><span class="num-p" style="background:#B45309; margin-right:6px;">S2</span><strong style="font-size:12px;">[만료 시] ZREMRANGEBYSCORE 자동 회수</strong></div>
      <div class="abs" style="left:192px; top:602px; background:#FFFBEB; padding:1px 6px;"><span class="num-c" style="background:#17263C; margin-right:6px;">5</span><strong style="font-size:12px;">[정상 시] 입장 토큰 + 예매 요청</strong></div>
      <div class="abs" style="left:500px; top:632px; background:#FFFBEB; padding:1px 6px;"><span class="num-p" style="background:#17263C; margin-right:6px;">5-b</span><span style="font-size:12px;">Lua 좌석 원자 차감 →</span> <span class="num-c" style="background:#17263C;">6</span> <span style="font-size:12px;">MQ 비동기 저장</span></div>`,
    legendHtml: `
      <span>──▶ 동기 호출</span>
      <span>- -▶ 폴링/응답/만료 정리</span>
      <span><span class="num-p" style="background:#B45309;">alt</span> TTL 만료 회수 vs 정상 예매 분기</span>`,
    notesHtml: `
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#2563EB;">3</span><div class="c-body"><strong>폴링 간격</strong> — 순위가 멀면 길게, 임박하면 짧게 조절해 불필요한 조회를 줄인다.</div></div>
      <div style="display:flex; gap:10px;"><span class="num-p" style="background:#B45309;">S2</span><div class="c-body"><strong>슬롯 회수</strong> — 입장 후 창을 닫고 이탈해도 3분 TTL 만료로 다음 대기자에게 넘긴다.</div></div>
      <div style="display:flex; gap:10px;"><span class="num-p" style="background:#17263C;">5-b</span><div class="c-body"><strong>레이스 방지</strong> — 토큰 유효성과 잔여 좌석 차감 타이밍을 시퀀스로 교차 검증한다.</div></div>
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#0F766E;">★</span><div class="c-body"><strong>21강+22강</strong> — 정적 구조도(21강)와 시간순 시퀀스(22강)를 세트로 점검한다.</div></div>`,
  },
  {
    file: "lecture-23.jpg",
    title: "실시간 게임 랭킹 시스템 — Before & After 아키텍처 개선",
    subtitle: "매 요청 RDBMS 풀 정렬 병목(Before)을 Redis ZSet(SkipList)과 비동기 원장 적재(After)로 전환한다",
    outOfScope: "<strong>시즌 종료 보상 일괄 지급 배치</strong>는 별도 정산 시스템에서 처리",
    bodyHtml: `
      <!-- Left: BEFORE -->
      <div class="abs red-zone" style="left:40px; top:112px; width:460px; height:596px; padding:20px;">
        <span class="pill" style="background:#DC2626;">BEFORE</span>
        <h3 style="margin-top:10px; font-size:18px;">RDBMS 직접 정렬 병목</h3>
        <div class="card card-red" style="margin-top:24px; text-align:center;"><div class="c-title">게임 서버 / 랭킹 API</div><div class="c-sub">점수 갱신 + Top-100 조회 동시 유입</div></div>
        <div class="card" style="margin-top:70px; border-color:#DC2626;">
          <div class="c-title" style="color:#DC2626;">RDBMS (MySQL)</div>
          <div class="c-sub" style="margin-top:6px;">• <span class="code-chip">SELECT ... ORDER BY score DESC</span><br/>• 수백만 행 풀 정렬로 <strong>CPU 100%</strong><br/>• 갱신 UPDATE와 조회 락 경합</div>
        </div>
      </div>

      <!-- Right: AFTER -->
      <div class="abs mint-zone" style="left:526px; top:112px; width:1034px; height:596px; padding:20px;">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <div style="display:flex; align-items:center; gap:10px;">
            <span class="pill" style="background:#059669;">AFTER</span>
            <strong style="font-size:18px;">Redis ZSet 초고속 랭킹 + Kafka 비동기 원장 백업</strong>
          </div>
          <div style="display:flex; gap:8px;">
            <span class="pill" style="background:#0F766E;">In-Memory Store</span>
            <span class="pill" style="background:#FFFFFF; color:#0F766E; border:2px solid #0F766E;">Redis ZSet</span>
          </div>
        </div>
      </div>

      <div class="abs card card-blue-w" style="left:566px; top:198px; width:200px; height:76px; text-align:center;">
        <div class="c-title">랭킹 API</div><div class="c-sub">무상태 · 수평 확장</div>
      </div>

      <!-- Concrete ZSet Table -->
      <div class="abs store-card" style="left:940px; top:180px; width:310px; height:164px; border:3px solid #0F766E;">
          <div style="font-size:15px; font-weight:700; color:#0F766E; margin-bottom:4px;">season_rank <span style="font-size:11px; color:#64748B; font-weight:400;">(ZSET · SkipList)</span></div>
          <div style="display:grid; grid-template-columns:100px 170px; font-size:11px; color:#64748B; margin-bottom:3px;"><div>score</div><div>member (user_id)</div></div>
          <div style="display:grid; grid-template-columns:100px 170px; margin-bottom:2px;"><div class="tbl-cell" style="font-weight:700;">98,420</div><div class="tbl-cell">player:dragon7</div></div>
          <div style="display:grid; grid-template-columns:100px 170px; margin-bottom:2px;"><div class="tbl-cell" style="font-weight:700;">97,910</div><div class="tbl-cell">player:luna_k</div></div>
          <div style="display:grid; grid-template-columns:100px 170px;"><div class="tbl-cell">…</div><div class="tbl-cell">O(log N) 자동 정렬</div></div>
        </div>

        <div class="abs card card-amber" style="left:870px; top:430px; width:210px; height:76px; text-align:center;"><div class="c-title">Kafka</div><div class="c-sub">점수 변경 이벤트 이력</div></div>
        <div class="abs card" style="left:1140px; top:430px; width:170px; height:76px; text-align:center;"><div class="c-title">Sync Worker</div><div class="c-sub">배치/비동기 적재</div></div>
        <svg class="abs" style="left:1380px; top:426px; width:110px; height:84px;" viewBox="0 0 110 84">
          <path d="M 1 14 C 1 4, 109 4, 109 14 L 109 70 C 109 80, 1 80, 1 70 Z" fill="#FFFFFF" stroke="#17263C" stroke-width="1.5"/>
          <ellipse cx="55" cy="14" rx="54" ry="10" fill="#FFFFFF" stroke="#17263C" stroke-width="1.5"/>
          <text x="55" y="49" text-anchor="middle" font-size="15" font-weight="700" fill="#17263C">RDB</text>
          <text x="55" y="65" text-anchor="middle" font-size="11.5" fill="#64748B">영속 백업</text>
        </svg>

      <div class="abs callout-dark" style="left:566px; top:560px; width:950px; height:112px;">
        <div class="callout-dark-head">Before → After 핵심 개선 지표</div>
        <div style="padding:10px 16px; font-size:13px; line-height:1.6;">
          • <strong>정렬 비용 제거:</strong> <span class="code-chip">ZINCRBY</span> / <span class="code-chip">ZREVRANGE 0 99</span>로 Top-100 조회 <strong>1ms 미만</strong> (<span class="code-chip">O(log N)</span>)<br/>
          • <strong>장애 복구 대비:</strong> Redis 휘발성에 대비해 Kafka → RDB로 점수 이력을 비동기 영속화한다.
        </div>
      </div>

      <svg class="overlay" viewBox="0 0 1600 900">
        ${ARROW_DEFS}
        <line x1="270" y1="268" x2="270" y2="334" stroke="#DC2626" stroke-width="4" marker-end="url(#arr-red)" />
        <line x1="766" y1="236" x2="934" y2="236" stroke="#0F766E" stroke-width="3.5" marker-end="url(#arr-mint)" />
        <path d="M 666 274 L 666 468 L 864 468" fill="none" stroke="#B45309" stroke-width="2.5" stroke-dasharray="5 4" marker-end="url(#arr-amber)" />
        <line x1="1080" y1="468" x2="1134" y2="468" stroke="#17263C" stroke-width="2" marker-end="url(#arr-ink)" />
        <line x1="1310" y1="468" x2="1374" y2="468" stroke="#17263C" stroke-width="2" marker-end="url(#arr-ink)" />
      </svg>

      <div class="abs" style="left:774px; top:204px;"><span class="num-c" style="background:#0F766E;">1</span> <span style="font-size:12px; font-weight:700;">ZINCRBY / ZREVRANGE</span></div>
      <div class="abs" style="left:678px; top:440px;"><span class="num-c" style="background:#B45309;">2</span> <span style="font-size:12px; font-weight:700;">이력 발행(비동기)</span></div>`,
    legendHtml: `
      <span><span class="num-p" style="background:#DC2626;">BEFORE</span> RDBMS 풀 정렬</span>
      <span><span class="num-p" style="background:#0F766E;">AFTER</span> Redis ZSet (SkipList)</span>
      <span>──▶ 실시간 1ms 경로</span>
      <span>- -▶ 비동기 백업 경로</span>`,
    notesHtml: `
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#DC2626;">B</span><div class="c-body"><strong>병목 제거</strong> — 매번 ORDER BY 정렬하던 RDBMS 읽기·쓰기 부하를 걷어낸다.</div></div>
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#0F766E;">1</span><div class="c-body"><strong>SkipList</strong> — ZSet은 Hash+SkipList 결합으로 점수 갱신·범위 조회 모두 O(log N)이다.</div></div>
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#B45309;">2</span><div class="c-body"><strong>데이터 보전</strong> — 인메모리 유실 시 Kafka/RDB 이력으로 랭킹을 재구축한다.</div></div>
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#17263C;">★</span><div class="c-body"><strong>시각적 대비</strong> — 좁은 붉은 Before와 넓은 민트 After로 개선 효과를 부각한다.</div></div>`,
  },
  {
    file: "lecture-24.jpg",
    title: "API Gateway — 부분 확대(Zoom-In)로 내부 필터 체인 표현",
    subtitle: "상위 아키텍처에서는 1개 박스로 유지하고, 대표 확대 뷰로 내부 필터 실행 순서를 명확히 분리한다",
    outOfScope: "<strong>백엔드 서비스 내부 도메인</strong> 및 비즈니스 DB 상세는 생략",
    bodyHtml: `
      <!-- Top Level Overview -->
      <div class="abs dashed-box" style="left:40px; top:112px; width:1520px; height:216px;"></div>
      <div class="abs" style="left:60px; top:124px; font-size:14px; font-weight:700; color:#475569;">상위 뷰 (Level 2 Container) — 전체 지도에서는 단일 진입점으로 유지</div>

      <div class="abs card" style="left:110px; top:180px; width:220px; height:84px; text-align:center;"><div class="c-title">Client (Web / App)</div><div class="c-sub">HTTPS 요청</div></div>
      <!-- Double-bordered zoom target -->
      <div class="abs" style="left:584px; top:166px; width:432px; height:112px; border-radius:14px; border:3px solid #2563EB; background:transparent;"></div>
      <div class="abs card card-blue" style="left:592px; top:174px; width:416px; height:96px; text-align:center;"><div class="c-title" style="color:#2563EB; font-size:18px;">API Gateway (확대 대상)</div><div class="c-sub">인증·유량 제어·장애 격리·라우팅 전담</div></div>

      <div class="abs card card-mint" style="left:1230px; top:156px; width:260px; height:58px; text-align:center;"><div class="c-title">Order / Payment API</div></div>
      <div class="abs card card-mint" style="left:1230px; top:232px; width:260px; height:58px; text-align:center;"><div class="c-title">User / Catalog API</div></div>

      <!-- Zoomed Box (TVR_GameLog_Final Pattern) -->
      <div class="abs" style="left:40px; top:388px; width:1520px; height:320px; border-radius:14px; background:#F8FAFC; border:2.5px solid #2563EB; padding:20px;">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <div style="font-size:18px; font-weight:800; color:#17263C;">API Gateway — 내부 필터 파이프라인 (Zoom-In)</div>
          <span style="font-size:13px; color:#475569;">요청 1건의 순차 실행 체인</span>
        </div>
        <div style="display:grid; grid-template-columns:repeat(5, 1fr); gap:24px; margin-top:26px;">
          <div class="card card-blue-w" style="height:120px; text-align:center;"><div class="c-title">1. TLS Termination</div><div class="c-sub">인증서 복호화<br/>HTTP/2·3 협상</div></div>
          <div class="card card-blue-w" style="height:120px; text-align:center;"><div class="c-title">2. AuthN / JWT</div><div class="c-sub">토큰 서명 검증<br/>X-User-Id 주입</div></div>
          <div class="card card-amber" style="height:120px; text-align:center;"><div class="c-title">3. Rate Limiter</div><div class="c-sub">Redis Token Bucket<br/>초과 시 429 차단</div></div>
          <div class="card card-mint" style="height:120px; text-align:center;"><div class="c-title">4. Circuit Breaker</div><div class="c-sub">장애 서비스 격리<br/>Fallback 즉시 응답</div></div>
          <div class="card" style="height:120px; text-align:center;"><div class="c-title">5. L7 Router</div><div class="c-sub">경로·헤더 분배<br/>Timeout 적용 전달</div></div>
        </div>
        <div class="abs" style="left:20px; right:20px; bottom:18px; height:36px; border-radius:8px; background:#F1F5F9; border:1px solid #CBD5E1; display:flex; align-items:center; justify-content:space-between; padding:0 16px; font-size:13px;">
          <strong>공통 횡단 관심사 — Request ID(TraceID) 생성 · 액세스 로그 · 메트릭 수집</strong>
          <span style="color:#475569;">모든 필터 통과/거부 이력을 비동기로 관측 파이프라인에 전송</span>
        </div>
      </div>

      <svg class="overlay" viewBox="0 0 1600 900">
        ${ARROW_DEFS}
        <line x1="330" y1="222" x2="578" y2="222" stroke="#2563EB" stroke-width="3.5" marker-end="url(#arr-blue)" />
        <path d="M 1016 222 L 1120 222 L 1120 185 L 1224 185" fill="none" stroke="#0F766E" stroke-width="2.5" marker-end="url(#arr-mint)" />
        <path d="M 1016 222 L 1120 222 L 1120 261 L 1224 261" fill="none" stroke="#0F766E" stroke-width="2.5" marker-end="url(#arr-mint)" />

        <!-- Dashed Zoom-in Lines (TVR_GameLog_Final) -->
        <line x1="584" y1="278" x2="40" y2="388" stroke="#17263C" stroke-width="1.8" stroke-dasharray="6 5" />
        <line x1="1016" y1="278" x2="1560" y2="388" stroke="#17263C" stroke-width="1.8" stroke-dasharray="6 5" />

        <!-- Filter chain arrows -->
        <line x1="338" y1="528" x2="362" y2="528" stroke="#2563EB" stroke-width="2.5" marker-end="url(#arr-blue)" />
        <line x1="636" y1="528" x2="660" y2="528" stroke="#B45309" stroke-width="2.5" marker-end="url(#arr-amber)" />
        <line x1="934" y1="528" x2="958" y2="528" stroke="#0F766E" stroke-width="2.5" marker-end="url(#arr-mint)" />
        <line x1="1232" y1="528" x2="1256" y2="528" stroke="#17263C" stroke-width="2.5" marker-end="url(#arr-ink)" />
      </svg>`,
    legendHtml: `
      <span>──▶ 요청·필터 통과</span>
      <span>- - - 확대 대응 (상호작용 아님)</span>
      <span style="border:2px solid #2563EB; padding:1px 8px; border-radius:4px;">확대 대상</span>`,
    notesHtml: `
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#2563EB;">C4</span><div class="c-body"><strong>추상화 분리</strong> — 상위 지도를 어지럽히지 않고 Gateway만 Zoom-In으로 떼어내 그린다.</div></div>
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#B45309;">3</span><div class="c-body"><strong>필터 순서</strong> — 인증(JWT) 직후 Rate Limiter를 두어 비정상 폭주가 뒷단으로 못 가게 막는다.</div></div>
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#0F766E;">4</span><div class="c-body"><strong>장애 격리</strong> — 서킷 브레이커로 아픈 마이크로서비스 호출을 즉시 차단한다.</div></div>
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#17263C;">★</span><div class="c-body"><strong>확대선 규약</strong> — 점선 확대선이 실제 데이터 호출선과 헷갈리지 않게 범례에 명시한다.</div></div>`,
  },
  {
    file: "lecture-25.jpg",
    title: "게임 서비스 통합 운영 플랫폼 — 논리적 기능 그룹화",
    subtitle: "20개 이상의 운영 기능을 기술 스택이 아닌 업무 도메인과 권한 경계로 조직화해 가독성을 높인다",
    outOfScope: "<strong>인게임 실시간 전투 로직</strong> 및 클라이언트 렌더링 영역은 제외",
    bodyHtml: `
      <!-- Left: Users -->
      <div class="abs dashed-box" style="left:40px; top:112px; width:210px; height:596px; padding:16px;">
        <div style="font-size:13px; font-weight:700; color:#475569; text-align:center; margin-bottom:16px;">내부 사용자 (역할)</div>
        <div class="card card-blue-w" style="margin-top:20px; text-align:center;"><div class="c-title">라이브 운영자</div><div class="c-sub">공지 · 이벤트 설정</div></div>
        <div class="card card-blue-w" style="margin-top:24px; text-align:center;"><div class="c-title">GM / CS 담당</div><div class="c-sub">제재 · 우편 보상</div></div>
        <div class="card card-blue-w" style="margin-top:24px; text-align:center;"><div class="c-title">데이터 분석가</div><div class="c-sub">지표 · 정산 리포트</div></div>
      </div>

      <!-- Center: BFF + 4 Logical Domain Groups -->
      <div class="abs stage-box" style="left:278px; top:112px; width:1000px; height:596px; padding:18px;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
          <strong style="font-size:16px;">통합 운영 플랫폼 (도메인 중심 논리 그룹)</strong>
          <span class="pill" style="background:#2563EB;">BFF + RBAC 권한 검증</span>
        </div>
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:16px; margin-top:16px;">
          <div class="card card-blue-w" style="height:186px;">
            <div style="display:flex; align-items:center; gap:8px; margin-bottom:8px;"><span class="pill" style="background:#2563EB;">Group 1</span><strong style="font-size:16px;">서비스 운영 · 공지</strong></div>
            <div class="c-body">• 전체/서버별 점검 공지 관리<br/>• 인게임 우편함 보상 일괄 발송<br/>• 푸시 알림 예약 스케줄링</div>
          </div>
          <div class="card card-amber" style="height:186px;">
            <div style="display:flex; align-items:center; gap:8px; margin-bottom:8px;"><span class="pill" style="background:#B45309;">Group 2</span><strong style="font-size:16px;">제재 · CS 복구</strong></div>
            <div class="c-body">• 어뷰징/작업장 계정 제재·해제<br/>• 유저 인벤토리·재화 로그 추적<br/>• 2인 교차 승인(4-Eyes) 복구 처리</div>
          </div>
          <div class="card card-mint" style="height:186px;">
            <div style="display:flex; align-items:center; gap:8px; margin-bottom:8px;"><span class="pill" style="background:#0F766E;">Group 3</span><strong style="font-size:16px;">라이브 이벤트 · 설정</strong></div>
            <div class="c-body">• 경험치/드랍률 배율 동적 제어<br/>• 상점 상품·패키지 기간 노출<br/>• 핫픽스 운영 설정 실시간 배포</div>
          </div>
          <div class="card" style="height:186px;">
            <div style="display:flex; align-items:center; gap:8px; margin-bottom:8px;"><span class="pill" style="background:#17263C;">Group 4</span><strong style="font-size:16px;">통계 · 정산 리포트</strong></div>
            <div class="c-body">• 일간 DAU/매출·재화 소모 지표<br/>• 스토어(구글/애플) 정산 대사<br/>• 이상 거래 탐지 대시보드</div>
          </div>
        </div>
        <!-- Bottom Shared Bar (TVR_GameLog_Final Pattern) -->
        <div class="abs" style="left:18px; right:18px; bottom:18px; height:52px; border-radius:8px; background:#FFFFFF; border:1.5px solid #94A3B8; display:flex; align-items:center; justify-content:space-between; padding:0 18px;">
          <strong style="font-size:15px;">공통 관리 기반 — RBAC 역할 권한 · 감사 로그(Audit) · 승인 워크플로우</strong>
          <span style="font-size:12.5px; color:#475569;">모든 운영 행위 변경 이력 불변 저장</span>
        </div>
      </div>

      <!-- Right: External Target Servers -->
      <div class="abs mint-zone" style="left:1304px; top:112px; width:256px; height:596px; padding:16px;">
        <div style="font-size:13px; font-weight:700; color:#0F766E; text-align:center; margin-bottom:16px;">연동 대상 시스템</div>
        <div class="card card-mint" style="margin-top:34px; text-align:center;"><div class="c-title">Game Server</div><div class="c-sub">gRPC / Kafka 명령</div></div>
        <div class="card card-mint" style="margin-top:46px; text-align:center;"><div class="c-title">Billing / Store</div><div class="c-sub">결제·정산 연동</div></div>
        <div class="card card-mint" style="margin-top:46px; text-align:center;"><div class="c-title">Data Warehouse</div><div class="c-sub">BI 집계 조회</div></div>
      </div>

      <svg class="overlay" viewBox="0 0 1600 900">
        ${ARROW_DEFS}
        <line x1="250" y1="410" x2="274" y2="410" stroke="#2563EB" stroke-width="3" marker-end="url(#arr-blue)" />
        <line x1="1278" y1="410" x2="1300" y2="410" stroke="#0F766E" stroke-width="3" marker-end="url(#arr-mint)" />
      </svg>`,
    legendHtml: `
      <span><span class="num-p" style="background:#2563EB;">Group 1</span> 공지·운영</span>
      <span><span class="num-p" style="background:#B45309;">Group 2</span> 제재·승인</span>
      <span><span class="num-p" style="background:#0F766E;">Group 3</span> 이벤트·연동</span>
      <span><span class="num-p" style="background:#17263C;">Group 4</span> 통계·공통 기반</span>`,
    notesHtml: `
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#2563EB;">1</span><div class="c-body"><strong>의미적 그룹핑</strong> — 기능을 평면 나열하지 않고 4개 업무 영역으로 묶어 3초 만에 구조를 읽게 한다.</div></div>
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#B45309;">2</span><div class="c-body"><strong>권한/감사 분리</strong> — 제재·보상처럼 민감한 작업은 2인 승인 워크플로우와 감사 로그로 통제한다.</div></div>
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#0F766E;">3</span><div class="c-body"><strong>공통 기반 하단 배치</strong> — 모든 그룹에 걸치는 RBAC/Audit는 하단 가로 바로 정리해 선 교차를 없앤다.</div></div>
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#17263C;">★</span><div class="c-body"><strong>비개발 직군 소통</strong> — 기획자·운영자와도 바로 합의할 수 있는 논리 아키텍처 표현법이다.</div></div>`,
  },
  {
    file: "lecture-26.jpg",
    title: "주문과 결제의 데이터 정합성 — 상태 전이 다이어그램",
    subtitle: "타임아웃(UNKNOWN)과 실패(FAILED)를 엄격히 구분하고, Webhook·조회 복구 경로로 정합성을 확정한다",
    outOfScope: "<strong>부분 취소/환불 정산</strong> 및 PG사 내부 승인 망 상세는 제외",
    bodyHtml: `
      <!-- Problem Banner -->
      <div class="abs amber-zone" style="left:40px; top:110px; width:1520px; height:48px; display:flex; align-items:center; justify-content:space-between; padding:0 18px;">
        <div style="font-size:13.5px; font-weight:700; color:#92400E;">핵심 문제 상황: PG 호출 중 타임아웃이 발생하면 실제로는 결제가 성공했을 수 있으므로 절대 실패(FAILED)로 처리하면 안 된다!</div>
        <span class="pill" style="background:#B45309;">상태 중심 표현</span>
      </div>

      <div class="abs stage-box" style="left:40px; top:172px; width:1520px; height:542px;"></div>

      <!-- Combined Order + Payment State Boxes -->
      <div class="abs card card-blue-w" style="left:80px; top:324px; width:250px; height:128px;">
        <div style="font-size:12px; font-weight:700; color:#2563EB; margin-bottom:6px;">① 주문 &amp; 결제 시도 생성</div>
        <div style="border-top:1px solid #CBD5E1; padding-top:6px; font-size:13px; line-height:1.6;">
          Order: <span class="code-chip">PAYMENT_PENDING</span><br/>
          Attempt: <span class="code-chip">READY</span>
        </div>
      </div>

      <div class="abs card card-blue" style="left:430px; top:324px; width:260px; height:128px;">
        <div style="font-size:12px; font-weight:700; color:#2563EB; margin-bottom:6px;">② PG 결제 요청 직전</div>
        <div style="border-top:1px solid #93C5FD; padding-top:6px; font-size:13px; line-height:1.6;">
          Order: <span class="code-chip">PAYMENT_PENDING</span><br/>
          Attempt: <span class="code-chip">PROCESSING</span>
        </div>
      </div>

      <!-- 3 Outcomes -->
      <div class="abs card card-green" style="left:830px; top:198px; width:340px; height:112px;">
        <div style="font-size:12px; font-weight:700; color:#059669; margin-bottom:6px;">③-A 결제 승인 성공 (단일 DB TX)</div>
        <div style="border-top:1px solid #A7F3D0; padding-top:6px; font-size:13px; line-height:1.55;">
          Order: <span class="code-chip" style="background:#ECFDF5; border-color:#059669;">PAID</span> &nbsp; Attempt: <span class="code-chip" style="background:#ECFDF5; border-color:#059669;">SUCCEEDED</span>
        </div>
      </div>

      <div class="abs card card-amber" style="left:830px; top:336px; width:340px; height:112px;">
        <div style="font-size:12px; font-weight:700; color:#B45309; margin-bottom:6px;">③-B 타임아웃 / 응답 유실 (미확정)</div>
        <div style="border-top:1px solid #FDE68A; padding-top:6px; font-size:13px; line-height:1.55;">
          Order: <span class="code-chip">PAYMENT_PENDING</span> &nbsp; Attempt: <span class="code-chip" style="background:#FEF3C7; border-color:#B45309;">UNKNOWN</span>
        </div>
      </div>

      <div class="abs card card-red" style="left:830px; top:474px; width:340px; height:112px;">
        <div style="font-size:12px; font-weight:700; color:#DC2626; margin-bottom:6px;">③-C 결제 거절 / 명백한 실패</div>
        <div style="border-top:1px solid #FECACA; padding-top:6px; font-size:13px; line-height:1.55;">
          Order: <span class="code-chip">PAYMENT_PENDING</span> &nbsp; Attempt: <span class="code-chip" style="background:#FEF2F2; border-color:#DC2626;">FAILED</span>
        </div>
      </div>

      <!-- Recovery Box -->
      <div class="abs card" style="left:1250px; top:290px; width:280px; height:196px; border:2px dashed #B45309; background:#FFFBEB;">
        <div style="font-size:13px; font-weight:700; color:#B45309; margin-bottom:8px;">④ 상태 복구 (Webhook &amp; 조회 API)</div>
        <div class="c-body" style="font-size:12.5px;">
          • <span class="code-chip">UNKNOWN</span> 건과 오래 멈춘 <span class="code-chip">PROCESSING</span> 건이 대상<br/>
          • PG 실제 결과 확인 후 <span class="code-chip">SUCCEEDED</span> 또는 <span class="code-chip">FAILED</span> 전이<br/>
          • 여전히 미확정 시 주기적 재조회
        </div>
      </div>

      <!-- Invariant Callout -->
      <div class="abs callout-dark" style="left:80px; top:608px; width:1450px; height:86px;">
        <div class="callout-dark-head">⑤ 데이터 정합성 불변식 (Idempotency &amp; Monotonic Transition)</div>
        <div style="padding:10px 18px; font-size:13px; line-height:1.55;">
          복구 시 동일한 결제 결과가 중복 반영되거나, 늦게 도착한 Webhook/조회 결과가 이미 확정된 상태(<span class="code-chip">PAID</span> / <span class="code-chip">FAILED</span>)를 역전 덮어쓰기 하지 않도록 조건부 UPDATE를 강제한다.
        </div>
      </div>

      <svg class="overlay" viewBox="0 0 1600 900">
        ${ARROW_DEFS}
        <line x1="330" y1="388" x2="424" y2="388" stroke="#2563EB" stroke-width="3" marker-end="url(#arr-blue)" />
        <path d="M 690 364 L 760 364 L 760 254 L 824 254" fill="none" stroke="#059669" stroke-width="3" marker-end="url(#arr-green)" />
        <line x1="690" y1="392" x2="824" y2="392" stroke="#B45309" stroke-width="3" marker-end="url(#arr-amber)" />
        <path d="M 690 420 L 760 420 L 760 530 L 824 530" fill="none" stroke="#DC2626" stroke-width="3" marker-end="url(#arr-red)" />

        <!-- Dashed recovery arrows -->
        <line x1="1170" y1="392" x2="1244" y2="392" stroke="#B45309" stroke-width="2" stroke-dasharray="5 4" marker-end="url(#arr-amber)" />
        <path d="M 1390 290 L 1390 254 L 1176 254" fill="none" stroke="#059669" stroke-width="2" stroke-dasharray="5 4" marker-end="url(#arr-green)" />
        <path d="M 1390 486 L 1390 530 L 1176 530" fill="none" stroke="#DC2626" stroke-width="2" stroke-dasharray="5 4" marker-end="url(#arr-red)" />
        <path d="M 560 452 L 560 594 L 1360 594 L 1360 492" fill="none" stroke="#B45309" stroke-width="1.8" stroke-dasharray="5 4" marker-end="url(#arr-amber)" />
      </svg>`,
    legendHtml: `
      <span>──▶ 기본 상태 전이 (실선)</span>
      <span>- -▶ 복구 상태 전이 (점선)</span>
      <span><span class="num-p" style="background:#059669;">성공</span> PAID / SUCCEEDED</span>
      <span><span class="num-p" style="background:#B45309;">미확정</span> UNKNOWN</span>
      <span><span class="num-p" style="background:#DC2626;">실패</span> FAILED</span>`,
    notesHtml: `
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#2563EB;">1</span><div class="c-body"><strong>상태 조합 상자</strong> — 주문과 결제 시도 상태를 한 상자에 묶어 정합성 관계를 직관화한다.</div></div>
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#B45309;">3</span><div class="c-body"><strong>UNKNOWN 분리</strong> — 미확정을 실패와 분리해야 타임아웃 시 이중 출금 사고를 막는다.</div></div>
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#059669;">4</span><div class="c-body"><strong>복구 경로</strong> — UNKNOWN뿐 아니라 서버 크래시로 멈춘 PROCESSING 건도 함께 복구한다.</div></div>
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#17263C;">5</span><div class="c-body"><strong>단조 전이</strong> — 이미 종결된 상태를 늦게 도착한 복구 응답이 덮어쓰지 못하게 막는다.</div></div>`,
  },
  {
    file: "lecture-27.jpg",
    title: "Kafka 메시지 재시도와 Dead Letter Queue — 실패 분기 경로",
    subtitle: "일시적 장애(Retry Topic 백오프)와 영구적 독약 메시지(즉시 DLQ)를 분리해 파티션 정체를 막는다",
    outOfScope: "<strong>Kafka 브로커 클러스터링</strong> 및 ISR 복제 내부는 생략",
    bodyHtml: `
      <div class="abs stage-box" style="left:40px; top:112px; width:1520px; height:596px;"></div>

      <div class="abs card card-mint" style="left:70px; top:340px; width:210px; height:120px; text-align:center;"><div class="c-title">Main Topic</div><div class="c-sub">order.events<br/>정상 이벤트 소비</div></div>
      <div class="abs card card-blue" style="left:360px; top:340px; width:230px; height:120px; text-align:center;"><div class="c-title">Consumer &amp; Classifier</div><div class="c-sub">비즈니스 처리 후<br/>예외 성격 분류</div></div>

      <!-- Transient Branch (Top) -->
      <div class="abs amber-zone" style="left:690px; top:146px; width:836px; height:236px; padding:16px;">
        <div style="display:flex; align-items:center; gap:8px; margin-bottom:16px;"><span class="pill" style="background:#B45309;">일시적 오류 (Transient)</span><span style="font-size:13px; color:#475569;">네트워크 타임아웃 · 일시적 503</span></div>
        <div style="display:grid; grid-template-columns:repeat(3,1fr); gap:18px;">
          <div class="card card-amber" style="text-align:center;"><div class="c-title">Retry-1m Topic</div><div class="c-sub">1분 지연 후 재소비</div></div>
          <div class="card card-amber" style="text-align:center;"><div class="c-title">Retry-5m Topic</div><div class="c-sub">5분 지연 후 재소비</div></div>
          <div class="card card-amber" style="text-align:center;"><div class="c-title">Retry-30m Topic</div><div class="c-sub">최종 소진 시 DLQ 이동</div></div>
        </div>
        <div style="margin-top:16px; font-size:12.5px; color:#92400E;">• Main Consumer가 <span class="code-chip">while</span> 재시도로 멈추지 않게 별도 Retry 토픽으로 오프로드해 정상 메시지 지연을 차단한다.</div>
      </div>

      <!-- Permanent Branch (Bottom) -->
      <div class="abs red-zone" style="left:690px; top:418px; width:836px; height:256px; padding:16px;">
        <div style="display:flex; align-items:center; gap:8px; margin-bottom:16px;"><span class="pill" style="background:#DC2626;">영구적 오류 (Permanent / Poison Pill)</span><span style="font-size:13px; color:#475569;">JSON 파싱 에러 · 도메인 불능</span></div>
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:24px;">
          <div class="card card-red"><div class="c-title" style="color:#DC2626;">Dead Letter Queue (DLQ)</div><div class="c-sub">Retry 생략하고 즉시 격리 저장<br/>원본 Payload + 예외 Stacktrace 헤더 보관</div></div>
          <div class="card"><div class="c-title">Alert &amp; Replay Console</div><div class="c-sub">Slack/PagerDuty 즉시 경보<br/>버그 수정/페이로드 보정 후 재발행(Replay)</div></div>
        </div>
      </div>

      <svg class="overlay" viewBox="0 0 1600 900">
        ${ARROW_DEFS}
        <line x1="280" y1="400" x2="354" y2="400" stroke="#0F766E" stroke-width="3.5" marker-end="url(#arr-mint)" />
        <path d="M 590 374 L 640 374 L 640 250 L 684 250" fill="none" stroke="#B45309" stroke-width="3" marker-end="url(#arr-amber)" />
        <path d="M 590 426 L 640 426 L 640 540 L 684 540" fill="none" stroke="#DC2626" stroke-width="3" marker-end="url(#arr-red)" />
        <line x1="1102" y1="546" x2="1128" y2="546" stroke="#17263C" stroke-width="2.5" marker-end="url(#arr-ink)" />
        <path d="M 1400 304 L 1400 398 L 664 398 L 664 586 L 700 586" fill="none" stroke="#DC2626" stroke-width="2" stroke-dasharray="5 4" marker-end="url(#arr-red)" />
      </svg>`,
    legendHtml: `
      <span>──▶ 정상/재시도 분기</span>
      <span>- -▶ 재시도 소진 → DLQ 이관</span>
      <span><span class="num-p" style="background:#B45309;">일시적</span> Retry Topic 백오프</span>
      <span><span class="num-p" style="background:#DC2626;">영구적</span> 즉시 DLQ 격리</span>`,
    notesHtml: `
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#0F766E;">1</span><div class="c-body"><strong>파티션 정체 방지</strong> — 실패 메시지를 Retry 토픽으로 빼내야 후속 정상 메시지가 안 밀린다.</div></div>
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#B45309;">2</span><div class="c-body"><strong>지수 백오프</strong> — 1분·5분·30분 단계별 토픽으로 하류 복구 시간을 벌어준다.</div></div>
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#DC2626;">3</span><div class="c-body"><strong>Poison Pill 격리</strong> — 역직렬화 오류 등은 재시도해도 실패하므로 즉시 DLQ로 보낸다.</div></div>
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#17263C;">★</span><div class="c-body"><strong>Replay 운영</strong> — DLQ에는 원인과 헤더를 남겨 원인 수정 후 안전히 재처리한다.</div></div>`,
  },
  {
    file: "lecture-28.jpg",
    title: "RAG 기반 AI 상담 서비스 — 색인·검색·생성 파이프라인",
    subtitle: "오프라인 문서 색인(Ingestion)과 온라인 질의·검색·증강 생성(Inference)을 두 줄기로 분리해 표현한다",
    outOfScope: "<strong>LLM 파인튜닝 학습</strong> 및 사내 SSO 권한 동기화 배치는 제외",
    bodyHtml: `
      <!-- Top: Offline Ingestion -->
      <div class="abs stage-box" style="left:40px; top:112px; width:1520px; height:240px; padding:18px;">
        <div style="display:flex; align-items:center; gap:10px; margin-bottom:22px;">
          <span class="pill" style="background:#2563EB;">Offline Pipeline</span>
          <strong style="font-size:17px;">1. 문서 색인 파이프라인 (Document Ingestion)</strong>
        </div>
        <div style="display:grid; grid-template-columns:repeat(4,1fr); gap:48px;">
          <div class="card" style="height:122px; text-align:center;"><div class="c-title">사내 문서 · FAQ</div><div class="c-sub">PDF · Notion · Wiki<br/>변경 감지 수집</div></div>
          <div class="card card-blue-w" style="height:122px; text-align:center;"><div class="c-title">Chunking &amp; 메타</div><div class="c-sub">문단 단위 분할(Overlap)<br/>출처·권한 태그 부착</div></div>
          <div class="card card-blue-w" style="height:122px; text-align:center;"><div class="c-title">Embedding Model</div><div class="c-sub">텍스트 → 고차원 벡터<br/>의미 공간 변환</div></div>
          <div class="card card-mint" style="height:122px; text-align:center;"><div class="c-title">Vector DB (HNSW)</div><div class="c-sub">벡터 + 원문 청크 색인<br/>온·오프라인 공유 저장소</div></div>
        </div>
      </div>

      <!-- Bottom: Online Inference -->
      <div class="abs mint-zone" style="left:40px; top:380px; width:1520px; height:328px; padding:18px;">
        <div style="display:flex; align-items:center; gap:10px; margin-bottom:22px;">
          <span class="pill" style="background:#0F766E;">Online Pipeline</span>
          <strong style="font-size:17px;">2. 실시간 검색 &amp; 증강 생성 파이프라인 (Retrieval-Augmented Generation)</strong>
        </div>
        <div style="display:grid; grid-template-columns:repeat(5,1fr); gap:32px;">
          <div class="card" style="height:130px; text-align:center;"><div class="c-title">사용자 질의</div><div class="c-sub">질문 입력<br/>질의 임베딩 변환</div></div>
          <div class="card card-mint" style="height:130px; text-align:center;"><div class="c-title">Hybrid Search</div><div class="c-sub">Vector 유사도 +<br/>BM25 키워드 검색</div></div>
          <div class="card card-amber" style="height:130px; text-align:center;"><div class="c-title">Reranker</div><div class="c-sub">Top-K 문서 정밀 재정렬<br/>상위 근거 문맥 선별</div></div>
          <div class="card card-blue-w" style="height:130px; text-align:center;"><div class="c-title">Prompt 증강</div><div class="c-sub">근거 문맥 + 질문 결합<br/>답변 규칙 가드레일</div></div>
          <div class="card" style="height:130px; text-align:center; border-color:#059669;"><div class="c-title">LLM 응답 + 출처</div><div class="c-sub">환각 억제 답변 생성<br/>근거 문서 링크 반환</div></div>
        </div>
        <div class="abs" style="left:18px; right:18px; bottom:16px; height:38px; border-radius:8px; background:#FFFFFF; border:1px solid #0F766E; display:flex; align-items:center; justify-content:space-between; padding:0 16px; font-size:12.5px;">
          <strong>핵심 가드레일: 검색된 문서에 근거가 없으면 "확인할 수 없음"으로 응답해 환각(Hallucination)을 차단한다</strong>
          <span style="color:#0F766E; font-weight:700;">스트리밍 SSE 응답</span>
        </div>
      </div>

      <svg class="overlay" viewBox="0 0 1600 900">
        ${ARROW_DEFS}
        <!-- Offline arrows -->
        <line x1="396" y1="242" x2="438" y2="242" stroke="#2563EB" stroke-width="2.5" marker-end="url(#arr-blue)" />
        <line x1="776" y1="242" x2="818" y2="242" stroke="#2563EB" stroke-width="2.5" marker-end="url(#arr-blue)" />
        <line x1="1156" y1="242" x2="1198" y2="242" stroke="#0F766E" stroke-width="3" marker-end="url(#arr-mint)" />
        <!-- Online arrows -->
        <line x1="332" y1="518" x2="358" y2="518" stroke="#0F766E" stroke-width="2.5" marker-end="url(#arr-mint)" />
        <line x1="630" y1="518" x2="656" y2="518" stroke="#B45309" stroke-width="2.5" marker-end="url(#arr-amber)" />
        <line x1="928" y1="518" x2="954" y2="518" stroke="#2563EB" stroke-width="2.5" marker-end="url(#arr-blue)" />
        <line x1="1226" y1="518" x2="1252" y2="518" stroke="#059669" stroke-width="2.5" marker-end="url(#arr-green)" />
        <!-- Shared Vector DB dashed link -->
        <path d="M 1372 303 L 1372 366 L 494 366 L 494 448" fill="none" stroke="#0F766E" stroke-width="2" stroke-dasharray="5 4" marker-end="url(#arr-mint)" />
      </svg>`,
    legendHtml: `
      <span><span class="num-p" style="background:#2563EB;">Offline</span> 사전 문서 색인</span>
      <span><span class="num-p" style="background:#0F766E;">Online</span> 실시간 검색·생성</span>
      <span>- -▶ Vector DB 색인 조회</span>`,
    notesHtml: `
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#2563EB;">1</span><div class="c-body"><strong>이중 파이프라인</strong> — 느린 색인 작업과 빠른 실시간 추론을 분리해야 응답 지연을 지킨다.</div></div>
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#0F766E;">2</span><div class="c-body"><strong>Hybrid Search</strong> — 고유명사/에러코드는 BM25가, 문맥 의미는 벡터 검색이 상호 보완한다.</div></div>
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#B45309;">3</span><div class="c-body"><strong>Reranker</strong> — 상위 근거만 압축해 LLM 컨텍스트 노이즈와 토큰 비용을 줄인다.</div></div>
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#17263C;">★</span><div class="c-body"><strong>출처 반환</strong> — 답변마다 근거 문서 청크를 함께 노출해 신뢰성과 검증 가능성을 확보한다.</div></div>`,
  },
];

async function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: true,
    args: ["--no-sandbox", "--disable-setuid-sandbox"],
  });
  try {
    const page = await browser.newPage();
    await page.setViewport({ width: 1600, height: 900, deviceScaleFactor: 2 });
    for (const s of SLIDES) {
      await page.setContent(buildPage(s), { waitUntil: "load" });
      await page.screenshot({
        path: path.join(OUT_DIR, s.file),
        type: "jpeg",
        quality: 92,
      });
      console.log(`Rendered Light Editorial TVR: ${s.file}`);
    }
  } finally {
    await browser.close();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
