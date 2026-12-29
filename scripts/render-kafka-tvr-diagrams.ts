import fs from "node:fs";
import path from "node:path";
import puppeteer from "puppeteer-core";

const OUT_DIR = path.resolve(process.cwd(), "public/images/kafka-slides");
const CHROME_PATH =
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";

interface KafkaTvrSlide {
  file: string;
  title: string;
  subtitle: string;
  outOfScope?: string;
  bodyHtml: string;
  legendHtml: string;
  notesHtml: string;
}

function buildHtml(s: KafkaTvrSlide): string {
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
  .stage-box { border-radius: 10px; background: #F1F5F9; border: 1.5px solid #CBD5E1; }
  .dashed-box { border-radius: 10px; background: #F8FAFC; border: 1.5px dashed #94A3B8; }
  .mint-zone { border-radius: 12px; background: #F0FDFA; border: 2.5px solid #0F766E; }
  .red-zone { border-radius: 10px; background: #FEF2F2; border: 1.5px solid #FECACA; }
  .green-zone { border-radius: 10px; background: #ECFDF5; border: 1.5px solid #A7F3D0; }
  .amber-zone { border-radius: 10px; background: #FFFBEB; border: 1.5px solid #FDE68A; }
  .card {
    border-radius: 10px;
    background: #FFFFFF;
    border: 1.5px solid #17263C;
    padding: 12px 14px;
  }
  .card-blue { border-color: #2563EB; background: #EFF6FF; }
  .card-blue-w { border-color: #2563EB; background: #FFFFFF; }
  .card-amber { border-color: #B45309; background: #FFF7ED; }
  .card-mint { border: 2px solid #0F766E; background: #FFFFFF; }
  .card-red { border-color: #DC2626; background: #FFFFFF; }
  .card-green { border-color: #059669; background: #FFFFFF; }
  .card-legacy { border: 1.5px dashed #475569; background: #FFFFFF; }
  .c-title { font-size: 15.5px; font-weight: 700; color: #17263C; margin-bottom: 4px; }
  .c-sub { font-size: 12px; color: #64748B; line-height: 1.45; }
  .c-body { font-size: 12.5px; color: #17263C; line-height: 1.45; }
  .code-chip {
    display: inline-block;
    font-family: "SF Mono", Menlo, monospace;
    font-size: 11px;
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
    border: 1px solid #94A3B8; background: #FFFFFF; height: 24px;
    display: flex; align-items: center; justify-content: center; font-size: 11.5px;
  }
  .callout-dark { border-radius: 8px; background: #FFFFFF; border: 2px solid #17263C; overflow: hidden; }
  .callout-dark-head {
    height: 23px; background: #17263C; color: #FFFFFF; font-size: 12px; font-weight: 700;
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
  <div class="abs" style="left:40px; top:736px; right:40px; height:32px; display:flex; align-items:center; gap:20px; font-size:12px; color:#475569; border-top:1px solid #E2E8F0; padding-top:8px;">
    ${s.legendHtml}
  </div>
  <div class="abs" style="left:40px; top:782px; width:1520px; display:grid; grid-template-columns:repeat(4, 1fr); gap:20px;">
    ${s.notesHtml}
  </div>
  <div class="abs" style="right:40px; bottom:10px; font-size:11px; color:#94A3B8;">
    TVR Architecture Diagram · Apache Kafka Core &amp; Dual-Write Solution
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

const SLIDES: KafkaTvrSlide[] = [
  {
    file: "tvr-slide-02.jpg",
    title: "전통적 Message Queue vs Apache Kafka — 소비 모델 비교",
    subtitle: "브로커 주도 Push·삭제(Stateful)에서 컨슈머 주도 Pull·불변 커밋 로그(Stateless)로의 전환",
    outOfScope: "<strong>AMQP Exchange 세부 바인딩</strong> 및 RabbitMQ 클러스터링은 제외",
    bodyHtml: `
      <div class="abs red-zone" style="left:40px; top:112px; width:744px; height:596px; padding:20px;">
        <div style="display:flex; align-items:center; gap:10px;"><span class="pill" style="background:#DC2626;">전통적 MQ</span><strong style="font-size:18px;">Push 모델 · Stateful Broker (소비 후 삭제)</strong></div>
        <div class="card card-red" style="margin-top:24px; text-align:center;"><div class="c-title">Queue Broker (메시지 상태 추적)</div><div class="c-sub">메시지별 ACK 추적 → 소비 완료 시 큐에서 즉시 삭제</div></div>
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:16px; margin-top:76px;">
          <div class="card"><div class="c-title">Consumer A (과부하 위험)</div><div class="c-sub">Push 폭주 시 OOM/스레드 고갈</div></div>
          <div class="card card-legacy"><div class="c-title">신규 Consumer B</div><div class="c-sub">이미 삭제된 과거 데이터 Replay 불가</div></div>
        </div>
        <div class="callout-dark" style="margin-top:72px; border-color:#DC2626;"><div class="callout-dark-head" style="background:#DC2626;">구조적 한계</div><div style="padding:10px 14px; font-size:13px;">브로커가 소비자 상태를 관리해야 하므로 대량 팬아웃·시점 되감기 확장에 제약이 있다.</div></div>
      </div>

      <div class="abs mint-zone" style="left:816px; top:112px; width:744px; height:596px; padding:20px;">
        <div style="display:flex; align-items:center; gap:10px;"><span class="pill" style="background:#0F766E;">Apache Kafka</span><strong style="font-size:18px;">Pull 모델 · 불변 Commit Log (Offset Replay)</strong></div>
        <div class="card card-mint" style="margin-top:24px;">
          <div class="c-title" style="color:#0F766E;">Append-only Commit Log (retention 동안 보존)</div>
          <div style="display:grid; grid-template-columns:repeat(5,1fr); gap:6px; margin-top:8px;">
            <div class="tbl-cell">Offset 0</div><div class="tbl-cell">Offset 1</div><div class="tbl-cell">Offset 2</div><div class="tbl-cell">Offset 3</div><div class="tbl-cell" style="background:#EFF6FF; font-weight:700;">Offset 4</div>
          </div>
        </div>
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:16px; margin-top:76px;">
          <div class="card card-blue-w"><div class="c-title">Group A (주문)</div><div class="c-sub">자기 속도로 Offset 4 Pull</div></div>
          <div class="card card-mint"><div class="c-title">Group B (신규 분석)</div><div class="c-sub">Offset 0부터 과거 Replay 가능</div></div>
        </div>
        <div class="callout-dark" style="margin-top:72px; border-color:#0F766E;"><div class="callout-dark-head" style="background:#0F766E;">설계 이점</div><div style="padding:10px 14px; font-size:13px;">브로커가 소비 상태를 잊어버림으로써(Stateless) 자연스러운 Backpressure와 다중 구독이 열린다.</div></div>
      </div>

      <svg class="overlay" viewBox="0 0 1600 900">
        ${ARROW_DEFS}
        <line x1="250" y1="262" x2="250" y2="334" stroke="#DC2626" stroke-width="3.5" marker-end="url(#arr-red)" />
        <line x1="1010" y1="336" x2="1010" y2="276" stroke="#2563EB" stroke-width="3" marker-end="url(#arr-blue)" />
        <line x1="1380" y1="336" x2="1380" y2="276" stroke="#0F766E" stroke-width="3" stroke-dasharray="5 4" marker-end="url(#arr-mint)" />
      </svg>`,
    legendHtml: `<span><span class="num-p" style="background:#DC2626;">Push</span> 브로커 강제 전송</span><span><span class="num-p" style="background:#0F766E;">Pull</span> 컨슈머 poll() 주도 소비</span><span>- -▶ 과거 Offset Replay</span>`,
    notesHtml: `
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#DC2626;">1</span><div class="c-body"><strong>Push 과부하</strong> — 컨슈머 처리 여력과 무관하게 밀어내면 OOM이 난다.</div></div>
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#0F766E;">2</span><div class="c-body"><strong>Backpressure</strong> — Kafka는 컨슈머가 <span class="code-chip">poll()</span>로 자기 속도만큼만 가져간다.</div></div>
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#2563EB;">3</span><div class="c-body"><strong>독립 Offset</strong> — 그룹마다 다른 지점을 읽어도 서로 간섭하지 않는다.</div></div>
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#17263C;">★</span><div class="c-body"><strong>Replay</strong> — 장애 복구 시 Offset을 과거로 돌려 재처리할 수 있다.</div></div>`,
  },
  {
    file: "tvr-slide-03.jpg",
    title: "Topic · Partition 논리 뷰 & Disk Segment 물리 뷰",
    subtitle: "1GB 세그먼트 분할로 O(1) 만료 삭제를 구현하고, 4KB Sparse Index 이진 탐색으로 즉시 Seek한다",
    outOfScope: "<strong>Tiered Storage (S3 원격 오프로드)</strong> 계층은 제외",
    bodyHtml: `
      <div class="abs stage-box" style="left:40px; top:112px; width:560px; height:596px; padding:20px;">
        <div style="display:flex; align-items:center; gap:10px;"><span class="pill" style="background:#2563EB;">논리 뷰</span><strong style="font-size:17px;">Topic: order.events (Partitions 0..2)</strong></div>
        <div class="card card-blue-w" style="margin-top:24px;"><div class="c-title">Partition 0 (확대 대상)</div><div class="c-sub">Offset: 0 → 1 → 2 → … → 1042 (Append-only)</div></div>
        <div class="card" style="margin-top:18px;"><div class="c-title">Partition 1</div><div class="c-sub">Offset: 0 → 1 → … (동일 Key 순서 보장)</div></div>
        <div class="card" style="margin-top:18px;"><div class="c-title">Partition 2</div><div class="c-sub">Offset: 0 → 1 → … (병렬 확장 단위)</div></div>
        <div class="callout-dark" style="margin-top:38px;"><div class="callout-dark-head">파티션 핵심 규칙</div><div style="padding:10px 14px; font-size:12.5px;">• 순서는 단일 파티션 내에서만 보장된다.<br/>• 파티션 수는 늘릴 수는 있어도 줄일 수 없다.</div></div>
      </div>

      <div class="abs mint-zone" style="left:636px; top:112px; width:924px; height:596px; padding:20px;">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <div style="display:flex; align-items:center; gap:10px;"><span class="pill" style="background:#0F766E;">물리 뷰</span><strong style="font-size:17px;">/var/lib/kafka/data/order.events-0/ (1GB Segment 분할)</strong></div>
          <span class="pill" style="background:#FFFFFF; color:#0F766E; border:2px solid #0F766E;">Sparse Index</span>
        </div>

        <div style="display:grid; grid-template-columns:1fr 1fr; gap:18px; margin-top:20px;">
          <div class="card card-legacy"><div class="c-title">과거 Closed Segment (0000000.log)</div><div class="c-sub">읽기 전용(Immutable) · Retention 만료 시 OS <span class="code-chip">unlink</span>로 <strong>O(1) 통째 삭제</strong></div></div>
          <div class="card card-mint"><div class="c-title" style="color:#0F766E;">Active Segment (00001000.log)</div><div class="c-sub">현재 쓰기가 일어나는 유일한 파일 (기본 1GB 도달 시 롤링)</div></div>
        </div>

        <div style="display:grid; grid-template-columns:1fr 1.2fr; gap:24px; margin-top:26px;">
          <div class="card card-blue-w">
            <div class="c-title" style="color:#2563EB;">.index (4KB 간격 Sparse Index)</div>
            <div style="display:grid; grid-template-columns:1fr 1fr; margin-top:8px;">
              <div class="tbl-cell" style="background:#F1F5F9; font-weight:700;">상대 Offset</div><div class="tbl-cell" style="background:#F1F5F9; font-weight:700;">물리 Position</div>
              <div class="tbl-cell">1000</div><div class="tbl-cell">0</div>
              <div class="tbl-cell" style="background:#EFF6FF; font-weight:700;">1040</div><div class="tbl-cell" style="background:#EFF6FF; font-weight:700;">8492</div>
              <div class="tbl-cell">1080</div><div class="tbl-cell">16904</div>
            </div>
          </div>
          <div class="card">
            <div class="c-title">.log (실제 메시지 바이트 스트림)</div>
            <div class="c-sub" style="margin-top:8px; line-height:1.6;">
              ① 메모리 상주 <span class="code-chip">.index</span>를 이진 탐색해 <span class="code-chip">1040 → pos 8492</span> 점프<br/>
              ② <span class="code-chip">8492</span>부터 2건만 순차 스캔해 <strong>Offset 1042</strong> 즉시 획득!<br/>
              ③ <span class="code-chip">.timeindex</span>는 시각 기준 Seek 담당
            </div>
          </div>
        </div>
      </div>

      <svg class="overlay" viewBox="0 0 1600 900">
        ${ARROW_DEFS}
        <path d="M 580 218 L 630 218" fill="none" stroke="#0F766E" stroke-width="2.5" stroke-dasharray="5 4" marker-end="url(#arr-mint)" />
        <line x1="1014" y1="454" x2="1056" y2="454" stroke="#2563EB" stroke-width="3" marker-end="url(#arr-blue)" />
      </svg>`,
    legendHtml: `<span><span class="num-p" style="background:#2563EB;">Sparse Index</span> 4KB마다 1건만 인덱싱</span><span>- -▶ 논리 파티션 → 물리 세그먼트 매핑</span><span>──▶ 이진 탐색 후 순차 Seek</span>`,
    notesHtml: `
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#2563EB;">1</span><div class="c-body"><strong>세그먼트 분할</strong> — 1GB마다 파일을 쪼개야 만료 시 앞부분 절단 없이 O(1) 삭제한다.</div></div>
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#0F766E;">2</span><div class="c-body"><strong>Sparse Index</strong> — 인덱스를 작게 유지해 OS Page Cache에 통째로 올려둔다.</div></div>
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#B45309;">3</span><div class="c-body"><strong>.timeindex</strong> — <span class="code-chip">--to-datetime</span> Replay 시 타임스탬프로 시작 오프셋을 찾는다.</div></div>
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#17263C;">★</span><div class="c-body"><strong>FD 주의</strong> — 파티션이 수천 개면 열린 파일 디스크립터 한도(ulimit)를 늘려야 한다.</div></div>`,
  },
  {
    file: "tvr-slide-04.jpg",
    title: "전통적 I/O vs Kafka Zero-copy DMA (sendfile())",
    subtitle: "커널 Page Cache에서 JVM 유저 공간을 건너뛰고 NIC로 직송해 복사와 Context Switch를 절반으로 줄인다",
    outOfScope: "<strong>Broker ↔ Consumer TLS 활성화 시</strong> 유저 공간 암호화로 Zero-copy 우회됨",
    bodyHtml: `
      <!-- Top: Traditional I/O -->
      <div class="abs red-zone" style="left:40px; top:112px; width:1520px; height:270px; padding:18px;">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <div style="display:flex; align-items:center; gap:10px;"><span class="pill" style="background:#DC2626;">전통적 I/O</span><strong style="font-size:17px;">read() + write() — 4회 데이터 복사 · 4회 Context Switch</strong></div>
          <span style="font-size:13px; color:#991B1B; font-weight:700;">JVM 힙 버퍼 할당 + GC 부하 발생</span>
        </div>
        <div style="display:grid; grid-template-columns:repeat(4,1fr); gap:48px; margin-top:26px;">
          <div class="card"><div class="c-title">1. Disk (Segment)</div><div class="c-sub">원본 데이터</div></div>
          <div class="card"><div class="c-title">2. Kernel Page Cache</div><div class="c-sub">DMA 복사 #1</div></div>
          <div class="card card-red"><div class="c-title" style="color:#DC2626;">3. User Space (JVM)</div><div class="c-sub">CPU 복사 #2 · Switch 왕복</div></div>
          <div class="card"><div class="c-title">4. Socket Buffer → NIC</div><div class="c-sub">CPU 복사 #3 + DMA #4</div></div>
        </div>
      </div>

      <!-- Bottom: Zero-copy -->
      <div class="abs mint-zone" style="left:40px; top:408px; width:1520px; height:300px; padding:18px;">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <div style="display:flex; align-items:center; gap:10px;"><span class="pill" style="background:#0F766E;">Zero-copy</span><strong style="font-size:17px;">sendfile() — 2회 DMA 복사 · 2회 Context Switch (JVM 완전 우회)</strong></div>
          <span class="pill" style="background:#FFFFFF; color:#0F766E; border:2px solid #0F766E;">OS Page Cache 활용</span>
        </div>
        <div style="display:grid; grid-template-columns:1fr 1.2fr 1fr; gap:70px; margin-top:26px;">
          <div class="card"><div class="c-title">1. Disk (Segment)</div><div class="c-sub">순차 Read-ahead</div></div>
          <div class="card card-mint"><div class="c-title" style="color:#0F766E;">2. OS Page Cache (커널)</div><div class="c-sub">JVM Heap 4~6GB만 쓰고 남는 RAM 전부 캐싱</div></div>
          <div class="card card-mint"><div class="c-title" style="color:#0F766E;">3. NIC (네트워크 카드)</div><div class="c-sub">커널에서 직접 DMA Gather 전송</div></div>
        </div>
        <div class="abs" style="left:18px; right:18px; bottom:16px; height:40px; border-radius:8px; background:#FFFFFF; border:1px solid #0F766E; display:flex; align-items:center; justify-content:space-between; padding:0 16px; font-size:13px;">
          <strong>권장 JVM 설정: 64GB RAM 머신 기준 <span class="code-chip">-Xms6g -Xmx6g</span>로 제한해 나머지 ~58GB를 Page Cache로 양보한다</strong>
          <span style="color:#0F766E; font-weight:700;">GC Pause 최소화</span>
        </div>
      </div>

      <svg class="overlay" viewBox="0 0 1600 900">
        ${ARROW_DEFS}
        <line x1="396" y1="242" x2="438" y2="242" stroke="#DC2626" stroke-width="2.5" marker-end="url(#arr-red)" />
        <line x1="776" y1="242" x2="818" y2="242" stroke="#DC2626" stroke-width="2.5" marker-end="url(#arr-red)" />
        <line x1="1156" y1="242" x2="1198" y2="242" stroke="#DC2626" stroke-width="2.5" marker-end="url(#arr-red)" />

        <line x1="484" y1="538" x2="548" y2="538" stroke="#0F766E" stroke-width="3.5" marker-end="url(#arr-mint)" />
        <line x1="1038" y1="538" x2="1102" y2="538" stroke="#0F766E" stroke-width="5" marker-end="url(#arr-mint)" />
      </svg>`,
    legendHtml: `<span><span class="num-p" style="background:#DC2626;">4회 복사</span> 유저 공간 경유 병목</span><span><span class="num-p" style="background:#0F766E;">2회 DMA</span> sendfile() 커널 직송</span>`,
    notesHtml: `
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#DC2626;">1</span><div class="c-body"><strong>불필요한 복사 제거</strong> — 브로커는 메시지를 수정하지 않으므로 JVM에 올릴 필요가 없다.</div></div>
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#0F766E;">2</span><div class="c-body"><strong>Page Cache Hit</strong> — 실시간 컨슈머는 디스크 없이 RAM의 Page Cache에서 즉시 읽는다.</div></div>
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#2563EB;">3</span><div class="c-body"><strong>작은 Heap</strong> — 힙이 크면 GC만 길어지고 Page Cache가 좁아진다. 4~6GB가 정석.</div></div>
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#B45309;">!</span><div class="c-body"><strong>TLS 주의</strong> — 브로커 직접 TLS는 sendfile을 끈다.</div></div>`,
  },
  {
    file: "tvr-slide-05.jpg",
    title: "Producer 내부 파이프라인 & Batching 최적화",
    subtitle: "send() 호출 스레드와 Sender I/O 스레드를 RecordAccumulator 배치 버퍼로 분리한다",
    outOfScope: "<strong>커스텀 Serializer(Avro/Protobuf)</strong> 스키마 레지스트리 연동은 제외",
    bodyHtml: `
      <div class="abs stage-box" style="left:40px; top:112px; width:1520px; height:596px; padding:20px;">
        <div style="display:grid; grid-template-columns:repeat(5,1fr); gap:24px; margin-top:40px;">
          <div class="card card-blue-w" style="height:140px;"><div class="c-title">1. send() 호출</div><div class="c-sub">비즈니스 스레드<br/><span class="code-chip">.get()</span> 동기 대기 금지</div></div>
          <div class="card card-blue-w" style="height:140px;"><div class="c-title">2. Serializer</div><div class="c-sub">Key / Value<br/>Byte Array 변환</div></div>
          <div class="card card-amber" style="height:140px;"><div class="c-title">3. Partitioner</div><div class="c-sub">Key 해시 또는<br/>Sticky Partitioner</div></div>
          <div class="card card-mint" style="height:140px;"><div class="c-title" style="color:#0F766E;">4. RecordAccumulator</div><div class="c-sub">파티션별 Batch Deque<br/><span class="code-chip">buffer.memory=32MB</span></div></div>
          <div class="card" style="height:140px;"><div class="c-title">5. Sender Thread</div><div class="c-sub">비동기 I/O 전송<br/>압축(<span class="code-chip">lz4/zstd</span>)</div></div>
        </div>

        <div style="display:grid; grid-template-columns:1fr 1fr; gap:24px; margin-top:64px;">
          <div class="card card-mint">
            <div class="c-title" style="color:#0F766E;">배치 전송 트리거 2가지 조건 (OR)</div>
            <div class="c-body" style="margin-top:6px;">• <strong>크기 도달:</strong> <span class="code-chip">batch.size</span> (16KB → 64KB 권장)가 가득 찼을 때<br/>• <strong>시간 만료:</strong> <span class="code-chip">linger.ms</span> (0ms → 5~20ms 권장) 대기 후 즉시 전송</div>
          </div>
          <div class="card card-amber">
            <div class="c-title" style="color:#B45309;">장애 시 WAS 보호 (<span class="code-chip">max.block.ms</span>)</div>
            <div class="c-body" style="margin-top:6px;">• <span class="code-chip">buffer.memory</span> 고갈 시 기본 60초 블로킹 → WAS 스레드 고갈 위험<br/>• 웹 API에서는 <span class="code-chip">max.block.ms=2000~3000</span>으로 Fail-Fast 설정</div>
          </div>
        </div>
      </div>
      <svg class="overlay" viewBox="0 0 1600 900">
        ${ARROW_DEFS}
        <line x1="336" y1="242" x2="354" y2="242" stroke="#2563EB" stroke-width="2.5" marker-end="url(#arr-blue)" />
        <line x1="634" y1="242" x2="652" y2="242" stroke="#B45309" stroke-width="2.5" marker-end="url(#arr-amber)" />
        <line x1="932" y1="242" x2="950" y2="242" stroke="#0F766E" stroke-width="3" marker-end="url(#arr-mint)" />
        <line x1="1230" y1="242" x2="1248" y2="242" stroke="#17263C" stroke-width="3" stroke-dasharray="5 4" marker-end="url(#arr-ink)" />
      </svg>`,
    legendHtml: `<span>──▶ 호출 스레드 동기 준비</span><span>- -▶ Sender 비동기 배치 전송</span><span><span class="num-p" style="background:#0F766E;">배칭</span> batch.size OR linger.ms</span>`,
    notesHtml: `
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#2563EB;">1</span><div class="c-body"><strong>비동기 원칙</strong> — <span class="code-chip">send().get()</span>을 매번 부르면 배칭이 꺼져 처리량이 1/100로 준다.</div></div>
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#B45309;">2</span><div class="c-body"><strong>Sticky</strong> — 키가 없으면 배치가 찰 때까지 한 파티션에 모아 압축 효율을 높인다.</div></div>
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#0F766E;">3</span><div class="c-body"><strong>linger.ms</strong> — 10ms만 기다려도 네트워크 RPC와 브로커 CPU를 대폭 아낀다.</div></div>
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#17263C;">4</span><div class="c-body"><strong>Fail-Fast</strong> — <span class="code-chip">max.block.ms</span>를 줄여 브로커 장애가 WAS로 번지지 않게 막는다.</div></div>`,
  },
  {
    file: "tvr-slide-06.jpg",
    title: "Replication, ISR & 내구성 골든 조합 (RF=3 · min.isr=2 · acks=all)",
    subtitle: "Leader-Follower 복제와 High Watermark(HW)로 1대 장애 시 무중단·무손실을 동시에 달성한다",
    outOfScope: "<strong>KRaft 컨트롤러 선출</strong> 상세는 7강에서 분리",
    bodyHtml: `
      <div class="abs mint-zone" style="left:40px; top:112px; width:1520px; height:596px; padding:20px;">
        <div style="display:grid; grid-template-columns:1fr 1.6fr; gap:24px; margin-top:16px;">
          <div class="card card-blue-w" style="height:260px;">
            <div class="c-title" style="color:#2563EB;">Producer (<span class="code-chip">acks=all</span>, <span class="code-chip">idempotence=true</span>)</div>
            <div class="c-body" style="margin-top:12px;">
              • Leader에 기록 후 <strong>현재 ISR 전원</strong> 복제 완료까지 대기<br/>
              • 주의: <span class="code-chip">min.insync.replicas=1</span>이면 Leader 혼자 남았을 때도 ACK를 주어 유실됨!<br/>
              • 따라서 <span class="code-chip">min.isr=2</span>가 반드시 짝을 이뤄야 함
            </div>
          </div>

          <div style="display:grid; grid-template-columns:repeat(3,1fr); gap:16px;">
            <div class="card card-mint" style="height:260px;"><span class="pill" style="background:#0F766E;">ISR · Leader</span><div class="c-title" style="margin-top:10px;">Broker 1</div><div class="c-sub">쓰기/읽기 전담<br/>LEO: 105<br/><strong>HW: 104</strong></div></div>
            <div class="card card-mint" style="height:260px;"><span class="pill" style="background:#0F766E;">ISR · Follower</span><div class="c-title" style="margin-top:10px;">Broker 2</div><div class="c-sub">실시간 Fetch 복제<br/>LEO: 104<br/>(정상 동기화)</div></div>
            <div class="card card-amber" style="height:260px;"><span class="pill" style="background:#B45309;">Out-of-Sync</span><div class="c-title" style="margin-top:10px;">Broker 3</div><div class="c-sub">네트워크 지연으로<br/>ISR 집합에서 제외<br/>(쓰기 지연 차단)</div></div>
          </div>
        </div>

        <div class="callout-dark" style="margin-top:34px;">
          <div class="callout-dark-head">골든 조합 검증: replication.factor=3 + min.insync.replicas=2 + acks=all + unclean.leader.election=false</div>
          <div style="padding:12px 18px; display:grid; grid-template-columns:repeat(3,1fr); gap:16px; font-size:13px;">
            <div><strong>정상 (ISR=3):</strong> 정상 쓰기·읽기</div>
            <div><strong>1대 장애 (ISR=2 ≥ 2):</strong> 무중단 쓰기·유실 0</div>
            <div><strong>2대 장애 (ISR=1 &lt; 2):</strong> 쓰기 거부(NotEnoughReplicas)로 유실 차단</div>
          </div>
        </div>
      </div>`,
    legendHtml: `<span><span class="num-p" style="background:#0F766E;">ISR</span> 동기화 완료 레플리카 집합</span><span><span class="num-p" style="background:#B45309;">Lag</span> ISR 제외된 지연 팔로워</span><span><strong>HW:</strong> 컨슈머가 읽을 수 있는 안전 상한선</span>`,
    notesHtml: `
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#2563EB;">1</span><div class="c-body"><strong>acks=all 함정</strong> — ISR이 1개일 때 <span class="code-chip">min.isr=1</span>이면 사실상 acks=1과 같다.</div></div>
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#0F766E;">2</span><div class="c-body"><strong>min.isr=2</strong> — 3대 중 1대 패치·장애를 버티면서도 최소 2곳 기록을 강제한다.</div></div>
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#B45309;">3</span><div class="c-body"><strong>High Watermark</strong> — 모든 ISR에 복제된 Offset까지만 컨슈머에 노출한다.</div></div>
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#DC2626;">4</span><div class="c-body"><strong>unclean=false</strong> — 뒤처진 팔로워가 리더가 되어 데이터를 날리는 사고를 막는다.</div></div>`,
  },
  {
    file: "tvr-slide-07.jpg",
    title: "ZooKeeper에서 KRaft(__cluster_metadata)로의 진화",
    subtitle: "외부 ZooKeeper를 제거하고 Raft 기반 내부 메타데이터 토픽으로 단일화해 복구 속도와 확장성을 높였다",
    outOfScope: "<strong>ZooKeeper → KRaft 마이그레이션</strong> 롤링 절차 상세는 제외",
    bodyHtml: `
      <div class="abs red-zone" style="left:40px; top:112px; width:744px; height:596px; padding:20px;">
        <span class="pill" style="background:#DC2626;">Legacy (2.x)</span>
        <h3 style="margin-top:10px; font-size:18px;">ZooKeeper + Active Controller 이원화</h3>
        <div class="card card-red" style="margin-top:24px;"><div class="c-title">외부 ZooKeeper 앙상블</div><div class="c-sub">별도 JVM·운영·보안 관리, Watch 병목(~20만 파티션 한계)</div></div>
        <div class="card" style="margin-top:24px;"><div class="c-title">Active Controller 장애 시</div><div class="c-sub">새 컨트롤러가 ZK에서 전체 메타데이터를 처음부터 재로딩 → <strong>수십 초~수 분 정지</strong></div></div>
      </div>

      <div class="abs mint-zone" style="left:816px; top:112px; width:744px; height:596px; padding:20px;">
        <span class="pill" style="background:#0F766E;">KRaft (3.x / 4.x 표준)</span>
        <h3 style="margin-top:10px; font-size:18px;">Raft 쿼럼 + <span class="code-chip">__cluster_metadata</span> 단일화</h3>
        <div class="card card-mint" style="margin-top:24px;"><div class="c-title" style="color:#0F766E;">Controller Quorum (홀수 3대/5대 Raft 합의)</div><div class="c-sub">모든 상태 변경을 내부 <span class="code-chip">__cluster_metadata</span> 로그로 복제</div></div>
        <div class="card card-blue-w" style="margin-top:24px;"><div class="c-title">Standby Controllers (Warm 상태 유지)</div><div class="c-sub">로그를 실시간 복제해 메모리에 최신 상태 유지 → <strong>밀리초 Failover</strong> &amp; 수백만 파티션 지원</div></div>
      </div>`,
    legendHtml: `<span><span class="num-p" style="background:#DC2626;">ZK 모드</span> 메타데이터 이원화</span><span><span class="num-p" style="background:#0F766E;">KRaft</span> 이벤트 로그 기반 단일 합의</span>`,
    notesHtml: `
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#DC2626;">1</span><div class="c-body"><strong>이원화 제거</strong> — ZK와 컨트롤러 메모리 불일치·Split-Brain 위험을 없앴다.</div></div>
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#0F766E;">2</span><div class="c-body"><strong>즉시 전환</strong> — Standby가 이미 로그를 따라가므로 장애 시 재로딩이 없다.</div></div>
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#2563EB;">3</span><div class="c-body"><strong>역할 분리</strong> — 운영에서는 Broker와 Controller(홀수 3/5대) 노드를 분리한다.</div></div>
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#17263C;">★</span><div class="c-body"><strong>Kafka 4.0</strong> — ZooKeeper 지원이 완전히 제거되어 KRaft가 유일한 아키텍처다.</div></div>`,
  },
  {
    file: "tvr-slide-08.jpg",
    title: "Consumer Group 병렬성 상한 & Offset Commit 함정",
    subtitle: "파티션 수 >= 컨슈머 수 규칙과, 자동 커밋(enable.auto.commit=true) 유실 vs 수동 커밋 정합성",
    outOfScope: "<strong>리밸런싱 프로토콜 내부</strong>는 9강에서 분리",
    bodyHtml: `
      <div class="abs stage-box" style="left:40px; top:112px; width:744px; height:596px; padding:20px;">
        <span class="pill" style="background:#2563EB;">병렬성 상한선</span>
        <h3 style="margin-top:10px; font-size:17px;">파티션 3개 vs 컨슈머 4대 → 1대는 반드시 유휴(Idle)</h3>
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:24px; margin-top:26px;">
          <div style="display:flex; flex-direction:column; gap:14px;">
            <div class="card card-mint"><div class="c-title">Partition 0</div></div>
            <div class="card card-mint"><div class="c-title">Partition 1</div></div>
            <div class="card card-mint"><div class="c-title">Partition 2</div></div>
          </div>
          <div style="display:flex; flex-direction:column; gap:12px;">
            <div class="card card-blue-w"><div class="c-title">Consumer 1</div><div class="c-sub">P0 전담</div></div>
            <div class="card card-blue-w"><div class="c-title">Consumer 2</div><div class="c-sub">P1 전담</div></div>
            <div class="card card-blue-w"><div class="c-title">Consumer 3</div><div class="c-sub">P2 전담</div></div>
            <div class="card card-legacy"><div class="c-title" style="color:#DC2626;">Consumer 4 (Idle)</div><div class="c-sub">할당 파티션 없음</div></div>
          </div>
        </div>
      </div>

      <div class="abs amber-zone" style="left:816px; top:112px; width:744px; height:596px; padding:20px;">
        <span class="pill" style="background:#B45309;">Offset Commit 함정</span>
        <h3 style="margin-top:10px; font-size:17px;">Auto Commit 유실 vs 수동 커밋 + 멱등 Consumer</h3>
        <div class="card card-red" style="margin-top:24px;"><div class="c-title" style="color:#DC2626;">위험: <span class="code-chip">enable.auto.commit=true</span> (5초 주기)</div><div class="c-sub">100건 <span class="code-chip">poll()</span> 후 30건만 DB 저장한 상태에서 5초 타이머로 100번 오프셋이 먼저 커밋되고 죽으면 → <strong>70건 영구 유실</strong></div></div>
        <div class="card card-green" style="margin-top:24px;"><div class="c-title" style="color:#059669;">권장: <span class="code-chip">enable.auto.commit=false</span> + 수동 커밋</div><div class="c-sub">DB 처리 완료 후 <span class="code-chip">commitAsync()</span> (종료 시 <span class="code-chip">commitSync()</span>) → 유실 0 + <span class="code-chip">event_id</span> 멱등 처리로 중복 방어</div></div>
        <div class="callout-dark" style="margin-top:24px;"><div class="callout-dark-head">max.poll.interval.ms (기본 5분)</div><div style="padding:10px 14px; font-size:12.5px;">배치 처리 시간이 5분을 넘으면 좀비로 간주되어 강제 리밸런싱되므로 <span class="code-chip">max.poll.records</span>를 조절한다.</div></div>
      </div>`,
    legendHtml: `<span><span class="num-p" style="background:#2563EB;">1:1 매핑</span> 1 파티션 = 그룹 내 1 컨슈머</span><span><span class="num-p" style="background:#059669;">수동 커밋</span> 처리 완료 후 오프셋 확정</span>`,
    notesHtml: `
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#2563EB;">1</span><div class="c-body"><strong>파티션=상한선</strong> — 컨슈머만 늘린다고 빨라지지 않는다. 파티션 수가 최대 동시성이다.</div></div>
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#DC2626;">2</span><div class="c-body"><strong>Auto Commit 금지</strong> — 정합성 서비스는 반드시 <span class="code-chip">enable.auto.commit=false</span>.</div></div>
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#059669;">3</span><div class="c-body"><strong>Async+Sync</strong> — 평소 비동기 커밋으로 속도를 내고 종료/리밸런스 때만 동기 커밋한다.</div></div>
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#B45309;">4</span><div class="c-body"><strong>Poll 시간</strong> — 외부 API가 느리면 <span class="code-chip">max.poll.records</span>를 낮춰 추방을 막는다.</div></div>`,
  },
  {
    file: "tvr-slide-09.jpg",
    title: "Rebalancing: Eager(Stop-the-World) vs Cooperative Sticky",
    subtitle: "파드 1대 재시작 시 전체 소비가 멈추는 Eager를 버리고 점진적 이동 + Static Membership으로 무중단 소비를 지킨다",
    outOfScope: "<strong>Consumer 내부 스레드 풀</strong> 비동기 병렬 처리 구조는 제외",
    bodyHtml: `
      <div class="abs red-zone" style="left:40px; top:112px; width:744px; height:596px; padding:20px;">
        <span class="pill" style="background:#DC2626;">Eager (Stop-the-World)</span>
        <h3 style="margin-top:10px; font-size:18px;">전체 파티션 반납 후 재할당 (소비 전면 정지)</h3>
        <div class="card card-red" style="margin-top:24px;"><div class="c-title">1) 파드 1대 롤링 재시작 발생</div><div class="c-sub">그룹 내 모든 컨슈머가 기존 P0~P5 소유권 전부 반납</div></div>
        <div class="card" style="margin-top:22px;"><div class="c-title">2) 전체 소비 중단 (Stop-the-World)</div><div class="c-sub">재할당 완료까지 수십 초 동안 모든 파티션 소비 멈춤 → Lag 폭증</div></div>
      </div>

      <div class="abs mint-zone" style="left:816px; top:112px; width:744px; height:596px; padding:20px;">
        <span class="pill" style="background:#0F766E;">Cooperative Sticky + Static Membership</span>
        <h3 style="margin-top:10px; font-size:18px;">이동 파티션만 점진 교체 (나머지 무중단 소비)</h3>
        <div class="card card-mint" style="margin-top:24px;"><div class="c-title" style="color:#0F766E;">1) <span class="code-chip">CooperativeStickyAssignor</span></div><div class="c-sub">이동이 필요한 P4만 1차 반납 후 2차 라운드에 배정 · <strong>P0~P3, P5는 계속 소비!</strong></div></div>
        <div class="card card-blue-w" style="margin-top:22px;"><div class="c-title">2) Static Membership (<span class="code-chip">group.instance.id</span>)</div><div class="c-sub"><span class="code-chip">session.timeout.ms</span>(45초) 내 빠른 재시작 시 리밸런싱 자체를 생략</div></div>
      </div>`,
    legendHtml: `<span><span class="num-p" style="background:#DC2626;">Eager</span> 전체 정지 후 재할당</span><span><span class="num-p" style="background:#0F766E;">Cooperative</span> 부분 이동 + 무중단 소비</span>`,
    notesHtml: `
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#DC2626;">1</span><div class="c-body"><strong>전체 정지 회피</strong> — 규모가 큰 컨슈머 그룹일수록 Eager 리밸런싱 피해가 크다.</div></div>
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#0F766E;">2</span><div class="c-body"><strong>Cooperative Sticky</strong> — 2단계 라운드로 split-brain 없이 부분 파티션만 옮긴다.</div></div>
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#2563EB;">3</span><div class="c-body"><strong>Static ID</strong> — K8s 롤링 배포 시 <span class="code-chip">group.instance.id</span>로 불필요한 리밸런싱을 건너뛴다.</div></div>
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#B45309;">!</span><div class="c-body"><strong>Revoke 훅</strong> — 파티션 반환 직전 처리된 오프셋을 <span class="code-chip">commitSync</span>로 저장한다.</div></div>`,
  },
  {
    file: "tvr-slide-10.jpg",
    title: "전달 보장과 Exactly-Once Semantics (EOS)",
    subtitle: "Idempotent Producer(PID+Seq), Transaction Coordinator(2PC), read_committed 3박자로 Kafka 내부 EOS를 완성한다",
    outOfScope: "<strong>외부 DB(MySQL)와의 통합 2PC</strong>는 불가 → Outbox+CDC로 해결(13강)",
    bodyHtml: `
      <div class="abs stage-box" style="left:40px; top:112px; width:1520px; height:596px; padding:20px;">
        <div style="display:grid; grid-template-columns:repeat(3,1fr); gap:28px; margin-top:24px;">
          <div class="card card-blue-w" style="height:260px;">
            <span class="pill" style="background:#2563EB;">1단계 · Idempotent Producer</span>
            <div class="c-title" style="margin-top:12px;">PID + Sequence Number</div>
            <div class="c-body" style="margin-top:8px;">네트워크 타임아웃 재시도 시 브로커가 <span class="code-chip">(PID, Seq)</span> 중복을 감지해 정확히 1번만 저장한다.</div>
          </div>
          <div class="card card-amber" style="height:260px;">
            <span class="pill" style="background:#B45309;">2단계 · Transactional API</span>
            <div class="c-title" style="margin-top:12px;">Transaction Coordinator (2PC)</div>
            <div class="c-body" style="margin-top:8px;">출력 토픽 쓰기와 <span class="code-chip">sendOffsetsToTransaction</span>을 묶고, <span class="code-chip">transactional.id</span> Epoch로 좀비를 펜싱한다.</div>
          </div>
          <div class="card card-mint" style="height:260px;">
            <span class="pill" style="background:#0F766E;">3단계 · read_committed</span>
            <div class="c-title" style="margin-top:12px;">Consumer 격리 &amp; LSO</div>
            <div class="c-body" style="margin-top:8px;">컨슈머는 <span class="code-chip">COMMIT</span> 마커가 찍힌 메시지만 읽고 <span class="code-chip">ABORT</span>된 롤백 메시지는 건너뛴다.</div>
          </div>
        </div>
        <div class="callout-dark" style="margin-top:40px;">
          <div class="callout-dark-head">EOS의 적용 경계: Kafka ↔ Kafka (Kafka Streams) vs Kafka ↔ 외부 RDBMS</div>
          <div style="padding:12px 18px; font-size:13px;">• Kafka 내부 스트림 가공은 <span class="code-chip">exactly_once_v2</span>로 완전 보장된다.<br/>• 하지만 DB 저장은 Kafka 트랜잭션 밖이므로 <strong>At-least-once + 멱등 Consumer (<span class="code-chip">event_id</span>)</strong> 조합을 쓴다.</div>
        </div>
      </div>`,
    legendHtml: `<span><span class="num-p" style="background:#2563EB;">PID+Seq</span> 재시도 중복 제거</span><span><span class="num-p" style="background:#B45309;">2PC</span> 쓰기+오프셋 원자 커밋</span><span><span class="num-p" style="background:#0F766E;">read_committed</span> ABORT 필터링</span>`,
    notesHtml: `
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#2563EB;">1</span><div class="c-body"><strong>멱등 프로듀서</strong> — Kafka 3.x부터 기본 활성화되어 단일 파티션 재시도 중복을 막는다.</div></div>
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#B45309;">2</span><div class="c-body"><strong>Zombie Fencing</strong> — 동일 <span class="code-chip">transactional.id</span> Epoch 증가로 구 인스턴스 커밋을 막는다.</div></div>
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#0F766E;">3</span><div class="c-body"><strong>read_committed</strong> — 미설정 시 롤백된 메시지까지 읽히므로 EOS 필수 옵션이다.</div></div>
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#DC2626;">!</span><div class="c-body"><strong>경계 인식</strong> — 외부 DB 연동 정합성은 EOS가 아닌 Outbox + 멱등성으로 푼다.</div></div>`,
  },
  {
    file: "tvr-slide-11.jpg",
    title: "Log Compaction & Tombstone (value=null) 패턴",
    subtitle: "시간 기반 삭제 대신 동일 Key의 최신 상태만 영구 보존하고, 삭제는 Tombstone 레코드로 전파한다",
    outOfScope: "<strong>Cleaner 스레드 메모리 튜닝</strong> 상세 수치는 제외",
    bodyHtml: `
      <div class="abs stage-box" style="left:40px; top:112px; width:744px; height:596px; padding:20px;">
        <span class="pill" style="background:#475569;">Compaction 이전 (Closed Segments)</span>
        <div class="card" style="margin-top:20px;">
          <div style="display:grid; grid-template-columns:80px 120px 1fr; gap:2px;">
            <div class="tbl-cell" style="background:#F1F5F9; font-weight:700;">Offset</div><div class="tbl-cell" style="background:#F1F5F9; font-weight:700;">Key</div><div class="tbl-cell" style="background:#F1F5F9; font-weight:700;">Value</div>
            <div class="tbl-cell">0</div><div class="tbl-cell">user:1</div><div class="tbl-cell">grade: SILVER (구버전)</div>
            <div class="tbl-cell">1</div><div class="tbl-cell">user:2</div><div class="tbl-cell">grade: GOLD</div>
            <div class="tbl-cell" style="background:#EFF6FF;">2</div><div class="tbl-cell" style="background:#EFF6FF;">user:1</div><div class="tbl-cell" style="background:#EFF6FF; font-weight:700;">grade: VIP (최신)</div>
            <div class="tbl-cell" style="background:#FEF2F2;">3</div><div class="tbl-cell" style="background:#FEF2F2;">user:2</div><div class="tbl-cell" style="background:#FEF2F2; color:#DC2626; font-weight:700;">null (Tombstone)</div>
          </div>
        </div>
      </div>

      <div class="abs mint-zone" style="left:816px; top:112px; width:744px; height:596px; padding:20px;">
        <span class="pill" style="background:#0F766E;">Compaction 이후 (<span class="code-chip" style="color:#17263C;">cleanup.policy=compact</span>)</span>
        <div class="card card-mint" style="margin-top:20px;">
          <div style="display:grid; grid-template-columns:80px 120px 1fr; gap:2px;">
            <div class="tbl-cell" style="background:#F1F5F9; font-weight:700;">Offset</div><div class="tbl-cell" style="background:#F1F5F9; font-weight:700;">Key</div><div class="tbl-cell" style="background:#F1F5F9; font-weight:700;">Value (Offset 번호 유지)</div>
            <div class="tbl-cell" style="background:#EFF6FF;">2</div><div class="tbl-cell" style="background:#EFF6FF;">user:1</div><div class="tbl-cell" style="background:#EFF6FF; font-weight:700;">grade: VIP만 보존</div>
            <div class="tbl-cell" style="background:#FEF2F2;">3</div><div class="tbl-cell" style="background:#FEF2F2;">user:2</div><div class="tbl-cell" style="background:#FEF2F2; color:#DC2626;">24h 후 최종 제거 (<span class="code-chip">delete.retention.ms</span>)</div>
          </div>
        </div>
        <div class="callout-dark" style="margin-top:24px;"><div class="callout-dark-head">Tombstone과 delete.retention.ms</div><div style="padding:10px 14px; font-size:12.5px;">지연된 컨슈머가 삭제 이벤트를 놓치지 않도록 Tombstone(<span class="code-chip">value=null</span>)은 24시간 동안 유지된 뒤 최종 소멸된다.</div></div>
      </div>`,
    legendHtml: `<span><span class="num-p" style="background:#0F766E;">Compact</span> Key별 최신 Offset만 유지</span><span><span class="num-p" style="background:#DC2626;">Tombstone</span> value=null 삭제 전파</span>`,
    notesHtml: `
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#0F766E;">1</span><div class="c-body"><strong>상태 스냅샷</strong> — 신규 서비스가 처음부터 읽으면 DB 덤프 없이 최신 상태를 복원한다.</div></div>
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#DC2626;">2</span><div class="c-body"><strong>Tombstone</strong> — <span class="code-chip">value=null</span>을 보내야 구독 캐시에서도 해당 키가 삭제된다.</div></div>
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#2563EB;">3</span><div class="c-body"><strong>Key 필수</strong> — <span class="code-chip">compact</span> 토픽에서 key=null 메시지를 보내면 쓰기가 거부된다.</div></div>
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#B45309;">4</span><div class="c-body"><strong>Active 보호</strong> — 현재 쓰기 중인 Active Segment는 압축 대상에서 제외된다.</div></div>`,
  },
  {
    file: "tvr-slide-12.jpg",
    title: "Non-blocking Retry & Dead Letter Queue (DLQ)",
    subtitle: "Poison Pill 1건 때문에 파티션 전체가 멈추지 않도록 Retry 토픽과 DLQ로 비동기 우회시킨다",
    outOfScope: "<strong>DLQ 관리자 UI</strong> 및 수동 보정 백오피스 상세는 제외",
    bodyHtml: `
      <div class="abs stage-box" style="left:40px; top:112px; width:1520px; height:596px;"></div>
      <div class="abs card card-mint" style="left:70px; top:340px; width:210px; height:120px; text-align:center;"><div class="c-title">Main Topic</div><div class="c-sub">order.events<br/>정상 흐름 유지</div></div>
      <div class="abs card card-blue" style="left:360px; top:340px; width:230px; height:120px; text-align:center;"><div class="c-title">Main Consumer</div><div class="c-sub">실패 시 즉시 우회<br/>(Blocking sleep 금지)</div></div>

      <div class="abs amber-zone" style="left:690px; top:146px; width:836px; height:236px; padding:16px;">
        <div style="display:flex; align-items:center; gap:8px; margin-bottom:16px;"><span class="pill" style="background:#B45309;">일시적 오류 (Transient)</span><span style="font-size:13px; color:#475569;">Timeout · 일시적 503</span></div>
        <div style="display:grid; grid-template-columns:repeat(3,1fr); gap:18px;">
          <div class="card card-amber" style="text-align:center;"><div class="c-title">retry-1m</div><div class="c-sub">1분 뒤 재소비</div></div>
          <div class="card card-amber" style="text-align:center;"><div class="c-title">retry-5m</div><div class="c-sub">5분 뒤 재소비</div></div>
          <div class="card card-amber" style="text-align:center;"><div class="c-title">retry-30m</div><div class="c-sub">소진 시 DLQ 이관</div></div>
        </div>
      </div>

      <div class="abs red-zone" style="left:690px; top:418px; width:836px; height:256px; padding:16px;">
        <div style="display:flex; align-items:center; gap:8px; margin-bottom:16px;"><span class="pill" style="background:#DC2626;">영구적 오류 (Poison Pill)</span><span style="font-size:13px; color:#475569;">JSON 파싱 · 스키마 불일치</span></div>
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:24px;">
          <div class="card card-red"><div class="c-title" style="color:#DC2626;">Dead Letter Queue (DLQ)</div><div class="c-sub">Retry 없이 즉시 격리 + 예외 헤더 보존</div></div>
          <div class="card"><div class="c-title">Alert &amp; Replay</div><div class="c-sub">경보 발송 후 버그 수정·재발행</div></div>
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
    legendHtml: `<span>──▶ 실패 유형별 분기</span><span>- -▶ 재시도 소진 → DLQ 이관</span><span><span class="num-p" style="background:#B45309;">Retry</span> 일시적 장애 우회</span><span><span class="num-p" style="background:#DC2626;">DLQ</span> 영구 오류 즉시 격리</span>`,
    notesHtml: `
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#0F766E;">1</span><div class="c-body"><strong>정체 차단</strong> — 실패 건을 Retry 토픽으로 빼내야 정상 메시지 수만 건이 안 밀린다.</div></div>
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#B45309;">2</span><div class="c-body"><strong>백오프</strong> — 1분·5분·30분 단계로 하류 서버가 회복할 시간을 벌어준다.</div></div>
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#DC2626;">3</span><div class="c-body"><strong>역직렬화 방어</strong> — <span class="code-chip">ErrorHandlingDeserializer</span>로 깨진 JSON 루프를 막는다.</div></div>
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#17263C;">!</span><div class="c-body"><strong>순서 트레이드오프</strong> — 우회 시 동일 Key 역전을 막는 버전 가드가 필요하다.</div></div>`,
  },
  {
    file: "tvr-slide-13.jpg",
    title: "Dual Write 해법: Transactional Outbox + Debezium CDC",
    subtitle: "단일 로컬 DB 트랜잭션에 비즈니스·Outbox 테이블을 함께 커밋하고, Binlog CDC로 유실 없이 Kafka에 발행한다",
    outOfScope: "<strong>2PC(XA) 분산 트랜잭션</strong>은 성능·락 병목으로 배제",
    bodyHtml: `
      <div class="abs stage-box" style="left:40px; top:112px; width:460px; height:596px; padding:20px;">
        <span class="pill" style="background:#2563EB;">1. 로컬 ACID 트랜잭션</span>
        <div class="card card-blue-w" style="margin-top:20px;"><div class="c-title">Order Service (WAS)</div><div class="c-sub">Kafka 직접 호출 안 함 · 커넥션 즉시 반납</div></div>
        <div class="card card-blue" style="margin-top:34px; border-width:2.5px;">
          <div class="c-title" style="color:#2563EB;">RDBMS (단일 TX 경계)</div>
          <div style="margin-top:10px; display:flex; flex-direction:column; gap:10px;">
            <div class="card"><div class="c-title">① orders 테이블</div><div class="c-sub">INSERT status='PAID'</div></div>
            <div class="card"><div class="c-title">② outbox_events 테이블</div><div class="c-sub">INSERT event_id='evt-9981'</div></div>
          </div>
        </div>
      </div>

      <div class="abs amber-zone" style="left:532px; top:112px; width:480px; height:596px; padding:20px;">
        <span class="pill" style="background:#B45309;">2. Binlog Tail · CDC</span>
        <div class="card card-amber" style="margin-top:20px;"><div class="c-title">DB Transaction Log (Binlog / WAL)</div><div class="c-sub">커밋된 변경 순서를 그대로 기록</div></div>
        <div class="card" style="margin-top:46px; border-color:#B45309;"><div class="c-title">Debezium CDC + EventRouter SMT</div><div class="c-sub">• 폴링 SELECT 부하 0<br/>• 수십 ms 지연으로 Kafka 발행<br/>• Outbox 행 정리로 테이블 비대화 방지</div></div>
      </div>

      <div class="abs mint-zone" style="left:1044px; top:112px; width:516px; height:596px; padding:20px;">
        <span class="pill" style="background:#0F766E;">3. Kafka &amp; 멱등 Consumer</span>
        <div class="card card-mint" style="margin-top:20px;"><div class="c-title" style="color:#0F766E;">Kafka Topic (<span class="code-chip">order.events</span>)</div><div class="c-sub">At-least-once 보장 발행</div></div>
        <div class="card card-green" style="margin-top:46px;"><div class="c-title" style="color:#059669;">Delivery / Inventory Consumer</div><div class="c-sub">단일 DB TX 안에서 <span class="code-chip">processed_events(event_id)</span> PK INSERT + 재고 차감 → <strong>중복 실행 0</strong></div></div>
      </div>

      <svg class="overlay" viewBox="0 0 1600 900">
        ${ARROW_DEFS}
        <line x1="270" y1="264" x2="270" y2="294" stroke="#2563EB" stroke-width="3.5" marker-end="url(#arr-blue)" />
        <line x1="484" y1="360" x2="548" y2="360" stroke="#B45309" stroke-width="3" stroke-dasharray="5 4" marker-end="url(#arr-amber)" />
        <line x1="772" y1="264" x2="772" y2="306" stroke="#B45309" stroke-width="3" marker-end="url(#arr-amber)" />
        <line x1="996" y1="360" x2="1060" y2="360" stroke="#0F766E" stroke-width="3.5" marker-end="url(#arr-mint)" />
        <line x1="1302" y1="264" x2="1302" y2="306" stroke="#059669" stroke-width="3" marker-end="url(#arr-green)" />
      </svg>`,
    legendHtml: `<span><span class="num-p" style="background:#2563EB;">단일 TX</span> Domain + Outbox 원자 커밋</span><span>- -▶ Binlog/WAL 비동기 구독</span><span><span class="num-p" style="background:#059669;">멱등성</span> processed_events PK 방어</span>`,
    notesHtml: `
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#2563EB;">1</span><div class="c-body"><strong>유실 원천 차단</strong> — DB 커밋이 되면 Outbox 이벤트도 100% 함께 존재한다.</div></div>
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#B45309;">2</span><div class="c-body"><strong>폴링 제거</strong> — Debezium이 Binlog를 읽어 OLTP 쿼리 부하 없이 실시간 발행한다.</div></div>
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#059669;">3</span><div class="c-body"><strong>멱등 소비</strong> — CDC 재시작 중복은 컨슈머 DB의 <span class="code-chip">event_id</span> 유니크 키가 막는다.</div></div>
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#17263C;">★</span><div class="c-body"><strong>커넥션 보호</strong> — 트랜잭션 안에 네트워크 호출이 없어 DB 커넥션 풀을 지킨다.</div></div>`,
  },
  {
    file: "tvr-slide-14.jpg",
    title: "종합: Kafka 아키텍처 트레이드오프 매트릭스",
    subtitle: "금융 원장 · 대용량 로그 · 실시간 알림 · 마이크로서비스 EDA 4대 워크로드별 최적 조합을 선택한다",
    outOfScope: "<strong>멀티 리전 MirrorMaker2</strong> 액티브-액티브 복제 구성은 제외",
    bodyHtml: `
      <div style="display:grid; grid-template-columns:1fr 1fr; gap:20px; position:absolute; left:40px; top:112px; width:1520px; height:596px;">
        <div class="mint-zone" style="padding:20px;">
          <span class="pill" style="background:#0F766E;">1. 금융 · 결제 · 주문 원장 (무손실 최우선)</span>
          <div class="card card-mint" style="margin-top:14px;"><div class="c-title">Producer &amp; Broker</div><div class="c-body"><span class="code-chip">acks=all</span> · <span class="code-chip">idempotence=true</span> · <span class="code-chip">RF=3, min.isr=2</span></div></div>
          <div class="card" style="margin-top:12px;"><div class="c-title">정합성 &amp; Consumer</div><div class="c-body">Outbox + Debezium CDC · 수동 커밋 + <span class="code-chip">event_id</span> 멱등 DB</div></div>
        </div>

        <div class="stage-box" style="padding:20px;">
          <span class="pill" style="background:#2563EB;">2. 로그 · 클릭스트림 · IoT (초고처리량)</span>
          <div class="card card-blue-w" style="margin-top:14px;"><div class="c-title">Producer &amp; 압축</div><div class="c-body"><span class="code-chip">acks=1</span> · <span class="code-chip">linger.ms=30~50</span> · <span class="code-chip">batch=128KB+</span> · <span class="code-chip">zstd</span></div></div>
          <div class="card" style="margin-top:12px;"><div class="c-title">트레이드오프</div><div class="c-body">드문 Leader 급사 시 소량 유실 수용 대신 대역폭·비용 절반 절감</div></div>
        </div>

        <div class="amber-zone" style="padding:20px;">
          <span class="pill" style="background:#B45309;">3. 실시간 알림 · 채팅 (초저지연)</span>
          <div class="card card-amber" style="margin-top:14px;"><div class="c-title">Producer &amp; Assignor</div><div class="c-body"><span class="code-chip">linger.ms=0</span> · <span class="code-chip">acks=1</span> · <span class="code-chip">CooperativeStickyAssignor</span></div></div>
          <div class="card" style="margin-top:12px;"><div class="c-title">장애 격리</div><div class="c-body">Non-blocking Retry / DLQ로 p99 지연 10ms대 방어</div></div>
        </div>

        <div class="stage-box" style="padding:20px; border-color:#17263C;">
          <span class="pill" style="background:#17263C;">4. Kafka → Kafka 스트림 집계 (EOS)</span>
          <div class="card" style="margin-top:14px;"><div class="c-title">Streams &amp; Transaction</div><div class="c-body"><span class="code-chip">processing.guarantee=exactly_once_v2</span> · <span class="code-chip">read_committed</span></div></div>
          <div class="card" style="margin-top:12px;"><div class="c-title">상태 저장소</div><div class="c-body">Changelog 토픽(<span class="code-chip">compact</span>) + KRaft 기반 대규모 파티션 운영</div></div>
        </div>
      </div>`,
    legendHtml: `<span><span class="num-p" style="background:#0F766E;">원장</span> 무손실·Outbox</span><span><span class="num-p" style="background:#2563EB;">로그</span> 배칭·zstd 압축</span><span><span class="num-p" style="background:#B45309;">실시간</span> linger=0·무중단 리밸런싱</span><span><span class="num-p" style="background:#17263C;">Streams</span> 내부 EOS</span>`,
    notesHtml: `
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#0F766E;">1</span><div class="c-body"><strong>만능 설정 없음</strong> — 동일 클러스터에서도 토픽 목적별로 프로파일을 나눈다.</div></div>
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#2563EB;">2</span><div class="c-body"><strong>처리량 ↔ 지연</strong> — <span class="code-chip">linger.ms</span>를 키우면 TPS는 오르고 단건 지연은 는다.</div></div>
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#B45309;">3</span><div class="c-body"><strong>내구성 ↔ 비용</strong> — <span class="code-chip">acks=all, RF=3</span>은 안전하지만 복제 I/O 비용을 치른다.</div></div>
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#17263C;">★</span><div class="c-body"><strong>핵심 공식</strong> — Append-only + Zero-copy + Cooperative Sticky + Outbox/CDC.</div></div>`,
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
      await page.setContent(buildHtml(s), { waitUntil: "load" });
      await page.screenshot({
        path: path.join(OUT_DIR, s.file),
        type: "jpeg",
        quality: 92,
      });
      console.log(`Rendered Kafka TVR: ${s.file}`);
    }
  } finally {
    await browser.close();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
