import fs from "node:fs";
import path from "node:path";
import puppeteer from "puppeteer-core";

const OUT_DIR = path.resolve(process.cwd(), "public/images/k8s-slides");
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
  .blue-zone {
    border-radius: 10px;
    background: #EFF6FF;
    border: 1.5px solid #BFDBFE;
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
  .card-amber-w { border-color: #B45309; background: #FFFFFF; }
  .card-mint { border: 2px solid #0F766E; background: #FFFFFF; }
  .card-red { border-color: #DC2626; background: #FFFFFF; }
  .card-green { border-color: #059669; background: #FFFFFF; }
  .card-legacy { border: 1.5px dashed #475569; background: #FFFFFF; }
  .c-title { font-size: 15.5px; font-weight: 700; color: #17263C; margin-bottom: 4px; line-height: 1.3; }
  .c-sub { font-size: 12.5px; color: #475569; line-height: 1.45; }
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
    color: #FFFFFF; font-size: 11.5px; font-weight: 700;
    display: inline-flex; align-items: center; justify-content: center; flex-shrink: 0;
  }
  .num-p {
    height: 22px; padding: 0 9px; border-radius: 999px;
    color: #FFFFFF; font-size: 11.5px; font-weight: 700;
    display: inline-flex; align-items: center; justify-content: center; flex-shrink: 0;
    white-space: nowrap;
  }
  .tbl-cell {
    border: 1px solid #CBD5E1; background: #FFFFFF; height: 26px;
    display: flex; align-items: center; justify-content: center; font-size: 11.5px;
    padding: 0 6px;
  }
  .callout-dark {
    border-radius: 8px; background: #FFFFFF; border: 2px solid #17263C; overflow: hidden;
  }
  .callout-dark-head {
    height: 24px; background: #17263C; color: #FFFFFF; font-size: 12px; font-weight: 700;
    display: flex; align-items: center; justify-content: center; padding: 0 10px;
  }
  .flow-tag {
    border-radius: 999px;
    background: #FFFFFF;
    border: 1px solid #CBD5E1;
    padding: 2px 9px;
    font-size: 11.5px;
    font-weight: 700;
    color: #17263C;
    display: inline-flex;
    align-items: center;
    gap: 5px;
    white-space: nowrap;
  }
  svg.overlay { position: absolute; inset: 0; width: 1600px; height: 900px; pointer-events: none; }
</style>
</head>
<body>
  <div class="abs" style="left:40px; top:22px; font-size:26px; font-weight:800; color:#17263C; letter-spacing:-0.02em;">
    ${s.title}
  </div>
  <div class="abs" style="left:40px; top:64px; max-width:960px; font-size:15.5px; color:#475569; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">
    ${s.subtitle}
  </div>
  ${
    s.outOfScope
      ? `<div class="abs" style="right:40px; top:62px; height:24px; display:flex; align-items:center; gap:8px;">
           <span class="pill" style="background:#64748B;">범위 밖</span>
           <span style="font-size:13px; color:#17263C;">${s.outOfScope}</span>
         </div>`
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
    TVR Architecture Diagram · Kubernetes Core &amp; Troubleshooting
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
  // SLIDE 02
  {
    file: "tvr-slide-02.jpg",
    title: "클러스터 마스터 청사진: Control Plane & Worker Node",
    subtitle: "모든 상태를 kube-apiserver → etcd로 수렴시키고, 컨트롤러와 워커는 Watch로 비동기 반응한다",
    outOfScope: "<strong>CNI 패킷 터널링</strong> 및 CSI 볼륨 드라이버 내부는 별도 장에서 분리",
    bodyHtml: `
      <!-- Left: Control Plane -->
      <div class="abs stage-box" style="left:40px; top:112px; width:746px; height:602px;"></div>
      <div class="abs pill" style="left:60px; top:128px; background:#17263C;">Control Plane</div>
      <div class="abs" style="left:176px; top:128px; height:24px; display:flex; align-items:center; font-size:15.5px; font-weight:700;">클러스터 두뇌 (Static Pod · HA 3대)</div>

      <!-- Left col inside Control Plane: etcd + scheduler + controller-manager -->
      <div class="abs card card-mint" style="left:62px; top:174px; width:320px; height:214px;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
          <span class="c-title" style="color:#0F766E; margin:0;">etcd (Raft Quorum 3/5)</span>
          <span class="num-p" style="background:#0F766E;">State DB</span>
        </div>
        <div style="display:grid; grid-template-columns:1.25fr 0.6fr 0.85fr; margin-top:6px;">
          <div class="tbl-cell" style="background:#F0FDFA; font-weight:700;">Key Prefix</div>
          <div class="tbl-cell" style="background:#F0FDFA; font-weight:700;">Rev</div>
          <div class="tbl-cell" style="background:#F0FDFA; font-weight:700;">State</div>
          <div class="tbl-cell">/registry/pods/a</div><div class="tbl-cell">1042</div><div class="tbl-cell">Pending</div>
          <div class="tbl-cell">/registry/leases/c</div><div class="tbl-cell">1043</div><div class="tbl-cell">Leader</div>
        </div>
        <div class="c-sub" style="margin-top:8px;">과반수 <span class="code-chip">fsync</span> 합의 · 10ms+ 지연 시 Watch 정체</div>
      </div>

      <div class="abs card card-blue-w" style="left:62px; top:412px; width:320px; height:128px;">
        <div class="c-title" style="color:#2563EB;">kube-scheduler</div>
        <div class="c-sub">Pending Pod 감지 → Filtering · Scoring 후<br/><span class="code-chip">spec.nodeName</span> 바인딩 (직접 기동 X)</div>
      </div>

      <div class="abs card card-amber" style="left:62px; top:562px; width:320px; height:130px;">
        <div class="c-title" style="color:#B45309;">kube-controller-manager</div>
        <div class="c-sub">ReplicaSet · Node · EndpointSlice 루프<br/><span class="code-chip">Lease</span> Leader Election으로 Active 1대 쓰기</div>
      </div>

      <!-- Right col inside Control Plane: kube-apiserver (Mint Highlight Hub) -->
      <div class="abs mint-zone" style="left:486px; top:174px; width:280px; height:366px; padding:16px;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
          <span class="pill" style="background:#0F766E;">유일 관문 Hub</span>
          <span class="code-chip">:6443</span>
        </div>
        <div class="c-title" style="font-size:17px; color:#0F766E;">kube-apiserver</div>
        <div class="c-body" style="margin-top:8px;">
          • AuthN · AuthZ(RBAC)<br/>
          • Admission Webhook<br/>
          • <span class="code-chip">LIST</span>(초기 1회) 후<br/>
          &nbsp;&nbsp;<span class="code-chip">HTTP/2 WATCH</span> 팬아웃
        </div>
        <div class="callout-dark" style="margin-top:16px;">
          <div class="callout-dark-head">Informer 로컬 캐시</div>
          <div style="padding:7px 10px; font-size:11.5px; line-height:1.4;">직접 폴링 금지 → <span class="code-chip">resourceVersion</span> 델타만 수신해 etcd 보호</div>
        </div>
      </div>

      <!-- kubectl external trigger card at bottom-right of Control Plane -->
      <div class="abs card" style="left:486px; top:562px; width:280px; height:130px;">
        <div class="c-title">Admin / kubectl / CI</div>
        <div class="c-sub">선언적 YAML <span class="code-chip">apply</span> 요청<br/>API Server를 거치지 않고 etcd/kubelet 직접 호출 없음</div>
      </div>

      <!-- Right: Worker Nodes -->
      <div class="abs stage-box" style="left:844px; top:112px; width:716px; height:602px;"></div>
      <div class="abs pill" style="left:864px; top:128px; background:#2563EB;">Worker Nodes</div>
      <div class="abs" style="left:986px; top:128px; height:24px; display:flex; align-items:center; font-size:15.5px; font-weight:700;">실행 수족 (대표 Node #1 확대 + #2..N 풀)</div>

      <!-- Representative Worker Node #1 (sibling .abs elements) -->
      <div class="abs blue-zone" style="left:866px; top:174px; width:672px; height:382px; padding:14px;">
        <div style="font-size:13.5px; font-weight:700; color:#1D4ED8;">Worker Node #1 (대표 인스턴스 상세)</div>
      </div>

      <div class="abs card card-blue-w" style="left:886px; top:214px; width:276px; height:146px;">
        <div class="c-title" style="color:#2563EB;">kubelet (노드 에이전트)</div>
        <div class="c-sub">자기 노드에 바인딩된 Pod Watch<br/>CRI 컨테이너 기동 · Probe 감시<br/>노드 상태 Heartbeat 보고</div>
      </div>

      <div class="abs card card-amber" style="left:886px; top:384px; width:276px; height:150px;">
        <div class="c-title" style="color:#B45309;">kube-proxy</div>
        <div class="c-sub">Service &amp; EndpointSlices Watch<br/><span class="code-chip">iptables</span> / <span class="code-chip">IPVS</span> / <span class="code-chip">eBPF</span><br/>커널 DNAT 라우팅 규칙 갱신</div>
      </div>

      <div class="abs dashed-box" style="left:1244px; top:214px; width:274px; height:320px; padding:14px;">
        <div class="c-title">CRI (containerd) &amp; 커널</div>
        <div class="card card-mint" style="margin-top:10px; padding:10px 12px;">
          <div class="c-title" style="font-size:14px;">Pod A (pause + app)</div>
          <div class="c-sub">netns · cgroups 격리 실행</div>
        </div>
        <div class="card card-mint" style="margin-top:10px; padding:10px 12px;">
          <div class="c-title" style="font-size:14px;">Pod B (pause + app)</div>
          <div class="c-sub">Ready → EndpointSlices 등록</div>
        </div>
        <div class="c-sub" style="margin-top:10px;">커널 Netfilter: Service VIP → Pod IP</div>
      </div>

      <!-- Stacked background nodes -->
      <div class="abs card card-legacy" style="left:878px; top:574px; width:652px; height:112px; background:#F8FAFC;"></div>
      <div class="abs card card-legacy" style="left:872px; top:580px; width:652px; height:112px; background:#F8FAFC;"></div>
      <div class="abs card card-legacy" style="left:866px; top:586px; width:652px; height:106px;">
        <div class="c-title">Worker Node #2 .. #N (수평 확장 풀)</div>
        <div class="c-sub">Control Plane 일시 단절 시에도 이미 내려받은 Pod 스펙과 커널 네트워크 규칙은 유지되어 기존 서비스 트래픽은 멈추지 않는다.</div>
      </div>

      <svg class="overlay" viewBox="0 0 1600 900">
        ${ARROW_DEFS}
        <!-- kubectl -> apiserver -->
        <line x1="626" y1="562" x2="626" y2="546" stroke="#17263C" stroke-width="3" marker-end="url(#arr-ink)" />
        <!-- apiserver <-> etcd -->
        <line x1="486" y1="280" x2="388" y2="280" stroke="#0F766E" stroke-width="3.5" marker-end="url(#arr-mint)" />
        <!-- apiserver <-> scheduler -->
        <line x1="486" y1="454" x2="388" y2="454" stroke="#2563EB" stroke-width="2" stroke-dasharray="5 4" marker-end="url(#arr-blue)" />
        <line x1="382" y1="504" x2="480" y2="504" stroke="#2563EB" stroke-width="3" marker-end="url(#arr-blue)" />
        <!-- apiserver <-> controller-manager (clean elbow around x=434) -->
        <path d="M 486 528 L 434 528 L 434 628 L 388 628" fill="none" stroke="#B45309" stroke-width="2" stroke-dasharray="5 4" marker-end="url(#arr-amber)" />
        <!-- apiserver -> kubelet & kube-proxy across stage gap (x=766 -> 886) -->
        <line x1="766" y1="286" x2="880" y2="286" stroke="#2563EB" stroke-width="2.5" stroke-dasharray="5 4" marker-end="url(#arr-blue)" />
        <path d="M 766 346 L 814 346 L 814 460 L 880 460" fill="none" stroke="#B45309" stroke-width="2.5" stroke-dasharray="5 4" marker-end="url(#arr-amber)" />
        <!-- kubelet -> CRI/Pods & kube-proxy -> Netfilter -->
        <line x1="1162" y1="288" x2="1238" y2="288" stroke="#2563EB" stroke-width="3" marker-end="url(#arr-blue)" />
        <line x1="1162" y1="460" x2="1238" y2="460" stroke="#B45309" stroke-width="3" marker-end="url(#arr-amber)" />
      </svg>

      <!-- Separated clean badges -->
      <div class="abs flow-tag" style="left:396px; top:242px;"><span class="num-c" style="background:#0F766E;">1</span> Raft</div>
      <div class="abs flow-tag" style="left:394px; top:416px;"><span class="num-c" style="background:#2563EB;">2</span> 바인딩</div>
      <div class="abs flow-tag" style="left:770px; top:250px;"><span class="num-c" style="background:#2563EB;">3</span> Watch</div>
      <div class="abs flow-tag" style="left:774px; top:468px;"><span class="num-p" style="background:#B45309;">3-a</span> SVC</div>
      <div class="abs flow-tag" style="left:1170px; top:250px;"><span class="num-c" style="background:#2563EB;">4</span> CRI</div>
      <div class="abs flow-tag" style="left:1170px; top:422px;"><span class="num-c" style="background:#B45309;">5</span> NAT</div>`,
    legendHtml: `
      <span>──▶ 동기 쓰기/바인딩/실행</span>
      <span>- -▶ HTTP/2 Watch 델타 스트림</span>
      <span><span class="num-p" style="background:#0F766E;">Hub</span> kube-apiserver + etcd 중심</span>
      <span><span class="num-p" style="background:#2563EB;">Worker</span> 노드 에이전트</span>`,
    notesHtml: `
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#0F766E;">1</span><div class="c-body"><strong>유일 상태 저장소</strong> — 모든 변경은 API Server를 거쳐 etcd Raft 과반수 합의로 확정된다.</div></div>
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#2563EB;">2</span><div class="c-body"><strong>역할 분리</strong> — 스케줄러는 <span class="code-chip">nodeName</span>만 채우고 실제 기동은 kubelet이 맡는다.</div></div>
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#2563EB;">3</span><div class="c-body"><strong>List-Watch</strong> — 초기 1회 LIST 후 델타만 수신해 수천 노드 환경의 폴링 폭주를 막는다.</div></div>
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#B45309;">5</span><div class="c-body"><strong>대규모 병목</strong> — Service가 수천 개를 넘으면 iptables 대신 IPVS/eBPF 모드로 전환한다.</div></div>`,
  },

  // SLIDE 03
  {
    file: "tvr-slide-03.jpg",
    title: "쿠버네티스의 원자적 단위: Pod 라이프사이클과 내부 구조",
    subtitle: "Pause 컨테이너가 Network/IPC 네임스페이스를 붙잡고, Init·Main·Sidecar·Ephemeral이 단계별로 동작한다",
    outOfScope: "<strong>스케줄러 노드 배치 알고리즘</strong> 및 레지스트리 이미지 레이어 Pull 상세 제외",
    bodyHtml: `
      <!-- Top Phase Strip -->
      <div class="abs stage-box" style="left:40px; top:112px; width:1520px; height:106px;"></div>
      <div class="abs pill" style="left:60px; top:124px; background:#17263C;">Pod Phase &amp; Ready</div>
      <div class="abs card card-amber-w" style="left:60px; top:156px; width:300px; height:50px; padding:8px 12px;"><div class="c-title" style="font-size:13.5px;">Pending (대기/Pull)</div></div>
      <div class="abs card card-blue-w" style="left:440px; top:156px; width:310px; height:50px; padding:8px 12px;"><div class="c-title" style="font-size:13.5px;">Running (컨테이너 실행 중)</div></div>
      <div class="abs card card-mint" style="left:830px; top:156px; width:340px; height:50px; padding:8px 12px;"><div class="c-title" style="font-size:13.5px; color:#0F766E;">Condition: Ready = True</div></div>
      <div class="abs card" style="left:1250px; top:156px; width:286px; height:50px; padding:8px 12px;"><div class="c-title" style="font-size:13.5px;">Succeeded / Failed</div></div>

      <!-- Main Left: Pod Sandbox -->
      <div class="abs mint-zone" style="left:40px; top:238px; width:1080px; height:476px;"></div>
      <div class="abs pill" style="left:60px; top:252px; background:#0F766E;">Pod Sandbox</div>
      <div class="abs" style="left:176px; top:252px; height:24px; display:flex; align-items:center; font-size:15.5px; font-weight:700;">Linux Namespace 공유 경계 (1 Pod = 1 IP)</div>

      <!-- Pause Container -->
      <div class="abs card card-mint" style="left:64px; top:292px; width:1032px; height:86px; display:flex; align-items:center; justify-content:space-between;">
        <div>
          <div class="c-title" style="color:#0F766E;">Pause (Infra) 컨테이너 (PID 1) — 공유 Network · IPC · UTS Namespace</div>
          <div class="c-sub">앱 크래시·재시작 중에도 Pod IP(<span class="code-chip">eth0</span>)와 <span class="code-chip">127.0.0.1</span> 루프백을 유지한다</div>
        </div>
        <span class="num-p" style="background:#0F766E;">setns() 합류 기준</span>
      </div>

      <!-- 3 Containers -->
      <div class="abs card card-amber" style="left:64px; top:416px; width:294px; height:174px;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
          <span class="c-title" style="color:#B45309; margin:0;">Init Container</span>
          <span class="num-p" style="background:#B45309;">선행 1회</span>
        </div>
        <div class="c-sub">순차 실행 후 <span class="code-chip">Exit 0</span> 확인 뒤 Main 기동<br/><br/>• DB 스키마 마이그레이션<br/>• Vault 시크릿 주입</div>
      </div>

      <div class="abs card card-blue" style="left:418px; top:416px; width:320px; height:174px;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
          <span class="c-title" style="color:#2563EB; margin:0;">Main Container</span>
          <span class="num-p" style="background:#2563EB;">비즈니스 앱</span>
        </div>
        <div class="c-sub">독립 <span class="code-chip">rootfs</span> &amp; <span class="code-chip">PID ns</span><br/>포트 <span class="code-chip">:8080</span> 리스닝<br/><br/>• Distroless 최소 이미지 권장</div>
      </div>

      <div class="abs card card-blue-w" style="left:798px; top:416px; width:298px; height:174px;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
          <span class="c-title" style="margin:0;">Sidecar Container</span>
          <span class="num-p" style="background:#17263C;">보조 동반</span>
        </div>
        <div class="c-sub">Envoy 프록시 / Fluent Bit<br/>포트 충돌 금지 (<span class="code-chip">:80</span> ↔ <span class="code-chip">:8080</span>)<br/><br/>• K8s 1.28+ Native Sidecar</div>
      </div>

      <!-- Shared emptyDir -->
      <div class="abs dashed-box" style="left:64px; top:622px; width:1032px; height:72px; display:flex; align-items:center; justify-content:space-between; padding:0 18px;">
        <div>
          <strong style="font-size:14px;">공유 볼륨: emptyDir (tmpfs / 노드 디스크)</strong>
          <span style="font-size:12.5px; color:#475569; margin-left:12px;">컨테이너별 파일시스템은 격리되므로 로그·설정 파일 교환 시 마운트</span>
        </div>
        <span class="code-chip">mountPath: /app/tmp</span>
      </div>

      <!-- Right: Ephemeral + Kernel Matrix -->
      <div class="abs stage-box" style="left:1148px; top:238px; width:412px; height:476px; padding:18px;">
        <div class="c-title" style="font-size:16px; margin-bottom:12px;">라이브 디버깅 &amp; 커널 격리</div>
        <div class="card card-legacy" style="height:178px;">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
            <span class="c-title" style="margin:0;">Ephemeral Container</span>
            <span class="num-p" style="background:#64748B;">임시 주입</span>
          </div>
          <div class="c-sub"><span class="code-chip">kubectl debug --target=main</span><br/>셸 없는 Distroless 운영 파드에 무중단으로 <span class="code-chip">netshoot</span> 투입 (재시작 불가)</div>
        </div>

        <div class="callout-dark" style="margin-top:18px;">
          <div class="callout-dark-head">커널 네임스페이스 공유 vs 격리</div>
          <div style="padding:10px 12px; font-size:12.5px; line-height:1.6;">
            • <strong>공유(Shared):</strong> Network(IP/포트) · IPC · UTS<br/>
            • <strong>격리(Isolated):</strong> Mount(rootfs) · PID · User<br/>
            • <strong>상한(cgroups):</strong> 컨테이너별 CPU/Memory 제한
          </div>
        </div>
      </div>

      <svg class="overlay" viewBox="0 0 1600 900">
        ${ARROW_DEFS}
        <!-- Top phase arrows -->
        <line x1="360" y1="181" x2="434" y2="181" stroke="#2563EB" stroke-width="2.5" marker-end="url(#arr-blue)" />
        <line x1="750" y1="181" x2="824" y2="181" stroke="#0F766E" stroke-width="3" marker-end="url(#arr-mint)" />
        <line x1="1170" y1="181" x2="1244" y2="181" stroke="#17263C" stroke-width="2" stroke-dasharray="5 4" marker-end="url(#arr-ink)" />

        <!-- Pause setns downward -->
        <line x1="211" y1="378" x2="211" y2="410" stroke="#0F766E" stroke-width="2" stroke-dasharray="4 3" marker-end="url(#arr-mint)" />
        <line x1="578" y1="378" x2="578" y2="410" stroke="#0F766E" stroke-width="2" stroke-dasharray="4 3" marker-end="url(#arr-mint)" />
        <line x1="947" y1="378" x2="947" y2="410" stroke="#0F766E" stroke-width="2" stroke-dasharray="4 3" marker-end="url(#arr-mint)" />

        <!-- Init -> Main -->
        <line x1="358" y1="503" x2="412" y2="503" stroke="#B45309" stroke-width="3" marker-end="url(#arr-amber)" />
        <!-- Main <-> Sidecar localhost -->
        <line x1="738" y1="503" x2="792" y2="503" stroke="#2563EB" stroke-width="2.5" marker-end="url(#arr-blue)" />
        <!-- Main & Sidecar -> emptyDir -->
        <line x1="578" y1="590" x2="578" y2="616" stroke="#475569" stroke-width="2" marker-end="url(#arr-ink)" />
        <line x1="947" y1="590" x2="947" y2="616" stroke="#475569" stroke-width="2" marker-end="url(#arr-ink)" />
        <!-- Ephemeral -> Pod Sandbox -->
        <line x1="1166" y1="382" x2="1126" y2="382" stroke="#475569" stroke-width="2" stroke-dasharray="5 4" marker-end="url(#arr-ink)" />
      </svg>

      <div class="abs" style="left:386px; top:148px;"><span class="num-c" style="background:#2563EB;">1</span></div>
      <div class="abs" style="left:776px; top:148px;"><span class="num-c" style="background:#0F766E;">2</span></div>
      <div class="abs" style="left:368px; top:474px;"><span class="num-p" style="background:#B45309;">Exit 0</span></div>
      <div class="abs" style="left:744px; top:474px;"><span class="num-p" style="background:#2563EB;">localhost</span></div>`,
    legendHtml: `
      <span>──▶ 실행 전이 / localhost / 볼륨 쓰기</span>
      <span>- -▶ netns 합류 / 디버그 네임스페이스 공유</span>
      <span><span class="num-p" style="background:#0F766E;">Sandbox</span> Pause 기반 네트워크 공유</span>`,
    notesHtml: `
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#0F766E;">2</span><div class="c-body"><strong>Running ≠ Ready</strong> — 트래픽 유입은 Phase가 아니라 <span class="code-chip">Ready</span> Condition이 결정한다.</div></div>
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#B45309;">I</span><div class="c-body"><strong>부트스트랩 분리</strong> — Init Container가 성공해야만 Main 앱이 기동해 의존 오류를 막는다.</div></div>
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#2563EB;">S</span><div class="c-body"><strong>포트 충돌 주의</strong> — 같은 Pod 안에서는 네트워크를 공유하므로 포트 번호가 겹치면 안 된다.</div></div>
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#17263C;">D</span><div class="c-body"><strong>Distroless</strong> — 운영 이미지에 셸을 빼고 장애 시 <span class="code-chip">kubectl debug</span>로 임시 진입한다.</div></div>`,
  },

  // SLIDE 04
  {
    file: "tvr-slide-04.jpg",
    title: "워크로드 자동화: Deployment와 무중단 롤링 업데이트",
    subtitle: "ReplicaSet V1/V2 점진 교체와 Readiness · preStop · EndpointSlice 동기화가 맞물려 패킷 유실을 막는다",
    outOfScope: "<strong>Argo Rollouts 카나리</strong> 가중치 트래픽 분할 상세 제외",
    bodyHtml: `
      <!-- Top-Left: Deployment & ReplicaSets -->
      <div class="abs stage-box" style="left:40px; top:112px; width:720px; height:306px;"></div>
      <div class="abs pill" style="left:60px; top:126px; background:#2563EB;">버전 교체 제어</div>
      <div class="abs card card-blue" style="left:64px; top:164px; width:672px; height:76px; display:flex; align-items:center; justify-content:space-between;">
        <div>
          <div class="c-title" style="color:#2563EB;">Deployment Controller</div>
          <div class="c-sub"><span class="code-chip">maxSurge: 25%</span> (초과 허용) · <span class="code-chip">maxUnavailable: 0</span> (용량 100% 유지)</div>
        </div>
        <span class="num-p" style="background:#2563EB;">rollout undo 지원</span>
      </div>
      <div class="abs card card-amber" style="left:64px; top:276px; width:316px; height:124px;">
        <div class="c-title" style="color:#B45309;">ReplicaSet V1 (구버전)</div>
        <div class="c-sub">3 → 2 → 1 → 0 축소<br/><span class="code-chip">revisionHistoryLimit: 10</span> 보관으로 즉시 롤백 가능</div>
      </div>
      <div class="abs card card-mint" style="left:420px; top:276px; width:316px; height:124px;">
        <div class="c-title" style="color:#0F766E;">ReplicaSet V2 (신버전)</div>
        <div class="c-sub">0 → 1 → 2 → 3 확장<br/><span class="code-chip">minReadySeconds</span> 버틴 후 다음 배치 진행</div>
      </div>

      <!-- Top-Right: 3 Probes Gate -->
      <div class="abs mint-zone" style="left:784px; top:112px; width:776px; height:306px;"></div>
      <div class="abs pill" style="left:804px; top:126px; background:#0F766E;">3대 Probe 게이트</div>
      <div class="abs" style="left:944px; top:126px; height:24px; display:flex; align-items:center; font-size:15px; font-weight:700;">들어오는 문 보호 (기동 → 편입 → 자가 치유)</div>

      <div class="abs card" style="left:806px; top:168px; width:232px; height:228px;">
        <div class="c-title">1. startupProbe</div>
        <div class="c-sub" style="margin-top:6px;">느린 JVM/ML 부팅 완료까지 Liveness를 유예</div>
        <div class="c-sub" style="margin-top:12px; color:#B45309;"><strong>미설정 시:</strong> 기동 중 강제 kill 무한 루프</div>
      </div>
      <div class="abs card card-mint" style="left:1058px; top:168px; width:236px; height:228px;">
        <div class="c-title" style="color:#0F766E;">2. readinessProbe</div>
        <div class="c-sub" style="margin-top:6px;">통과 시에만 <span class="code-chip">EndpointSlices</span> 편입 (재시작 안 함)</div>
        <div class="c-sub" style="margin-top:12px; color:#DC2626;"><strong>생략 시:</strong> 부팅 중 요청 유입 → 502 폭증</div>
      </div>
      <div class="abs card card-red" style="left:1314px; top:168px; width:224px; height:228px;">
        <div class="c-title" style="color:#DC2626;">3. livenessProbe</div>
        <div class="c-sub" style="margin-top:6px;">데드락 시 컨테이너 Kill &amp; 재시작</div>
        <div class="c-sub" style="margin-top:12px; color:#DC2626;"><strong>DB 체크 금지:</strong> DB 순단 시 전 Pod 자폭!</div>
      </div>

      <!-- Bottom: Async Race Condition Fix -->
      <div class="abs amber-zone" style="left:40px; top:438px; width:1520px; height:276px;"></div>
      <div class="abs pill" style="left:60px; top:452px; background:#B45309;">나가는 문 보호</div>
      <div class="abs" style="left:186px; top:452px; height:24px; display:flex; align-items:center; font-size:15.5px; font-weight:700;">Kubelet vs kube-proxy 비동기 레이스 해결 (502/503 차단)</div>

      <!-- Track A: Network Control Plane -->
      <div class="abs card card-blue-w" style="left:64px; top:492px; width:240px; height:84px;">
        <div class="c-title" style="font-size:14px;">① Terminating 선언</div>
        <div class="c-sub">Pod 종료 시 두 경로 동시 출발</div>
      </div>
      <div class="abs card card-blue-w" style="left:364px; top:492px; width:340px; height:84px;">
        <div class="c-title" style="font-size:14px;">② EndpointSlices 제거</div>
        <div class="c-sub">Control Plane이 종료 Pod IP 제외 통지</div>
      </div>
      <div class="abs card card-blue" style="left:764px; top:492px; width:360px; height:84px;">
        <div class="c-title" style="font-size:14px;">③ 전 노드 iptables/IPVS 갱신</div>
        <div class="c-sub">규칙 전파 완료까지 수백 ms ~ 수 초 소요</div>
      </div>

      <!-- Track B: Kubelet Container Shutdown -->
      <div class="abs card card-amber" style="left:364px; top:604px; width:340px; height:88px;">
        <div class="c-title" style="font-size:14px; color:#B45309;">②-b preStop Hook (sleep 5~10s)</div>
        <div class="c-sub">kube-proxy 규칙 전파 완료를 기다려 준 뒤 SIGTERM</div>
      </div>
      <div class="abs card card-mint" style="left:764px; top:604px; width:360px; height:88px;">
        <div class="c-title" style="font-size:14px; color:#0F766E;">③-b SIGTERM → Graceful Shutdown</div>
        <div class="c-sub">신규 연결 거절 + 인플라이트 요청 마무리 후 종료</div>
      </div>

      <!-- Invariant Callout -->
      <div class="abs callout-dark" style="left:1160px; top:492px; width:376px; height:200px;">
        <div class="callout-dark-head">무중단 종료 불변식</div>
        <div style="padding:12px 14px; font-size:12.5px; line-height:1.55;">
          1. <span class="code-chip">preStop</span> 대기 시간 &gt; kube-proxy 전파 시간<br/><br/>
          2. <span class="code-chip">terminationGracePeriodSeconds</span>(기본 30s) &gt; <span class="code-chip">preStop</span> + 앱 종료 시간<br/><br/>
          초과 시 <span class="code-chip">SIGKILL(137)</span> 강제 종료!
        </div>
      </div>

      <svg class="overlay" viewBox="0 0 1600 900">
        ${ARROW_DEFS}
        <!-- Deployment -> RS V1 & V2 -->
        <line x1="222" y1="240" x2="222" y2="270" stroke="#B45309" stroke-width="2.5" marker-end="url(#arr-amber)" />
        <line x1="578" y1="240" x2="578" y2="270" stroke="#0F766E" stroke-width="3" marker-end="url(#arr-mint)" />
        <!-- Probes progression -->
        <line x1="1038" y1="282" x2="1052" y2="282" stroke="#0F766E" stroke-width="2.5" marker-end="url(#arr-mint)" />
        <line x1="1294" y1="282" x2="1308" y2="282" stroke="#17263C" stroke-width="2" stroke-dasharray="4 3" marker-end="url(#arr-ink)" />
        <!-- Bottom Track A -->
        <line x1="304" y1="534" x2="358" y2="534" stroke="#2563EB" stroke-width="2.5" marker-end="url(#arr-blue)" />
        <line x1="704" y1="534" x2="758" y2="534" stroke="#2563EB" stroke-width="2.5" marker-end="url(#arr-blue)" />
        <!-- Bottom Track B -->
        <path d="M 184 576 L 184 648 L 358 648" fill="none" stroke="#B45309" stroke-width="3" marker-end="url(#arr-amber)" />
        <line x1="704" y1="648" x2="758" y2="648" stroke="#0F766E" stroke-width="3" marker-end="url(#arr-mint)" />
      </svg>`,
    legendHtml: `
      <span>──▶ 동기/순차 제어 흐름</span>
      <span>- -▶ 유예 후 모니터링 전환</span>
      <span><span class="num-p" style="background:#0F766E;">Readiness</span> 들어오는 문(트래픽 편입)</span>
      <span><span class="num-p" style="background:#B45309;">preStop</span> 나가는 문(레이스 방지)</span>`,
    notesHtml: `
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#2563EB;">V</span><div class="c-body"><strong>버전 보존</strong> — 구 ReplicaSet이 <span class="code-chip">replicas: 0</span>으로 남아 <span class="code-chip">rollout undo</span>가 수 초 만에 끝난다.</div></div>
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#DC2626;">!</span><div class="c-body"><strong>Liveness 주의</strong> — 외부 DB/Redis 체크를 넣으면 DB 순단 시 전 Pod가 동시 재기동된다.</div></div>
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#B45309;">P</span><div class="c-body"><strong>레이스 차단</strong> — Readiness만으로는 부족하며 <span class="code-chip">preStop</span>이 전파 시간을 벌어준다.</div></div>
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#0F766E;">★</span><div class="c-body"><strong>용량 보존</strong> — 트래픽 피크 서비스는 <span class="code-chip">maxUnavailable: 0</span>으로 처리량 저하를 막는다.</div></div>`,
  },

  // SLIDE 05
  {
    file: "tvr-slide-05.jpg",
    title: "고급 워크로드 진단 매트릭스: 목적에 맞는 컨트롤러 선택",
    subtitle: "Stateless·고정 정체성(Stateful)·노드 1:1 에이전트·배치 완료 보장에 따라 컨트롤러와 스토리지가 갈린다",
    outOfScope: "<strong>외부 Operator(Strimzi/CNPG)</strong> 백업·리밸런싱 내부 구현 제외",
    bodyHtml: `
      <!-- Col 1: Deployment -->
      <div class="abs blue-zone" style="left:40px; top:112px; width:360px; height:602px;"></div>
      <div class="abs pill" style="left:56px; top:128px; background:#2563EB;">1. Stateless · Cattle</div>
      <div class="abs" style="left:56px; top:160px;"><div class="c-title" style="font-size:18px;">Deployment</div><div class="c-sub">대체 가능한 무상태 웹 API · Consumer</div></div>

      <div class="abs card card-blue-w" style="left:56px; top:216px; width:328px; height:68px; text-align:center;">
        <div class="c-title" style="font-size:14px;">ClusterIP Service</div>
        <div class="c-sub">랜덤 로드밸런싱</div>
      </div>
      <div class="abs card" style="left:76px; top:324px; width:292px; height:72px; background:#F8FAFC;"></div>
      <div class="abs card" style="left:66px; top:332px; width:292px; height:72px; background:#F8FAFC;"></div>
      <div class="abs card card-blue-w" style="left:56px; top:340px; width:292px; height:98px;">
        <div class="c-title" style="font-size:14px;">app-7f8b-x9k (해시 이름)</div>
        <div class="c-sub">병렬 동시 생성·종료<br/>독립 PVC 불필요 (공유 시 경합)</div>
      </div>
      <div class="abs callout-dark" style="left:56px; top:480px; width:328px; height:84px;">
        <div class="callout-dark-head">핵심 제약</div>
        <div style="padding:8px 12px; font-size:12px;"><span class="code-chip">restartPolicy: Always</span>만 허용 (배치 작업 넣으면 무한 재실행!)</div>
      </div>

      <!-- Col 2: StatefulSet (Mint Core Highlight) -->
      <div class="abs mint-zone" style="left:426px; top:112px; width:362px; height:602px;"></div>
      <div class="abs pill" style="left:442px; top:128px; background:#0F766E;">2. Stateful · Pet (핵심)</div>
      <div class="abs" style="left:442px; top:160px;"><div class="c-title" style="font-size:18px; color:#0F766E;">StatefulSet</div><div class="c-sub">MySQL · Kafka · Redis · ZooKeeper</div></div>

      <div class="abs card card-mint" style="left:442px; top:216px; width:330px; height:68px; text-align:center;">
        <div class="c-title" style="font-size:14px; color:#0F766E;">Headless Service (clusterIP: None)</div>
        <div class="c-sub">개별 DNS: <span class="code-chip">db-0.db-svc...</span></div>
      </div>

      <div class="abs card" style="left:442px; top:324px; width:330px; height:146px; padding:10px 12px;">
        <div class="c-title" style="font-size:13.5px; margin-bottom:6px;">서수(Ordinal) 고정 + 1:1 PVC</div>
        <div style="display:grid; grid-template-columns:1fr 1.3fr;">
          <div class="tbl-cell" style="background:#F0FDFA; font-weight:700;">Pod 이름</div><div class="tbl-cell" style="background:#F0FDFA; font-weight:700;">전용 PVC (RWO)</div>
          <div class="tbl-cell">db-0</div><div class="tbl-cell">data-db-0 (독점)</div>
          <div class="tbl-cell">db-1</div><div class="tbl-cell">data-db-1 (독점)</div>
        </div>
        <div class="c-sub" style="margin-top:6px;">순차 생성(0→1) · 역순 종료(1→0)</div>
      </div>

      <div class="abs callout-dark" style="left:442px; top:490px; width:330px; height:90px; border-color:#0F766E;">
        <div class="callout-dark-head" style="background:#0F766E;">At-Most-One (Split-Brain 방지)</div>
        <div style="padding:8px 12px; font-size:12px;">노드 단절 시 <span class="code-chip">Terminating</span> 대기 → 확인 후 <span class="code-chip">--force</span> 퇴거</div>
      </div>

      <!-- Col 3: DaemonSet -->
      <div class="abs amber-zone" style="left:814px; top:112px; width:360px; height:602px; padding:16px;">
        <span class="pill" style="background:#B45309;">3. Node Agent · 1:1</span>
        <div class="c-title" style="font-size:18px; margin-top:8px; color:#B45309;">DaemonSet</div>
        <div class="c-sub">CNI · Fluent Bit · Node Exporter</div>

        <div style="display:grid; gap:10px; margin-top:20px;">
          <div class="card card-amber-w" style="padding:10px 12px;">
            <div class="c-title" style="font-size:13.5px;">Worker Node #1</div>
            <div class="c-sub">에이전트 Pod 1개 고정 (<span class="code-chip">/var/log</span> 접근)</div>
          </div>
          <div class="card card-amber-w" style="padding:10px 12px;">
            <div class="c-title" style="font-size:13.5px;">Worker Node #2</div>
            <div class="c-sub">에이전트 Pod 1개 고정</div>
          </div>
          <div class="card card-legacy" style="padding:10px 12px;">
            <div class="c-title" style="font-size:13.5px;">+ 신규 노드 증설 시</div>
            <div class="c-sub">자동 1개 추가 배치</div>
          </div>
        </div>

        <div class="callout-dark" style="margin-top:22px; border-color:#B45309;">
          <div class="callout-dark-head" style="background:#B45309;">Taint 노드 커버</div>
          <div style="padding:8px 12px; font-size:12px;">GPU/전용 노드까지 누락 없이 돌려면 <span class="code-chip">tolerations</span> 추가 필수</div>
        </div>
      </div>

      <!-- Col 4: Job & CronJob -->
      <div class="abs stage-box" style="left:1200px; top:112px; width:360px; height:602px;"></div>
      <div class="abs pill" style="left:1216px; top:128px; background:#17263C;">4. Batch · 완료 보장</div>
      <div class="abs" style="left:1216px; top:160px;"><div class="c-title" style="font-size:18px;">Job &amp; CronJob</div><div class="c-sub">DB 마이그레이션 · 정산 배치 · 백업</div></div>

      <div class="abs card" style="left:1216px; top:216px; width:328px; height:72px; text-align:center;">
        <div class="c-title" style="font-size:14px;">CronJob (주기 스케줄)</div>
        <div class="c-sub"><span class="code-chip">concurrencyPolicy: Forbid</span></div>
      </div>
      <div class="abs card" style="left:1216px; top:328px; width:328px; height:78px; text-align:center;">
        <div class="c-title" style="font-size:14px;">Job (<span class="code-chip">backoffLimit</span> 재시도)</div>
        <div class="c-sub">완료 수(<span class="code-chip">completions</span>) 충족까지 실행</div>
      </div>
      <div class="abs card card-green" style="left:1216px; top:446px; width:328px; height:78px; text-align:center;">
        <div class="c-title" style="font-size:14px; color:#059669;">Pod (Exit 0 → Completed)</div>
        <div class="c-sub">성공 종료 후 재시작 없이 정지</div>
      </div>

      <svg class="overlay" viewBox="0 0 1600 900">
        ${ARROW_DEFS}
        <!-- Deployment Service -> Pods -->
        <line x1="220" y1="284" x2="220" y2="318" stroke="#2563EB" stroke-width="3" marker-end="url(#arr-blue)" />
        <!-- StatefulSet Headless -> Pods -->
        <line x1="607" y1="284" x2="607" y2="318" stroke="#0F766E" stroke-width="3" marker-end="url(#arr-mint)" />
        <!-- CronJob -> Job -> Pod -->
        <line x1="1380" y1="288" x2="1380" y2="322" stroke="#17263C" stroke-width="2.5" marker-end="url(#arr-ink)" />
        <line x1="1380" y1="406" x2="1380" y2="440" stroke="#059669" stroke-width="2.5" marker-end="url(#arr-green)" />
      </svg>`,
    legendHtml: `
      <span><span class="num-p" style="background:#2563EB;">Deployment</span> 무상태 수평 확장</span>
      <span><span class="num-p" style="background:#0F766E;">StatefulSet</span> DNS·PVC 영구 정체성</span>
      <span><span class="num-p" style="background:#B45309;">DaemonSet</span> 노드당 1개 에이전트</span>
      <span><span class="num-p" style="background:#17263C;">Job/CronJob</span> Exit 0 완료 보장</span>`,
    notesHtml: `
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#2563EB;">1</span><div class="c-body"><strong>배치 오용 금지</strong> — Deployment에 배치 스크립트를 넣으면 종료될 때마다 무한 재실행된다.</div></div>
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#0F766E;">2</span><div class="c-body"><strong>Headless DNS</strong> — <span class="code-chip">clusterIP: None</span>이어야 <span class="code-chip">db-0</span> 특정 인스턴스에 직접 연결된다.</div></div>
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#0F766E;">!</span><div class="c-body"><strong>축소 시 PVC</strong> — StatefulSet을 축소해도 데이터 보호를 위해 PVC는 자동 삭제되지 않는다.</div></div>
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#17263C;">4</span><div class="c-body"><strong>중복 실행 방지</strong> — 지연 위험이 있는 CronJob은 <span class="code-chip">Forbid</span>와 이력 Limit을 설정한다.</div></div>`,
  },

  // SLIDE 06
  {
    file: "tvr-slide-06.jpg",
    title: "트래픽의 안정적 관문: Service 타입과 Endpoint 라우팅",
    subtitle: "외부 LoadBalancer/NodePort에서 커널 Netfilter DNAT(kube-proxy)와 EndpointSlices를 거쳐 Pod IP로 꺾인다",
    outOfScope: "<strong>L7 Ingress HTTP 경로 라우팅</strong> 및 TLS 인증서 종료는 7장에서 분리",
    bodyHtml: `
      <!-- Left: Entrypoints -->
      <div class="abs stage-box" style="left:40px; top:112px; width:290px; height:602px;"></div>
      <div class="abs pill" style="left:60px; top:128px; background:#2563EB;">1. 트래픽 진입점</div>

      <div class="abs card" style="left:62px; top:176px; width:246px; height:76px; text-align:center;">
        <div class="c-title">외부 클라이언트</div>
        <div class="c-sub">인터넷 인입 요청</div>
      </div>
      <div class="abs card card-blue" style="left:62px; top:292px; width:246px; height:96px; text-align:center;">
        <div class="c-title" style="color:#2563EB;">Cloud LoadBalancer</div>
        <div class="c-sub">AWS NLB / ALB<br/>외부 IP → NodePort 전달</div>
      </div>
      <div class="abs card" style="left:62px; top:436px; width:246px; height:92px; text-align:center;">
        <div class="c-title">클러스터 내부 Pod</div>
        <div class="c-sub"><span class="code-chip">http://order-api:80</span> 호출</div>
      </div>
      <div class="abs card card-amber" style="left:62px; top:572px; width:246px; height:114px; text-align:center;">
        <div class="c-title" style="color:#B45309;">CoreDNS</div>
        <div class="c-sub">FQDN → ClusterIP 응답<br/><span class="code-chip">ndots:5</span> 외부 쿼리 증폭 주의</div>
      </div>

      <!-- Center: Kernel & Service Abstraction (Mint Highlight) -->
      <div class="abs mint-zone" style="left:366px; top:112px; width:634px; height:602px;"></div>
      <div class="abs pill" style="left:386px; top:128px; background:#0F766E;">2. 가상 VIP &amp; 커널 DNAT</div>

      <div class="abs card card-amber-w" style="left:388px; top:176px; width:270px; height:100px;">
        <div class="c-title" style="color:#B45309;">NodePort (:30000~32767)</div>
        <div class="c-sub">모든 워커 노드 포트 개방<br/><span class="code-chip">externalTrafficPolicy</span> 분기</div>
      </div>

      <div class="abs card card-mint" style="left:388px; top:324px; width:270px; height:128px;">
        <div class="c-title" style="color:#0F766E;">ClusterIP (10.96.0.10)</div>
        <div class="c-sub">실제 NIC 없는 가상 IP (ping 불가)<br/>TCP 첫 SYN 시점 L4 분산<br/>(gRPC 장기 연결 편중 주의)</div>
      </div>

      <div class="abs card card-blue-w" style="left:388px; top:492px; width:270px; height:194px;">
        <div class="c-title" style="color:#2563EB;">kube-proxy (커널 규칙 작성자)</div>
        <div class="c-sub" style="margin-top:4px;">
          • <strong>iptables:</strong> O(N) 순차 체인<br/>
          • <strong>IPVS:</strong> O(1) 해시 테이블<br/>
          • <strong>Cilium eBPF:</strong> 소켓 단축 DNAT<br/>
          <span class="code-chip">KUBE-SERVICES</span> 체인에 목적지 IP 변조(DNAT) 규칙 기록
        </div>
      </div>

      <!-- EndpointSlices Table -->
      <div class="abs card card-mint" style="left:698px; top:300px; width:282px; height:252px;">
        <div class="c-title" style="color:#0F766E;">EndpointSlices</div>
        <div class="c-sub">Selector + Readiness 통과 목록</div>
        <div style="display:grid; grid-template-columns:1.35fr 0.75fr; margin-top:8px;">
          <div class="tbl-cell" style="background:#F0FDFA; font-weight:700;">Pod IP:Port</div>
          <div class="tbl-cell" style="background:#F0FDFA; font-weight:700;">Ready</div>
          <div class="tbl-cell">10.244.1.12:8080</div><div class="tbl-cell" style="color:#059669; font-weight:700;">true</div>
          <div class="tbl-cell">10.244.2.19:8080</div><div class="tbl-cell" style="color:#059669; font-weight:700;">true</div>
          <div class="tbl-cell">10.244.1.25:8080</div><div class="tbl-cell" style="color:#DC2626; font-weight:700;">false</div>
        </div>
        <div class="c-sub" style="margin-top:10px;">최대 100개 단위 슬라이스 갱신으로 대규모 Watch 부하 절감</div>
      </div>

      <!-- Right: Target Worker Nodes -->
      <div class="abs stage-box" style="left:1036px; top:112px; width:524px; height:602px;"></div>
      <div class="abs pill" style="left:1056px; top:128px; background:#17263C;">3. 목적지 Pod (Cluster vs Local)</div>

      <div class="abs blue-zone" style="left:1058px; top:176px; width:480px; height:242px; padding:14px;">
        <div class="c-title" style="color:#1D4ED8;">Node A (외부 트래픽 수신 노드)</div>
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:12px; margin-top:10px;">
          <div class="card card-mint"><div class="c-title" style="font-size:14px; color:#0F766E;">Pod 1 (Ready)</div><div class="c-sub">10.244.1.12:8080<br/>로컬 수신</div></div>
          <div class="card card-red"><div class="c-title" style="font-size:14px; color:#DC2626;">Pod 2 (NotReady)</div><div class="c-sub">10.244.1.25<br/>Endpoint 제외</div></div>
        </div>
        <div class="c-sub" style="margin-top:10px;"><strong>Local 모드:</strong> Node A Pod로만 전달 (클라이언트 원본 IP 보존 · 추가 홉 없음)</div>
      </div>

      <div class="abs card-legacy" style="left:1058px; top:444px; width:480px; height:242px;"></div>
      <div class="abs c-title" style="left:1074px; top:458px;">Node B (타 워커 노드)</div>
      <div class="abs card card-mint" style="left:1074px; top:492px; width:448px; height:96px;"><div class="c-title" style="font-size:14px; color:#0F766E;">Pod 3 (Ready)</div><div class="c-sub">10.244.2.19:8080 · VXLAN/Overlay 1홉 추가 전달</div></div>
      <div class="abs c-sub" style="left:1074px; top:606px; width:448px;"><strong>Cluster 모드 (기본):</strong> SNAT로 출발지 IP가 Node A IP로 변조된 뒤 Node B로 전달</div>

      <svg class="overlay" viewBox="0 0 1600 900">
        ${ARROW_DEFS}
        <!-- Client -> LB -> NodePort -->
        <line x1="185" y1="252" x2="185" y2="286" stroke="#2563EB" stroke-width="3.5" marker-end="url(#arr-blue)" />
        <path d="M 308 340 L 348 340 L 348 226 L 382 226" fill="none" stroke="#2563EB" stroke-width="3.5" marker-end="url(#arr-blue)" />
        <!-- NodePort -> ClusterIP -->
        <line x1="523" y1="276" x2="523" y2="318" stroke="#B45309" stroke-width="3" marker-end="url(#arr-amber)" />
        <!-- Internal Pod <-> CoreDNS & -> ClusterIP -->
        <line x1="185" y1="528" x2="185" y2="566" stroke="#B45309" stroke-width="2" stroke-dasharray="5 4" marker-end="url(#arr-amber)" />
        <path d="M 308 482 L 348 482 L 348 388 L 382 388" fill="none" stroke="#0F766E" stroke-width="3" marker-end="url(#arr-mint)" />
        <!-- kube-proxy <- EndpointSlices Watch -->
        <line x1="698" y1="524" x2="664" y2="524" stroke="#0F766E" stroke-width="2" stroke-dasharray="5 4" marker-end="url(#arr-mint)" />
        <!-- ClusterIP -> Pod 1 (routes cleanly at y=242 above EndpointSlices y=300) -->
        <path d="M 658 350 L 678 350 L 678 242 L 1068 242" fill="none" stroke="#0F766E" stroke-width="3" marker-end="url(#arr-mint)" />
        <!-- ClusterIP -> Pod 3 (routes cleanly below EndpointSlices y=552 at y=574) -->
        <path d="M 658 420 L 678 420 L 678 574 L 1068 574" fill="none" stroke="#475569" stroke-width="2.5" stroke-dasharray="6 4" marker-end="url(#arr-ink)" />
      </svg>

      <div class="abs flow-tag" style="left:690px; top:216px;"><span class="num-c" style="background:#0F766E;">3</span> DNAT → Pod 1</div>
      <div class="abs flow-tag" style="left:690px; top:560px;"><span class="num-p" style="background:#475569;">Cluster</span> SNAT 1홉</div>`,
    legendHtml: `
      <span>──▶ 직접/로컬 라우팅</span>
      <span>- -▶ DNS 조회 / Watch / Cluster SNAT 1홉</span>
      <span><span class="num-p" style="background:#0F766E;">VIP</span> 커널 Netfilter DNAT</span>`,
    notesHtml: `
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#0F766E;">1</span><div class="c-body"><strong>EndpointSlices</strong> — 트러블슈팅 시 Pod IP가 여기에 있는지 보는 게 1순위다.</div></div>
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#2563EB;">2</span><div class="c-body"><strong>gRPC 함정</strong> — L4 Service는 TCP 연결 시점에만 분산하므로 HTTP/2는 L7 프록시가 필요하다.</div></div>
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#B45309;">3</span><div class="c-body"><strong>Local 정책</strong> — 원본 클라이언트 IP 보존 시 <span class="code-chip">healthCheckNodePort</span> 연동을 확인한다.</div></div>
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#17263C;">4</span><div class="c-body"><strong>ndots:5</strong> — 외부 도메인 호출 시 불필요한 내부 DNS 4~5회 조회를 <span class="code-chip">ndots:2</span>로 줄인다.</div></div>`,
  },

  // SLIDE 07
  {
    file: "tvr-slide-07.jpg",
    title: "L7 라우팅과 마이크로세그멘테이션: Ingress & NetworkPolicy",
    subtitle: "외부 트래픽을 경로별로 분기하는 성문(Ingress)과 내부 동서 트래픽을 잠그는 방벽(NetworkPolicy)",
    outOfScope: "<strong>Service Mesh(Istio)</strong> mTLS 사이드카 및 클라우드 WAF 규칙 제외",
    bodyHtml: `
      <!-- Left: North-South Ingress -->
      <div class="abs stage-box" style="left:40px; top:112px; width:440px; height:602px;"></div>
      <div class="abs pill" style="left:60px; top:128px; background:#2563EB;">North-South (외곽 성문)</div>

      <div class="abs card" style="left:62px; top:176px; width:396px; height:78px; text-align:center;">
        <div class="c-title">외부 HTTPS 요청</div>
        <div class="c-sub"><span class="code-chip">https://api.example.com/orders</span></div>
      </div>

      <div class="abs card card-blue" style="left:62px; top:298px; width:396px; height:172px;">
        <div class="c-title" style="color:#2563EB;">Ingress Controller (Nginx / ALB)</div>
        <div class="c-sub" style="margin-top:6px;">
          • L7 Host/Path 라우팅 + TLS 인증서 종료<br/>
          • <span class="code-chip">EndpointSlices</span>를 Watch해 Service VIP를 건너뛰고 <strong>Pod IP로 직접 프록시</strong>하기도 함
        </div>
      </div>

      <div class="abs card card-amber" style="left:62px; top:508px; width:396px; height:180px;">
        <div class="c-title" style="color:#B45309;">Gateway API (차세대 표준)</div>
        <div class="c-sub" style="margin-top:6px;">
          <span class="code-chip">GatewayClass</span> → <span class="code-chip">Gateway</span> → <span class="code-chip">HTTPRoute</span><br/>
          인프라와 앱 팀 역할 분리 · 어노테이션 난립 해소 · 가중치 Canary / gRPC 표준 지원
        </div>
      </div>

      <!-- Right: East-West NetworkPolicy (Mint Highlight) -->
      <div class="abs mint-zone" style="left:516px; top:112px; width:1044px; height:602px;"></div>
      <div class="abs pill" style="left:536px; top:128px; background:#0F766E;">East-West (내부 방벽 · NetworkPolicy)</div>

      <div class="abs card" style="left:538px; top:168px; width:1000px; height:54px; display:flex; align-items:center; justify-content:space-between; padding:0 16px;">
        <span style="font-size:13px;"><strong>CNI 강제 엔진 (Calico / Cilium eBPF):</strong> 기본 Flannel은 YAML 적용해도 차단 안 됨!</span>
        <span class="num-p" style="background:#0F766E;">1개라도 적용 시 Default Deny</span>
      </div>

      <!-- 3 Pods inside East-West -->
      <div class="abs card card-blue-w" style="left:538px; top:270px; width:266px; height:228px;">
        <div class="c-title" style="color:#2563EB;">Frontend Pod</div>
        <div class="c-sub"><span class="code-chip">role: web</span></div>
        <div class="c-sub" style="margin-top:16px;">• 외부 Ingress 및 내부 호출 수신<br/>• Order API <span class="code-chip">:8080</span> 호출 허용</div>
        <div style="margin-top:18px; padding:6px 10px; border-radius:6px; background:#FEF2F2; color:#DC2626; font-size:11.5px; font-weight:700;">DB 직접 접속 차단 (SYN Drop)</div>
      </div>

      <div class="abs card card-mint" style="left:878px; top:270px; width:306px; height:228px;">
        <div class="c-title" style="color:#0F766E;">Order API Pod (보호 대상)</div>
        <div class="c-sub"><span class="code-chip">role: api</span> · <span class="code-chip">Stateful(conntrack)</span></div>
        <div class="c-sub" style="margin-top:12px;">
          <strong>Ingress:</strong> <span class="code-chip">role: web</span> :8080만 허용<br/>
          <strong>Egress:</strong> DB :5432 + <span class="code-chip">kube-dns :53</span>만 허용<br/>
          <strong>응답 패킷:</strong> conntrack 자동 통과
        </div>
      </div>

      <div class="abs card card-red" style="left:1258px; top:270px; width:280px; height:228px;">
        <div class="c-title" style="color:#DC2626;">Postgres DB Pod</div>
        <div class="c-sub"><span class="code-chip">role: db</span> · :5432</div>
        <div class="c-sub" style="margin-top:16px;">• <span class="code-chip">prod</span> NS의 <span class="code-chip">role: api</span>만 허용<br/>• <span class="code-chip">dev</span> NS 및 타 Pod SYN 드롭 (타임아웃)</div>
      </div>

      <!-- Bottom 2 pitfalls inside NetworkPolicy -->
      <div class="abs card card-amber-w" style="left:538px; top:534px; width:490px; height:156px;">
        <div class="c-title" style="color:#B45309;">YAML AND vs OR 문법 함정</div>
        <div class="c-sub" style="margin-top:6px;">
          • <span class="code-chip">- namespaceSelector + podSelector</span> (하이픈 1개) = <strong>AND (정밀 격리)</strong><br/>
          • <span class="code-chip">- namespaceSelector</span> / <span class="code-chip">- podSelector</span> (하이픈 2개) = <strong>OR (전체 개방 사고!)</strong>
        </div>
      </div>

      <div class="abs card card-mint" style="left:1048px; top:534px; width:490px; height:156px;">
        <div class="c-title" style="color:#0F766E;">Egress 화이트리스트 시 DNS(:53) 예외 필수</div>
        <div class="c-sub" style="margin-top:6px;">
          Default-Deny Egress 적용 시 <span class="code-chip">kube-system (k8s-app: kube-dns)</span>로의 <span class="code-chip">UDP/TCP 53</span>을 명시적으로 열어야 내부 서비스 도메인 해석 가능
        </div>
      </div>

      <svg class="overlay" viewBox="0 0 1600 900">
        ${ARROW_DEFS}
        <!-- HTTPS -> Ingress -->
        <line x1="260" y1="254" x2="260" y2="292" stroke="#2563EB" stroke-width="3.5" marker-end="url(#arr-blue)" />
        <!-- Ingress -> Order API (routed cleanly via y=244 corridor above Pods) -->
        <path d="M 458 360 L 496 360 L 496 244 L 1031 244 L 1031 264" fill="none" stroke="#2563EB" stroke-width="3" marker-end="url(#arr-blue)" />
        <!-- Frontend -> Order API -->
        <line x1="804" y1="384" x2="872" y2="384" stroke="#0F766E" stroke-width="3" marker-end="url(#arr-mint)" />
        <!-- Order API -> DB -->
        <line x1="1184" y1="384" x2="1252" y2="384" stroke="#0F766E" stroke-width="3" marker-end="url(#arr-mint)" />
      </svg>

      <div class="abs flow-tag" style="left:660px; top:230px;"><span class="num-c" style="background:#2563EB;">1</span> L7 Pod IP 직결 프록시</div>
      <div class="abs flow-tag" style="left:806px; top:350px;"><span class="num-c" style="background:#0F766E;">2</span> :8080</div>
      <div class="abs flow-tag" style="left:1186px; top:350px;"><span class="num-c" style="background:#0F766E;">3</span> :5432</div>`,
    legendHtml: `
      <span>──▶ L7 프록시 / 화이트리스트 허용 경로</span>
      <span><span class="num-p" style="background:#2563EB;">Ingress</span> North-South URL/TLS</span>
      <span><span class="num-p" style="background:#0F766E;">NetworkPolicy</span> East-West L3/L4 격리</span>`,
    notesHtml: `
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#2563EB;">1</span><div class="c-body"><strong>Service 우회</strong> — Ingress Controller는 종종 ClusterIP를 건너뛰고 Pod IP로 직접 보낸다.</div></div>
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#0F766E;">2</span><div class="c-body"><strong>Additive 합집합</strong> — 여러 NetworkPolicy가 겹치면 충돌 없이 허용 규칙이 합쳐진다.</div></div>
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#B45309;">!</span><div class="c-body"><strong>하이픈 주의</strong> — YAML 리스트 항목 분리(<span class="code-chip">-</span>) 하나가 AND와 OR 보안을 가른다.</div></div>
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#DC2626;">×</span><div class="c-body"><strong>CNI 의존</strong> — 차단 테스트 없이 YAML만 apply하면 Flannel 등에서는 무력화된다.</div></div>`,
  },

  // SLIDE 08
  {
    file: "tvr-slide-08.jpg",
    title: "상태의 영속성: PersistentVolume(PV)과 동적 프로비저닝",
    subtitle: "요구서(PVC)와 공장(StorageClass)이 CSI 드라이버를 통해 WaitForFirstConsumer 시점에 디스크를 생성·마운트한다",
    outOfScope: "<strong>볼륨 스냅샷 백업</strong> 및 Velero 크로스 리전 복제 제외",
    bodyHtml: `
      <!-- Top Row: 3 stages -->
      <div class="abs stage-box" style="left:40px; top:112px; width:450px; height:292px; padding:16px;">
        <span class="pill" style="background:#2563EB;">1. 개발자 요청 (Namespaced)</span>
        <div class="card card-blue-w" style="margin-top:14px;">
          <div class="c-title">Pod (StatefulSet)</div>
          <div class="c-sub">claimName: <span class="code-chip">postgres-data</span> 참조</div>
        </div>
        <div class="card card-blue" style="margin-top:16px;">
          <div class="c-title" style="color:#2563EB;">PersistentVolumeClaim (PVC)</div>
          <div class="c-sub"><span class="code-chip">100Gi</span> · <span class="code-chip">ReadWriteOnce</span> · <span class="code-chip">gp3-retain</span></div>
        </div>
      </div>

      <div class="abs mint-zone" style="left:538px; top:112px; width:510px; height:292px; padding:16px;">
        <span class="pill" style="background:#0F766E;">2. 동적 생성 공장 (Cluster)</span>
        <div class="card card-mint" style="margin-top:14px;">
          <div class="c-title" style="color:#0F766E;">StorageClass (<span class="code-chip">gp3-retain</span>)</div>
          <div class="c-sub" style="margin-top:6px;">
            • <span class="code-chip">provisioner: ebs.csi.aws.com</span><br/>
            • <span class="code-chip">volumeBindingMode: WaitForFirstConsumer</span><br/>
            &nbsp;&nbsp;(Pod가 배치된 AZ를 확인한 뒤 볼륨 생성!)<br/>
            • <span class="code-chip">reclaimPolicy: Retain</span> (PVC 삭제 시 데이터 보호)<br/>
            • <span class="code-chip">allowVolumeExpansion: true</span>
          </div>
        </div>
      </div>

      <div class="abs amber-zone" style="left:1096px; top:112px; width:464px; height:292px; padding:16px;">
        <span class="pill" style="background:#B45309;">3. 물리 볼륨 바인딩 (Cluster)</span>
        <div class="card card-amber-w" style="margin-top:14px;">
          <div class="c-title" style="color:#B45309;">PersistentVolume (PV) ↔ 1:1 Bound</div>
          <div class="c-sub">클라우드 블록 디스크(AWS EBS / GCP PD) 추상화</div>
        </div>
        <div class="card" style="margin-top:14px; padding:10px 12px;">
          <div style="display:grid; grid-template-columns:0.8fr 1.6fr;">
            <div class="tbl-cell" style="background:#FFFBEB; font-weight:700;">모드</div><div class="tbl-cell" style="background:#FFFBEB; font-weight:700;">특성 &amp; 백엔드</div>
            <div class="tbl-cell">RWO</div><div class="tbl-cell">단일 노드 읽기/쓰기 (EBS/PD)</div>
            <div class="tbl-cell">RWX</div><div class="tbl-cell">다중 노드 공유 (EFS/NFS)</div>
          </div>
        </div>
      </div>

      <!-- Bottom Row: CSI 3-Step Pipeline -->
      <div class="abs stage-box" style="left:40px; top:432px; width:1520px; height:282px; padding:18px;">
        <div style="display:flex; align-items:center; gap:10px;">
          <span class="pill" style="background:#17263C;">CSI Pipeline</span>
          <strong style="font-size:16px;">CSI 드라이버 볼륨 연결 3단계 (Provision → Attach → Mount)</strong>
        </div>
      </div>

      <div class="abs card card-mint" style="left:60px; top:490px; width:450px; height:198px;">
        <div style="display:flex; align-items:center; gap:8px; margin-bottom:8px;">
          <span class="num-p" style="background:#0F766E;">S1</span><span class="c-title" style="margin:0;">Provision (CSI Controller)</span>
        </div>
        <div class="c-sub">
          Pod 스케줄링 AZ 결정 후 클라우드 API로 EBS 생성<br/><br/>
          <strong style="color:#DC2626;">Immediate 모드 함정:</strong> Pod와 다른 AZ에 PV가 먼저 생성되면 <span class="code-chip">volume node affinity conflict</span> 영구 Pending!
        </div>
      </div>

      <div class="abs card card-amber" style="left:566px; top:490px; width:468px; height:198px;">
        <div style="display:flex; align-items:center; gap:8px; margin-bottom:8px;">
          <span class="num-p" style="background:#B45309;">S2</span><span class="c-title" style="margin:0;">Attach (Controller → 워커 노드)</span>
        </div>
        <div class="c-sub">
          EC2/VM 노드에 블록 장치(<span class="code-chip">/dev/nvme1n1</span>) 연결<br/><br/>
          <strong style="color:#DC2626;">Multi-Attach 오류:</strong> Deployment RWO 롤링 시 구 Pod가 Detach 전이면 새 노드 Attach 실패 (StatefulSet 또는 Recreate 필요)
        </div>
      </div>

      <div class="abs card card-blue-w" style="left:1090px; top:490px; width:446px; height:198px;">
        <div style="display:flex; align-items:center; gap:8px; margin-bottom:8px;">
          <span class="num-p" style="background:#2563EB;">S3</span><span class="c-title" style="margin:0;">NodeStage → NodePublish (CSI Node)</span>
        </div>
        <div class="c-sub">
          포맷(ext4/xfs) 후 컨테이너 경로로 Bind Mount<br/><br/>
          <strong>대용량 기동 지연 방지:</strong> <span class="code-chip">fsGroupChangePolicy: OnRootMismatch</span>로 수백만 파일 재귀 <span class="code-chip">chown</span> 생략
        </div>
      </div>

      <svg class="overlay" viewBox="0 0 1600 900">
        ${ARROW_DEFS}
        <line x1="490" y1="260" x2="532" y2="260" stroke="#0F766E" stroke-width="3" marker-end="url(#arr-mint)" />
        <line x1="1048" y1="260" x2="1090" y2="260" stroke="#B45309" stroke-width="3" marker-end="url(#arr-amber)" />
        <line x1="510" y1="589" x2="560" y2="589" stroke="#B45309" stroke-width="3" marker-end="url(#arr-amber)" />
        <line x1="1034" y1="589" x2="1084" y2="589" stroke="#2563EB" stroke-width="3" marker-end="url(#arr-blue)" />
      </svg>

      <div class="abs flow-tag" style="left:476px; top:224px;"><span class="num-c" style="background:#0F766E;">1</span> 요청</div>
      <div class="abs flow-tag" style="left:1022px; top:224px;"><span class="num-c" style="background:#B45309;">2</span> Bound</div>`,
    legendHtml: `
      <span>──▶ 동적 프로비저닝 및 마운트 순차 흐름</span>
      <span><span class="num-p" style="background:#0F766E;">WaitForFirstConsumer</span> 멀티 AZ 필수</span>
      <span><span class="num-p" style="background:#B45309;">Retain</span> PVC 삭제 시 데이터 보호</span>`,
    notesHtml: `
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#0F766E;">1</span><div class="c-body"><strong>이식성 분리</strong> — Pod는 클라우드 볼륨 ID 대신 PVC 추상 이름만 참조한다.</div></div>
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#B45309;">2</span><div class="c-body"><strong>RWO 공유 금지</strong> — 블록 스토리지는 동시에 한 노드에만 붙으므로 StatefulSet을 쓴다.</div></div>
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#2563EB;">3</span><div class="c-body"><strong>fsGroup 최적화</strong> — 파일 수백만 개 볼륨은 <span class="code-chip">OnRootMismatch</span>가 필수다.</div></div>
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#17263C;">★</span><div class="c-body"><strong>DB 표준</strong> — OLTP DB는 EFS/NFS(RWX)가 아닌 로컬/EBS(RWO)를 사용한다.</div></div>`,
  },

  // SLIDE 09
  {
    file: "tvr-slide-09.jpg",
    title: "설정의 디커플링: ConfigMap과 Secret 주입 구조",
    subtitle: "Build Once, Deploy Anywhere 원칙과 envFrom(고정) vs volumeMounts(..data 원자적 스왑) 및 Secret 보안 계층",
    outOfScope: "<strong>Spring @RefreshScope</strong> 등 앱 프레임워크 내부 리로드 구현 제외",
    bodyHtml: `
      <!-- Left: Sources -->
      <div class="abs stage-box" style="left:40px; top:112px; width:390px; height:602px;"></div>
      <div class="abs pill" style="left:60px; top:128px; background:#17263C;">1. 설정 저장소 &amp; 보안</div>

      <div class="abs card card-legacy" style="left:62px; top:172px; width:346px; height:112px;">
        <div class="c-title">External Secrets / Sealed Secrets</div>
        <div class="c-sub">AWS KMS · Vault에서 런타임 동기화<br/>평문 Base64 Secret Git 커밋 절대 금지</div>
      </div>

      <div class="abs card card-blue-w" style="left:62px; top:308px; width:346px; height:158px;">
        <div class="c-title" style="color:#2563EB;">ConfigMap (비민감 설정)</div>
        <div class="c-sub"><span class="code-chip">application.yml</span> · Feature Flag (최대 1MiB)<br/><span class="code-chip">immutable: true</span> 설정 시 Kubelet Watch 종료로 API Server 부하 절감</div>
      </div>

      <div class="abs card card-amber" style="left:62px; top:490px; width:346px; height:200px;">
        <div class="c-title" style="color:#B45309;">Secret (민감 정보)</div>
        <div class="c-sub">
          • Base64 인코딩 ≠ 암호화!<br/>
          • API Server <span class="code-chip">EncryptionConfiguration</span>으로 etcd 저장 시 AES/KMS 암호화 필수<br/>
          • Kubelet은 디스크가 아닌 RAM(<span class="code-chip">tmpfs</span>)에 마운트
        </div>
      </div>

      <!-- Center: 3 Injection Mechanisms (Mint Highlight) -->
      <div class="abs mint-zone" style="left:470px; top:112px; width:596px; height:602px;"></div>
      <div class="abs pill" style="left:490px; top:128px; background:#0F766E;">2. Kubelet 주입 방식 3종 비교</div>

      <div class="abs card" style="left:492px; top:172px; width:552px; height:128px;">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <span class="c-title">Path A: 환경 변수 (env / envFrom)</span>
          <span class="num-p" style="background:#64748B;">갱신 불가 (고정)</span>
        </div>
        <div class="c-sub" style="margin-top:6px;">프로세스 기동 시 <span class="code-chip">environ</span> 메모리에 1회 주입 → ConfigMap을 고쳐도 <strong>Pod 재시작 전까지 값 불변</strong></div>
      </div>

      <div class="abs card card-mint" style="left:492px; top:324px; width:552px; height:228px;">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <span class="c-title" style="color:#0F766E;">Path B: 볼륨 마운트 (디렉토리 전체)</span>
          <span class="num-p" style="background:#0F766E;">실시간 자동 갱신</span>
        </div>
        <div class="c-sub" style="margin-top:6px;">Kubelet이 약 1분 주기로 감지 후 <span class="code-chip">rename()</span> 심볼릭 링크 원자적 스왑 (Torn Read 방지)</div>
        <div style="display:grid; grid-template-columns:1fr 1.1fr 1fr; margin-top:10px;">
          <div class="tbl-cell" style="background:#F0FDFA; font-weight:700;">마운트 파일</div>
          <div class="tbl-cell" style="background:#F0FDFA; font-weight:700;">심볼릭 링크</div>
          <div class="tbl-cell" style="background:#F0FDFA; font-weight:700;">실제 스냅샷</div>
          <div class="tbl-cell">application.yml</div>
          <div class="tbl-cell">→ ..data/...</div>
          <div class="tbl-cell">..2026_12_29/</div>
        </div>
      </div>

      <div class="abs card card-red" style="left:492px; top:576px; width:552px; height:114px;">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <span class="c-title" style="color:#DC2626;">Path C: volumeMounts + subPath</span>
          <span class="num-p" style="background:#DC2626;">갱신 중단 (주의!)</span>
        </div>
        <div class="c-sub" style="margin-top:4px;">단일 파일 Bind Mount 직결로 <span class="code-chip">..data</span> 교체가 꺼짐 → 동적 리로드 시 전용 폴더 마운트 필수</div>
      </div>

      <!-- Right: Running Pod -->
      <div class="abs stage-box" style="left:1106px; top:112px; width:454px; height:602px;"></div>
      <div class="abs pill" style="left:1126px; top:128px; background:#2563EB;">3. 실행 중인 Pod 내부</div>

      <div class="abs card card-blue-w" style="left:1128px; top:172px; width:410px; height:316px;">
        <div class="c-title" style="color:#2563EB;">App Container</div>
        <div class="c-sub" style="margin-top:8px;">
          • <span class="code-chip">/proc/&lt;pid&gt;/environ</span> (envFrom)<br/>
          &nbsp;&nbsp;크래시 덤프·에러 로그 노출 주의<br/><br/>
          • <span class="code-chip">/app/config/</span> (ConfigMap readOnly)<br/>
          &nbsp;&nbsp;새 파일 버전 즉시 반영<br/><br/>
          • <span class="code-chip">/app/secrets/</span> (<span class="code-chip">defaultMode: 0400</span>)<br/>
          &nbsp;&nbsp;RAM(<span class="code-chip">tmpfs</span>) 마운트로 디스크 잔류 차단
        </div>
      </div>

      <div class="abs callout-dark" style="left:1128px; top:514px; width:410px; height:176px;">
        <div class="callout-dark-head">envFrom 변경 시 자동 롤아웃 패턴</div>
        <div style="padding:12px 14px; font-size:12.5px; line-height:1.55;">
          • Helm <span class="code-chip">checksum/config</span> 어노테이션 또는 Stakater <strong>Reloader</strong> 사용<br/>
          • ConfigMap/Secret 해시 변경을 감지해 Deployment를 자동 RollingUpdate 트리거
        </div>
      </div>

      <svg class="overlay" viewBox="0 0 1600 900">
        ${ARROW_DEFS}
        <line x1="235" y1="284" x2="235" y2="484" stroke="#475569" stroke-width="2" stroke-dasharray="5 4" marker-end="url(#arr-ink)" />
        <!-- Sources -> 3 paths -->
        <path d="M 408 360 L 446 360 L 446 236 L 486 236" fill="none" stroke="#2563EB" stroke-width="2.5" marker-end="url(#arr-blue)" />
        <line x1="408" y1="438" x2="486" y2="438" stroke="#0F766E" stroke-width="3.5" marker-end="url(#arr-mint)" />
        <path d="M 408 590 L 446 590 L 446 633 L 486 633" fill="none" stroke="#DC2626" stroke-width="2" stroke-dasharray="5 4" marker-end="url(#arr-red)" />
        <!-- 3 paths -> App Container -->
        <line x1="1044" y1="236" x2="1122" y2="236" stroke="#2563EB" stroke-width="2.5" marker-end="url(#arr-blue)" />
        <line x1="1044" y1="418" x2="1122" y2="418" stroke="#0F766E" stroke-width="3.5" marker-end="url(#arr-mint)" />
      </svg>`,
    legendHtml: `
      <span>──▶ 설정 주입 및 실시간 스왑</span>
      <span>- -▶ 외부 KMS 동기화 / subPath 제한 경로</span>
      <span><span class="num-p" style="background:#0F766E;">..data</span> 원자적 심볼릭 링크 교체</span>`,
    notesHtml: `
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#0F766E;">1</span><div class="c-body"><strong>원자적 교체</strong> — <span class="code-chip">..data</span> 스왑 덕분에 여러 설정 파일이 절반만 바뀌는 현상이 없다.</div></div>
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#DC2626;">!</span><div class="c-body"><strong>subPath 함정</strong> — 파일 1개만 덮어쓰는 <span class="code-chip">subPath</span>는 자동 업데이트가 꺼진다.</div></div>
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#B45309;">3</span><div class="c-body"><strong>Secret 보호</strong> — etcd 암호화(Encryption at Rest) + RBAC 차단 + ESO 3박자가 필수다.</div></div>
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#2563EB;">4</span><div class="c-body"><strong>불변 스냅샷</strong> — 수정 없는 ConfigMap은 <span class="code-chip">immutable: true</span>로 성능을 지킨다.</div></div>`,
  },

  // SLIDE 10
  {
    file: "tvr-slide-10.jpg",
    title: "제로 트러스트 보안 뼈대: RBAC (인증과 인가)",
    subtitle: "API Server 3단계 관문을 지나 Subject → Binding → Role(API Groups · Resources · Verbs)로 권한을 통제한다",
    outOfScope: "<strong>Pod Security Standards(PSS)</strong> 및 CNI NetworkPolicy 패킷 필터링 제외",
    bodyHtml: `
      <!-- Top Gate Banner -->
      <div class="abs stage-box" style="left:40px; top:112px; width:1520px; height:108px;"></div>
      <div class="abs pill" style="left:60px; top:124px; background:#17263C;">kube-apiserver 인가 파이프라인</div>
      <div class="abs card card-blue-w" style="left:60px; top:156px; width:440px; height:52px; padding:8px 14px;"><div class="c-title" style="font-size:13.5px;">1. AuthN (인증): X.509 · OIDC · SA JWT</div></div>
      <div class="abs card card-mint" style="left:560px; top:156px; width:470px; height:52px; padding:8px 14px;"><div class="c-title" style="font-size:13.5px; color:#0F766E;">2. AuthZ (RBAC): 허용 1개면 통과 / 기본 403 Deny</div></div>
      <div class="abs card card-amber-w" style="left:1090px; top:156px; width:446px; height:52px; padding:8px 14px;"><div class="c-title" style="font-size:13.5px; color:#B45309;">3. Admission: Mutating → Schema → Validating</div></div>

      <!-- Bottom 3 Columns -->
      <!-- Col 1: Who (Subject) -->
      <div class="abs stage-box" style="left:40px; top:240px; width:400px; height:474px;"></div>
      <div class="abs pill" style="left:56px; top:256px; background:#2563EB;">Who · Subject (주체)</div>
      <div class="abs card card-blue-w" style="left:56px; top:296px; width:368px; height:120px;">
        <div class="c-title">User / Group (외부 사람)</div>
        <div class="c-sub">DB에 User 객체 없음 · 인증서 CN 또는 사내 SSO OIDC 클레임으로 식별</div>
      </div>
      <div class="abs card card-mint" style="left:56px; top:438px; width:368px; height:256px;">
        <div class="c-title" style="color:#0F766E;">ServiceAccount (Pod 프로세스)</div>
        <div class="c-sub" style="margin-top:6px;">
          • K8s 1.24+ 단기 <span class="code-chip">Projected JWT</span><br/>
          • 클라우드 IAM 연동 (AWS IRSA / GCP WI)<br/><br/>
          • <strong>일반 웹앱 필수:</strong> <span class="code-chip">automountServiceAccountToken: false</span>로 토큰 탈취 원천 차단
        </div>
      </div>

      <!-- Col 2: Link (Binding) -->
      <div class="abs amber-zone" style="left:476px; top:240px; width:480px; height:474px;"></div>
      <div class="abs pill" style="left:492px; top:256px; background:#B45309;">Link · Binding (적용 범위 결정)</div>
      <div class="abs card card-amber-w" style="left:492px; top:296px; width:448px; height:180px;">
        <div class="c-title" style="color:#B45309;">RoleBinding (단일 네임스페이스)</div>
        <div class="c-sub" style="margin-top:6px;">
          • <span class="code-chip">Role</span> → 해당 네임스페이스 적용<br/>
          • <span class="code-chip">ClusterRole</span> → <strong>해당 네임스페이스 내로 범위 축소</strong> 재사용 가능! (예: 팀별 <span class="code-chip">edit</span> 부여)
        </div>
      </div>
      <div class="abs card card-amber-w" style="left:492px; top:496px; width:448px; height:198px;">
        <div class="c-title" style="color:#B45309;">ClusterRoleBinding (클러스터 전역)</div>
        <div class="c-sub" style="margin-top:6px;">
          • 모든 네임스페이스 + Node/PV 전역 리소스<br/>
          • Prometheus · Ingress Controller · Autoscaler<br/>
          • <strong style="color:#DC2626;">주의:</strong> 네임스페이스 <span class="code-chip">Role</span>은 연결 불가!
        </div>
      </div>

      <!-- Col 3: What (Role Rules) -->
      <div class="abs mint-zone" style="left:992px; top:240px; width:568px; height:474px;"></div>
      <div class="abs pill" style="left:1008px; top:256px; background:#0F766E;">What · Role / ClusterRole (화이트리스트)</div>
      <div class="abs card card-mint" style="left:1008px; top:296px; width:536px; height:228px;">
        <div class="c-title" style="color:#0F766E;">최소 권한 Rule 매트릭스 (Deny 문법 없음)</div>
        <div style="display:grid; grid-template-columns:0.75fr 1fr 1.1fr 0.9fr; margin-top:8px;">
          <div class="tbl-cell" style="background:#F0FDFA; font-weight:700;">apiGroups</div>
          <div class="tbl-cell" style="background:#F0FDFA; font-weight:700;">resources</div>
          <div class="tbl-cell" style="background:#F0FDFA; font-weight:700;">resourceNames</div>
          <div class="tbl-cell" style="background:#F0FDFA; font-weight:700;">verbs</div>
          <div class="tbl-cell">"" (core)</div><div class="tbl-cell">configmaps</div><div class="tbl-cell">feature-flags</div><div class="tbl-cell">get</div>
          <div class="tbl-cell">apps</div><div class="tbl-cell">deployments</div><div class="tbl-cell">*</div><div class="tbl-cell">get, list</div>
        </div>
        <div class="c-sub" style="margin-top:8px;">특정 리소스 1개만 열 때는 <span class="code-chip">resourceNames</span>로 추가 제한</div>
      </div>

      <div class="abs callout-dark" style="left:1008px; top:544px; width:536px; height:150px; border-color:#DC2626;">
        <div class="callout-dark-head" style="background:#DC2626;">위험 권한 &amp; 사전 시뮬레이션</div>
        <div style="padding:10px 12px; font-size:12px; line-height:1.55;">
          • <span class="code-chip">secrets list/watch</span> 및 <span class="code-chip">pods/exec</span>는 우회 권한 상승 위험!<br/>
          • 반영 전 검증: <span class="code-chip">kubectl auth can-i list secrets --as=system:serviceaccount:prod:app</span>
        </div>
      </div>

      <svg class="overlay" viewBox="0 0 1600 900">
        ${ARROW_DEFS}
        <line x1="500" y1="182" x2="554" y2="182" stroke="#0F766E" stroke-width="2.5" marker-end="url(#arr-mint)" />
        <line x1="1030" y1="182" x2="1084" y2="182" stroke="#B45309" stroke-width="2.5" marker-end="url(#arr-amber)" />
        <!-- Subject -> Binding -> Role -->
        <line x1="424" y1="356" x2="486" y2="356" stroke="#2563EB" stroke-width="2.5" marker-end="url(#arr-blue)" />
        <line x1="424" y1="566" x2="486" y2="566" stroke="#0F766E" stroke-width="2.5" marker-end="url(#arr-mint)" />
        <line x1="940" y1="386" x2="1002" y2="386" stroke="#0F766E" stroke-width="3" marker-end="url(#arr-mint)" />
        <path d="M 940 595 L 972 595 L 972 440 L 1002 440" fill="none" stroke="#B45309" stroke-width="2.5" stroke-dasharray="5 4" marker-end="url(#arr-amber)" />
      </svg>`,
    legendHtml: `
      <span>──▶ 인증·인가 및 네임스페이스 바인딩</span>
      <span>- -▶ ClusterRole 전역 바인딩</span>
      <span><span class="num-p" style="background:#0F766E;">Least Privilege</span> resourceNames · 토큰 마운트 해제</span>`,
    notesHtml: `
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#2563EB;">1</span><div class="c-body"><strong>토큰 차단</strong> — K8s API를 안 부르는 앱은 <span class="code-chip">automountServiceAccountToken: false</span>가 기본이다.</div></div>
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#B45309;">2</span><div class="c-body"><strong>범위 분리</strong> — 템플릿 재사용은 <span class="code-chip">ClusterRole</span>로, 범위 축소는 <span class="code-chip">RoleBinding</span>으로 한다.</div></div>
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#0F766E;">3</span><div class="c-body"><strong>정밀 제한</strong> — Secret 읽기 권한은 반드시 <span class="code-chip">resourceNames</span>로 특정 키만 연다.</div></div>
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#DC2626;">4</span><div class="c-body"><strong>사전 검증</strong> — 적용 전 <span class="code-chip">kubectl auth can-i --as=...</span>로 의도치 않은 허용을 검증한다.</div></div>`,
  },

  // SLIDE 11
  {
    file: "tvr-slide-11.jpg",
    title: "자원 보호와 정밀한 스케줄링 제어 메커니즘",
    subtitle: "Requests/Limits가 커널 cgroups와 QoS 등급을 결정하고, Affinity와 Taint/Toleration이 장애 도메인을 격리한다",
    outOfScope: "<strong>Karpenter / Cluster Autoscaler</strong> 노드 프로비저닝 상세 제외",
    bodyHtml: `
      <!-- Left: cgroups & QoS (Mint Highlight) -->
      <div class="abs mint-zone" style="left:40px; top:112px; width:770px; height:602px;"></div>
      <div class="abs pill" style="left:60px; top:128px; background:#0F766E;">1. 커널 cgroups 제어 &amp; Pod QoS</div>

      <div class="abs card card-blue-w" style="left:62px; top:172px; width:352px; height:198px;">
        <div class="c-title" style="color:#2563EB;">Requests (최소 보장선)</div>
        <div class="c-sub" style="margin-top:6px;">
          • 스케줄러가 노드 여유 자원 계산 기준<br/>
          • 커널 <span class="code-chip">cpu.weight</span> 가중치 결정<br/>
          • 부족 시 <span class="code-chip">Pending</span> 대기<br/>
          • <span class="code-chip">LimitRange</span> / <span class="code-chip">ResourceQuota</span>로 거버넌스 강제
        </div>
      </div>

      <div class="abs card card-red" style="left:436px; top:172px; width:352px; height:198px;">
        <div class="c-title" style="color:#DC2626;">Limits (커널 강제 상한)</div>
        <div class="c-sub" style="margin-top:6px;">
          • <strong>CPU 초과:</strong> 100ms <span class="code-chip">CFS Quota</span> 소진 시 강제 동결(Throttling) → p99 급등!<br/>
          • <strong>Memory 초과:</strong> 즉시 <span class="code-chip">OOMKilled (Exit 137)</span><br/>
          • 권장: Mem <span class="code-chip">req==limit</span>, CPU limit 생략 검토
        </div>
      </div>

      <div class="abs card card-mint" style="left:62px; top:394px; width:726px; height:296px;">
        <div class="c-title" style="color:#0F766E;">Pod QoS 3등급 &amp; 노드 메모리 부족 시 퇴거(Eviction) 서열</div>
        <div style="display:grid; grid-template-columns:1fr 1.45fr 1.25fr; margin-top:10px;">
          <div class="tbl-cell" style="background:#F0FDFA; font-weight:700;">QoS 등급</div>
          <div class="tbl-cell" style="background:#F0FDFA; font-weight:700;">설정 조건</div>
          <div class="tbl-cell" style="background:#F0FDFA; font-weight:700;">OOM 퇴거 순서</div>
          <div class="tbl-cell" style="color:#059669; font-weight:700;">Guaranteed</div><div class="tbl-cell">모든 컨테이너 CPU/Mem req == limit</div><div class="tbl-cell">3순위 (최후까지 보호)</div>
          <div class="tbl-cell" style="color:#B45309; font-weight:700;">Burstable</div><div class="tbl-cell">일부 req 또는 limit만 지정</div><div class="tbl-cell">2순위 (초과율 비례 퇴거)</div>
          <div class="tbl-cell" style="color:#DC2626; font-weight:700;">BestEffort</div><div class="tbl-cell">req / limit 모두 미지정</div><div class="tbl-cell">1순위 (가장 먼저 사살)</div>
        </div>
        <div class="c-sub" style="margin-top:12px;">커널 OOM Killer는 <span class="code-chip">oom_score_adj</span>가 가장 높은 BestEffort 파드부터 골라 사살해 노드를 지킨다.</div>
      </div>

      <!-- Right: Placement Rules -->
      <div class="abs stage-box" style="left:842px; top:112px; width:718px; height:602px;"></div>
      <div class="abs pill" style="left:862px; top:128px; background:#B45309;">2. 정밀 스케줄링 배치 (격리 &amp; 분산)</div>

      <!-- Taint + Toleration + NodeAffinity -->
      <div class="abs card card-amber" style="left:864px; top:172px; width:674px; height:270px;">
        <div class="c-title" style="color:#B45309;">전용 노드 3종 세트: Taint + Toleration + nodeAffinity</div>
        <div style="display:grid; grid-template-columns:1fr 1.15fr; gap:18px; margin-top:12px;">
          <div class="card card-red" style="padding:10px 12px;">
            <div class="c-title" style="font-size:13.5px;">일반 웹 Pod (면역 없음)</div>
            <div class="c-sub">GPU 노드의 <span class="code-chip">NoSchedule</span> Taint에 막혀 일반 CPU 노드로만 배치</div>
          </div>
          <div class="card card-mint" style="padding:10px 12px;">
            <div class="c-title" style="font-size:13.5px; color:#0F766E;">전용 GPU 노드 (Taint)</div>
            <div class="c-sub"><span class="code-chip">dedicated=gpu:NoSchedule</span><br/>GPU Pod는 <strong>Toleration(입장권) + nodeAffinity(자석)</strong> 둘 다 필요!</div>
          </div>
        </div>
        <div class="c-sub" style="margin-top:12px;">주의: Toleration만 주면 일반 CPU 노드로도 스케줄링되므로 <span class="code-chip">nodeAffinity</span>와 반드시 세트로 묶는다.</div>
      </div>

      <!-- PodAntiAffinity -->
      <div class="abs card card-blue-w" style="left:864px; top:462px; width:674px; height:228px;">
        <div class="c-title" style="color:#2563EB;">고가용성 분산: podAntiAffinity &amp; TopologySpreadConstraints</div>
        <div style="display:grid; grid-template-columns:repeat(3,1fr); gap:12px; margin-top:12px;">
          <div class="card" style="text-align:center; padding:10px;"><div class="c-title" style="font-size:13.5px;">AZ-a</div><div class="c-sub">payment-api #1</div></div>
          <div class="card" style="text-align:center; padding:10px;"><div class="c-title" style="font-size:13.5px;">AZ-b</div><div class="c-sub">payment-api #2</div></div>
          <div class="card" style="text-align:center; padding:10px;"><div class="c-title" style="font-size:13.5px;">AZ-c</div><div class="c-sub">payment-api #3</div></div>
        </div>
        <div class="c-sub" style="margin-top:12px;"><span class="code-chip">topologyKey: topology.kubernetes.io/zone</span>으로 단일 AZ 장애 시에도 생존</div>
      </div>

      <svg class="overlay" viewBox="0 0 1600 900">
        ${ARROW_DEFS}
        <!-- BestEffort -> Guaranteed protection direction -->
        <line x1="414" y1="300" x2="430" y2="300" stroke="#17263C" stroke-width="2" marker-end="url(#arr-ink)" />
      </svg>`,
    legendHtml: `
      <span><span class="num-p" style="background:#059669;">Guaranteed</span> req == limit 최우선 보호</span>
      <span><span class="num-p" style="background:#DC2626;">BestEffort</span> 1순위 OOM 퇴거</span>
      <span><span class="num-p" style="background:#B45309;">Taint+Affinity</span> 전용 노드 격리</span>`,
    notesHtml: `
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#DC2626;">1</span><div class="c-body"><strong>CPU Throttling</strong> — 멀티스레드 앱은 CPU Limit이 낮으면 평균 사용률이 낮아도 p99가 100ms 튄다.</div></div>
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#0F766E;">2</span><div class="c-body"><strong>메모리 고정</strong> — 핵심 API는 Memory <span class="code-chip">requests == limits</span>로 예기치 못한 OOM을 막는다.</div></div>
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#B45309;">3</span><div class="c-body"><strong>3종 세트</strong> — 전용 노드 격리는 <span class="code-chip">Taint + Toleration + nodeAffinity</span>를 함께 건다.</div></div>
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#2563EB;">4</span><div class="c-body"><strong>AZ 분산</strong> — <span class="code-chip">podAntiAffinity</span>로 장애 도메인을 노드·가용 영역 단위로 찢어 배치한다.</div></div>`,
  },

  // SLIDE 12
  {
    file: "tvr-slide-12.jpg",
    title: "운영의 눈과 귀: 메트릭 관측성과 로깅 파이프라인",
    subtitle: "cAdvisor → Metrics Server → HPA 경량 오토스케일 경로와 Prometheus/Fluent Bit 장기 관측을 분리한다",
    outOfScope: "<strong>OpenTelemetry 분산 트레이싱(Span)</strong> 앱 계측 코드 상세 제외",
    bodyHtml: `
      <!-- Top: Realtime Metrics & HPA (Mint Highlight) -->
      <div class="abs mint-zone" style="left:40px; top:112px; width:1520px; height:290px;"></div>
      <div class="abs pill" style="left:60px; top:126px; background:#0F766E;">Path 1 · 제어 메트릭 &amp; HPA (인메모리 경량)</div>

      <div class="abs card" style="left:62px; top:168px; width:300px; height:158px;">
        <div class="c-title">1. cAdvisor (Kubelet 내장)</div>
        <div class="c-sub" style="margin-top:6px;">워커 노드 커널 cgroups에서 CPU · Memory · FS 지표를 긁어 <span class="code-chip">/metrics/cadvisor</span> 노출</div>
      </div>

      <div class="abs card card-mint" style="left:434px; top:168px; width:320px; height:158px;">
        <div class="c-title" style="color:#0F766E;">2. Metrics Server</div>
        <div class="c-sub" style="margin-top:6px;">최근 15~60초 스냅샷만 RAM 보관 (과거 이력 없음!)<br/><span class="code-chip">kubectl top</span> 및 HPA 전용 공급자</div>
      </div>

      <div class="abs card card-blue" style="left:826px; top:168px; width:336px; height:158px;">
        <div class="c-title" style="color:#2563EB;">3. HPA Controller (15초 루프)</div>
        <div class="c-sub" style="margin-top:6px;"><span class="code-chip">ceil[curr * (metric / target)]</span><br/><strong style="color:#DC2626;">주의:</strong> <span class="code-chip">requests.cpu</span> 누락 시 <span class="code-chip">&lt;unknown&gt;</span> 동작 불가!</div>
      </div>

      <div class="abs card" style="left:1234px; top:168px; width:302px; height:158px;">
        <div class="c-title">4. Replica 조절 (안정화)</div>
        <div class="c-sub" style="margin-top:6px;">• 10% 불감대(Tolerance)<br/>• 5분 Scale-down 안정화 윈도우<br/>• VPA와 동시 CPU 제어 금지</div>
      </div>

      <div class="abs card" style="left:62px; top:344px; width:1474px; height:42px; display:flex; align-items:center; justify-content:space-between; padding:0 16px;">
        <span style="font-size:12.5px;"><strong>Kafka/SQS 큐 적체 대응:</strong> I/O 대기는 CPU가 낮아 기본 HPA가 안 돎 → <strong>KEDA</strong>로 Queue Lag / RPS 기반 0→N 스케일링</span>
        <span class="code-chip">custom.metrics.k8s.io</span>
      </div>

      <!-- Bottom-Left: Long-term Metrics -->
      <div class="abs stage-box" style="left:40px; top:424px; width:746px; height:290px;"></div>
      <div class="abs pill" style="left:58px; top:440px; background:#2563EB;">Path 2 · 장기 관측</div>
      <div class="abs" style="left:198px; top:440px; height:24px; display:flex; align-items:center; font-size:16px; font-weight:700;">Prometheus + Alertmanager + Grafana</div>

      <div class="abs card card-blue-w" style="left:58px; top:484px; width:334px; height:206px;">
        <div class="c-title" style="font-size:14.5px;">Prometheus TSDB (디스크)</div>
        <div class="c-sub" style="margin-top:8px;">• cAdvisor + <span class="code-chip">kube-state-metrics</span><br/>• TPS · 큐 길이 · p99 지연 장기 시계열 저장</div>
      </div>
      <div class="abs card" style="left:436px; top:484px; width:332px; height:206px;">
        <div class="c-title" style="font-size:14.5px;">Grafana &amp; Alertmanager</div>
        <div class="c-sub" style="margin-top:8px;">• 어제 새벽 3시 스파이크 회고<br/>• 임계치 초과 시 Slack/PagerDuty 온콜 경보</div>
      </div>

      <!-- Bottom-Right: Stdout Logging -->
      <div class="abs amber-zone" style="left:814px; top:424px; width:746px; height:290px;"></div>
      <div class="abs pill" style="left:832px; top:440px; background:#B45309;">Path 3 · 중앙 로깅</div>
      <div class="abs" style="left:972px; top:440px; height:24px; display:flex; align-items:center; font-size:16px; font-weight:700;">stdout/stderr → DaemonSet 수집 파이프라인</div>

      <div class="abs card card-amber-w" style="left:832px; top:484px; width:334px; height:140px;">
        <div class="c-title" style="font-size:14.5px;">App → Kubelet 로그 로테이션</div>
        <div class="c-sub">JSON <span class="code-chip">stdout</span> → <span class="code-chip">/var/log/pods</span> 저장 (<span class="code-chip">kubectl logs</span>)</div>
      </div>
      <div class="abs card card-mint" style="left:1210px; top:484px; width:332px; height:140px;">
        <div class="c-title" style="font-size:14.5px; color:#0F766E;">Fluent Bit / Promtail → Loki</div>
        <div class="c-sub">노드 DaemonSet이 ns/pod 태깅 후 중앙 전송</div>
      </div>
      <div class="abs callout-dark" style="left:832px; top:642px; width:710px; height:50px; border-color:#DC2626;">
        <div style="padding:12px 14px; font-size:12px; color:#DC2626; font-weight:700;">안티패턴: 컨테이너 내부 파일(/app/logs)에 직접 쓰면 노드 DiskPressure로 전체 파드 퇴거!</div>
      </div>

      <svg class="overlay" viewBox="0 0 1600 900">
        ${ARROW_DEFS}
        <line x1="362" y1="247" x2="428" y2="247" stroke="#0F766E" stroke-width="3" marker-end="url(#arr-mint)" />
        <line x1="754" y1="247" x2="820" y2="247" stroke="#2563EB" stroke-width="3" marker-end="url(#arr-blue)" />
        <line x1="1162" y1="247" x2="1228" y2="247" stroke="#17263C" stroke-width="3" marker-end="url(#arr-ink)" />
        <!-- Bottom arrows -->
        <line x1="392" y1="587" x2="430" y2="587" stroke="#2563EB" stroke-width="2.5" marker-end="url(#arr-blue)" />
        <line x1="1166" y1="554" x2="1204" y2="554" stroke="#B45309" stroke-width="2.5" marker-end="url(#arr-amber)" />
      </svg>

      <div class="abs" style="left:384px; top:216px;"><span class="num-c" style="background:#0F766E;">1</span></div>
      <div class="abs" style="left:776px; top:216px;"><span class="num-c" style="background:#2563EB;">2</span></div>
      <div class="abs" style="left:1184px; top:216px;"><span class="num-c" style="background:#17263C;">3</span></div>`,
    legendHtml: `
      <span>──▶ 메트릭 수집 · 스케일링 · 로그 파이프라인</span>
      <span><span class="num-p" style="background:#0F766E;">Metrics Server</span> 인메모리 최신값</span>
      <span><span class="num-p" style="background:#2563EB;">Prometheus</span> 디스크 TSDB 장기 저장</span>`,
    notesHtml: `
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#0F766E;">1</span><div class="c-body"><strong>이력 부재</strong> — Metrics Server는 RAM만 쓰므로 과거 추이는 Prometheus가 담당한다.</div></div>
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#2563EB;">2</span><div class="c-body"><strong>분모 필수</strong> — HPA 대상 파드에 <span class="code-chip">requests</span>가 빠지면 <span class="code-chip">&lt;unknown&gt;</span>으로 멈춘다.</div></div>
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#B45309;">3</span><div class="c-body"><strong>표준 출력</strong> — 컨테이너 로그는 반드시 <span class="code-chip">stdout/stderr</span>로 빼야 로테이션·수집된다.</div></div>
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#17263C;">★</span><div class="c-body"><strong>이벤트 기반</strong> — Kafka Consumer처럼 CPU가 낮은 워커는 KEDA로 큐 길이를 본다.</div></div>`,
  },

  // SLIDE 13
  {
    file: "tvr-slide-13.jpg",
    title: "생태계 확장과 패키징: CRD와 Helm Chart",
    subtitle: "API를 도메인 리소스로 확장하는 CRD + 실행 엔진 Operator, 그리고 배포 패키징 Helm/Kustomize",
    outOfScope: "<strong>Kubebuilder / Operator SDK</strong> Go Reconcile 코드 구현 상세 제외",
    bodyHtml: `
      <!-- Left: CRD + Operator (Mint Highlight) -->
      <div class="abs mint-zone" style="left:40px; top:112px; width:800px; height:602px;"></div>
      <div class="abs pill" style="left:60px; top:128px; background:#0F766E;">1. API 확장 &amp; Operator 자동화</div>

      <div class="abs card card-blue-w" style="left:62px; top:172px; width:354px; height:158px;">
        <div class="c-title" style="color:#2563EB;">CRD (CustomResourceDefinition)</div>
        <div class="c-sub" style="margin-top:6px;">API Server에 새 리소스 타입과 OpenAPI v3 검증 스키마 동적 등록<br/>(<span class="code-chip">/apis/cert-manager.io/...</span>)</div>
      </div>

      <div class="abs card" style="left:466px; top:172px; width:352px; height:158px;">
        <div class="c-title">CR 인스턴스 (etcd 저장)</div>
        <div class="c-sub" style="margin-top:6px;"><span class="code-chip">Certificate</span> · <span class="code-chip">Kafka</span> · <span class="code-chip">Application</span><br/><strong style="color:#DC2626;">주의:</strong> CRD만 apply하면 etcd에 글자만 저장될 뿐 아무 일도 안 일어남!</div>
      </div>

      <div class="abs card card-mint" style="left:62px; top:370px; width:756px; height:172px;">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <span class="c-title" style="color:#0F766E;">Operator (Custom Controller Pod · Reconcile 루프)</span>
          <span class="num-p" style="background:#0F766E;">실행 엔진</span>
        </div>
        <div class="c-sub" style="margin-top:8px;">
          CR을 Informer로 Watch하며 인간 운영자의 Runbook을 코드로 자동 실행:<br/>
          • <strong>cert-manager:</strong> TLS 만료 30일 전 자동 갱신 &nbsp; • <strong>ArgoCD:</strong> Git Diff 자동 Sync<br/>
          • <strong>Prometheus Operator:</strong> 라벨 기반 scrape 자동 반영 &nbsp; • <strong>Strimzi/CNPG:</strong> DB 페일오버·WAL 백업
        </div>
      </div>

      <div class="abs callout-dark" style="left:62px; top:568px; width:756px; height:124px;">
        <div class="callout-dark-head">장애 진단 포인트: CRD가 작동하지 않을 때</div>
        <div style="padding:10px 14px; font-size:12.5px; line-height:1.5;">
          리소스 YAML(<span class="code-chip">kubectl get certificate</span>) 자체는 항상 <span class="code-chip">created</span>로 보인다. 실제 원인은 그 CR을 감시하는 <strong>Operator 컨트롤러 파드의 로그</strong>에 있다.
        </div>
      </div>

      <!-- Right: Helm & Kustomize -->
      <div class="abs stage-box" style="left:876px; top:112px; width:684px; height:602px;"></div>
      <div class="abs pill" style="left:896px; top:128px; background:#B45309;">2. 패키징 &amp; 선언적 GitOps</div>

      <div class="abs card card-amber" style="left:898px; top:172px; width:640px; height:214px;">
        <div class="c-title" style="color:#B45309;">Helm v3 Chart (Go 템플릿 + values.yaml)</div>
        <div class="c-sub" style="margin-top:6px;">
          • <span class="code-chip">helm template ... | kubectl apply --dry-run=server</span>로 사전 검증<br/>
          • <span class="code-chip">helm upgrade --atomic</span> 실패 시 자동 롤백<br/>
          • Tiller 제거 → 릴리즈 이력을 네임스페이스 <span class="code-chip">Secret (sh.helm.release.v1.*)</span>에 저장<br/>
          <strong style="color:#DC2626;">금기:</strong> 클러스터에서 <span class="code-chip">kubectl edit</span> 직접 수정 시 다음 upgrade에서 덮어쓰기/충돌!
        </div>
      </div>

      <div class="abs card card-blue-w" style="left:898px; top:408px; width:640px; height:136px;">
        <div class="c-title" style="color:#2563EB;">Kustomize (Overlay 패치 · kubectl -k 내장)</div>
        <div class="c-sub" style="margin-top:6px;">템플릿 문법(<span class="code-chip">{{ }}</span>) 없이 순수 YAML <span class="code-chip">base + prod overlay</span> 덧씌우기 → Git diff 가독성 우수 (사내 앱 배포에 인기)</div>
      </div>

      <div class="abs card card-mint" style="left:898px; top:566px; width:640px; height:126px;">
        <div class="c-title" style="color:#0F766E;">ArgoCD GitOps 조합 (표준 운영 파이프라인)</div>
        <div class="c-sub" style="margin-top:6px;">로컬 PC에서 직접 <span class="code-chip">helm upgrade</span> 대신 Git 저장소의 Chart + <span class="code-chip">values-prod.yaml</span>을 ArgoCD가 렌더링해 자동 Sync</div>
      </div>

      <svg class="overlay" viewBox="0 0 1600 900">
        ${ARROW_DEFS}
        <line x1="416" y1="251" x2="460" y2="251" stroke="#2563EB" stroke-width="2.5" marker-end="url(#arr-blue)" />
        <line x1="642" y1="330" x2="642" y2="364" stroke="#0F766E" stroke-width="3" stroke-dasharray="5 4" marker-end="url(#arr-mint)" />
        <line x1="1218" y1="544" x2="1218" y2="560" stroke="#0F766E" stroke-width="2.5" marker-end="url(#arr-mint)" />
      </svg>

      <div class="abs flow-tag" style="left:652px; top:336px;"><span class="num-c" style="background:#0F766E;">W</span> Watch &amp; Reconcile</div>`,
    legendHtml: `
      <span>──▶ API 등록 / GitOps Sync</span>
      <span>- -▶ Operator Watch 루프</span>
      <span><span class="num-p" style="background:#0F766E;">Operator</span> CRD + Controller 결합</span>
      <span><span class="num-p" style="background:#B45309;">Helm</span> 패키지·릴리즈 이력</span>`,
    notesHtml: `
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#2563EB;">1</span><div class="c-body"><strong>CRD 단독 무효</strong> — CRD는 스키마일 뿐, 실제 실행은 Operator 파드가 담당한다.</div></div>
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#B45309;">2</span><div class="c-body"><strong>Drift 금지</strong> — Helm/ArgoCD 관리 리소스를 <span class="code-chip">kubectl edit</span>로 직접 고치지 않는다.</div></div>
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#0F766E;">3</span><div class="c-body"><strong>사전 렌더링</strong> — 운영 반영 전 <span class="code-chip">helm template</span>와 <span class="code-chip">--atomic</span>으로 반쪽 배포를 막는다.</div></div>
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#17263C;">4</span><div class="c-body"><strong>역할 분담</strong> — 서드파티는 Helm Chart, 사내 서비스는 Kustomize/표준 Chart로 나눈다.</div></div>`,
  },

  // SLIDE 14 (Will be visually inspected with read_file!)
  {
    file: "tvr-slide-14.jpg",
    title: "실전 트러블슈팅 알고리즘 (CKAD 필수 진단 흐름도)",
    subtitle: "\"Pod가 Running인가?\" 단일 분기에서 시작해 Pending · CrashLoopBackOff · 네트워크 단절을 1분 안에 격리한다",
    outOfScope: "<strong>Control Plane 자체 장애</strong>(etcd Quorum 상실·인증서 만료) 복구 절차 제외",
    bodyHtml: `
      <!-- Root Entry Card -->
      <div class="abs card card-blue" style="left:40px; top:116px; width:430px; height:94px;">
        <div style="display:flex; align-items:center; gap:8px; margin-bottom:4px;">
          <span class="num-c" style="background:#2563EB;">0</span>
          <span class="c-title" style="margin:0; color:#2563EB;">진단 출발점: kubectl get pod -o wide</span>
        </div>
        <div class="c-body"><strong>핵심 질문:</strong> Pod가 <span class="code-chip">Running (Ready)</span> 상태인가?</div>
      </div>

      <!-- Left Branch: NO (Amber Zone) -->
      <div class="abs amber-zone" style="left:40px; top:254px; width:944px; height:460px;"></div>
      <div class="abs pill" style="left:58px; top:266px; background:#B45309;">NO · 기동 실패 / 반복 종료</div>

      <!-- NO-1: Pending -->
      <div class="abs card card-amber-w" style="left:60px; top:308px; width:284px; height:388px;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
          <span class="c-title" style="color:#B45309; margin:0;">1. Pending</span>
          <span class="num-p" style="background:#B45309;">NODE &lt;none&gt;</span>
        </div>
        <div class="c-sub">프로세스 미생성 → <span class="code-chip">logs</span> 공백</div>
        <div class="callout-dark" style="margin-top:12px;">
          <div class="callout-dark-head">1차 명령</div>
          <div style="padding:8px 10px; font-size:12px;"><span class="code-chip">kubectl describe pod</span><br/>하단 <span class="code-chip">Events:</span> 확인</div>
        </div>
        <div class="c-sub" style="margin-top:14px; line-height:1.6;">
          • CPU / Memory 자원 부족<br/>
          • 노드 Taint 미허용<br/>
          • PVC AZ 불일치 (<span class="code-chip">Immediate</span>)<br/>
          • <span class="code-chip">PodAntiAffinity</span> 충돌
        </div>
      </div>

      <!-- NO-2: ImagePull / CreateContainerConfigError -->
      <div class="abs card card-amber-w" style="left:368px; top:308px; width:288px; height:388px;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
          <span class="c-title" style="color:#B45309; margin:0;">2. Pull / Config 오류</span>
          <span class="num-p" style="background:#B45309;">노드 배정 후</span>
        </div>
        <div class="c-sub">이미지·설정 조립 단계 정지</div>
        <div class="callout-dark" style="margin-top:12px;">
          <div class="callout-dark-head">1차 명령</div>
          <div style="padding:8px 10px; font-size:12px;"><span class="code-chip">kubectl describe pod</span><br/>Events 원인 직독</div>
        </div>
        <div class="c-sub" style="margin-top:14px; line-height:1.6;">
          • <strong>ImagePullBackOff:</strong><br/>
          &nbsp;&nbsp;태그 오타 · <span class="code-chip">imagePullSecrets</span> 만료<br/>
          • <strong>CreateContainerConfigError:</strong><br/>
          &nbsp;&nbsp;참조한 ConfigMap/Secret 키 누락
        </div>
      </div>

      <!-- NO-3: CrashLoopBackOff -->
      <div class="abs card card-red" style="left:680px; top:308px; width:284px; height:388px;">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:6px; margin-bottom:8px;">
          <span class="c-title" style="color:#DC2626; margin:0; font-size:14.5px;">3. CrashLoopBackOff</span>
          <span class="num-p" style="background:#DC2626; font-size:11px; padding:0 7px;">RESTARTS ↑</span>
        </div>
        <div class="c-sub">지수 백오프 재시작 (10s → 5m)</div>
        <div class="callout-dark" style="margin-top:12px; border-color:#DC2626;">
          <div class="callout-dark-head" style="background:#DC2626;">필수 2단 명령</div>
          <div style="padding:8px 10px; font-size:11.5px; line-height:1.5;">
            ① <span class="code-chip">describe</span> (Last State/Exit)<br/>
            ② <span class="code-chip">logs --previous</span> (직전 로그)
          </div>
        </div>
        <div class="c-sub" style="margin-top:12px; line-height:1.55;">
          • <strong>Exit 0:</strong> 배치 Deployment 오용<br/>
          • <strong>Exit 1:</strong> 앱 예외 · DB 연결 실패<br/>
          • <strong>Exit 137:</strong> OOMKilled / Liveness<br/>
          • <strong>Exit 143:</strong> SIGTERM (Eviction)
        </div>
      </div>

      <!-- Right Branch: YES (Mint Highlight Zone) -->
      <div class="abs mint-zone" style="left:1012px; top:116px; width:548px; height:598px;"></div>
      <div class="abs pill" style="left:1032px; top:130px; background:#0F766E;">YES · Running이나 접속 불가 (이분 탐색)</div>

      <div class="abs card card-mint" style="left:1034px; top:176px; width:504px; height:118px;">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <span class="c-title" style="color:#0F766E;">1단계: Pod IP 직접 curl 테스트</span>
          <span class="num-p" style="background:#0F766E;">App / Policy</span>
        </div>
        <div class="c-sub" style="margin-top:4px;"><span class="code-chip">kubectl run tmp-diag --rm -it --image=curlimages/curl</span><br/>실패 시: 앱 <span class="code-chip">127.0.0.1</span> 바인딩 오류 또는 <strong>NetworkPolicy</strong> 차단</div>
      </div>

      <div class="abs card card-mint" style="left:1034px; top:328px; width:504px; height:118px;">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <span class="c-title" style="color:#0F766E;">2단계: EndpointSlices &amp; ClusterIP curl</span>
          <span class="num-p" style="background:#0F766E;">Service 계층</span>
        </div>
        <div class="c-sub" style="margin-top:4px;"><span class="code-chip">kubectl get endpointslices -l kubernetes.io/service-name=&lt;svc&gt;</span><br/>Pod IP OK + VIP 실패: <span class="code-chip">selector</span> · <span class="code-chip">targetPort</span> · Readiness 불일치</div>
      </div>

      <div class="abs card card-mint" style="left:1034px; top:480px; width:504px; height:118px;">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <span class="c-title" style="color:#0F766E;">3단계: Service DNS nslookup</span>
          <span class="num-p" style="background:#0F766E;">CoreDNS</span>
        </div>
        <div class="c-sub" style="margin-top:4px;"><span class="code-chip">nslookup &lt;svc&gt;.&lt;ns&gt;.svc.cluster.local</span><br/>ClusterIP OK + 도메인 실패: <strong>CoreDNS</strong> 장애 또는 Egress <span class="code-chip">:53</span> 차단</div>
      </div>

      <div class="abs callout-dark" style="left:1034px; top:622px; width:504px; height:74px;">
        <div class="callout-dark-head">0.5초 만에 죽어 exec 불가 시 우회 디버깅</div>
        <div style="padding:8px 12px; font-size:12px;"><span class="code-chip">kubectl debug &lt;pod&gt; --copy-to=dbg --container=app -- sh</span> (또는 <span class="code-chip">sleep 3600</span>)</div>
      </div>

      <svg class="overlay" viewBox="0 0 1600 900">
        ${ARROW_DEFS}
        <!-- Root -> YES (horizontal across gap) -->
        <line x1="470" y1="163" x2="1004" y2="163" stroke="#0F766E" stroke-width="3.5" marker-end="url(#arr-mint)" />
        <!-- Root -> NO distributor bar at y=232 (above amber-zone border y=254) -->
        <line x1="255" y1="210" x2="255" y2="232" stroke="#B45309" stroke-width="3" />
        <line x1="255" y1="232" x2="822" y2="232" stroke="#B45309" stroke-width="3" />
        <line x1="262" y1="232" x2="262" y2="302" stroke="#B45309" stroke-width="3" marker-end="url(#arr-amber)" />
        <line x1="512" y1="232" x2="512" y2="302" stroke="#B45309" stroke-width="3" marker-end="url(#arr-amber)" />
        <line x1="822" y1="232" x2="822" y2="302" stroke="#DC2626" stroke-width="3" marker-end="url(#arr-red)" />
        <!-- YES vertical binary search steps -->
        <line x1="1286" y1="294" x2="1286" y2="322" stroke="#0F766E" stroke-width="2.5" marker-end="url(#arr-mint)" />
        <line x1="1286" y1="446" x2="1286" y2="474" stroke="#0F766E" stroke-width="2.5" marker-end="url(#arr-mint)" />
      </svg>

      <!-- Clean pill badges on arrows -->
      <div class="abs flow-tag" style="left:668px; top:149px; border-color:#0F766E; color:#0F766E;">YES · Running (정상 기동)</div>
      <div class="abs flow-tag" style="left:336px; top:219px; border-color:#B45309; color:#B45309;">NO · STATUS별 3갈래 분기</div>`,
    legendHtml: `
      <span>──▶ 상태 분기 및 이분 탐색 격리 순서</span>
      <span><span class="num-p" style="background:#B45309;">NO</span> describe / logs --previous</span>
      <span><span class="num-p" style="background:#0F766E;">YES</span> Pod IP → ClusterIP → DNS 순차 격리</span>`,
    notesHtml: `
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#B45309;">1</span><div class="c-body"><strong>Pending</strong> — 컨테이너 자체가 뜨기 전이므로 <span class="code-chip">logs</span> 대신 <span class="code-chip">describe Events</span>를 본다.</div></div>
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#DC2626;">2</span><div class="c-body"><strong>CrashLoop</strong> — 항상 <span class="code-chip">Last State(ExitCode)</span> + <span class="code-chip">logs --previous</span>가 1세트다.</div></div>
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#0F766E;">3</span><div class="c-body"><strong>이분 탐색</strong> — Pod IP 직접 호출 성공 + Service 실패면 100% Selector/targetPort 문제다.</div></div>
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#17263C;">★</span><div class="c-body"><strong>일회성 진단</strong> — <span class="code-chip">--rm -it --restart=Never</span>로 점검 후 클러스터에 잔여 파드를 남기지 않는다.</div></div>`,
  },

  // SLIDE 15
  {
    file: "tvr-slide-15.jpg",
    title: "Synthesis: 유기적으로 결합된 쿠버네티스 랜드스케이프",
    subtitle: "트래픽 인입(Ingress→Service) · 워크로드 수렴(Deployment/HPA/PDB) · 상태(StatefulSet/PV) · 보안 가드레일의 총합",
    outOfScope: "<strong>외부 CI/CD 빌드</strong> 및 멀티 클러스터 페더레이션 아키텍처 제외",
    bodyHtml: `
      <!-- 1. Traffic Entry -->
      <div class="abs stage-box" style="left:40px; top:112px; width:280px; height:400px;"></div>
      <div class="abs pill" style="left:56px; top:128px; background:#2563EB;">1. 트래픽 인입</div>
      <div class="abs card" style="left:56px; top:166px; width:248px; height:72px; text-align:center;"><div class="c-title" style="font-size:14px;">사용자 브라우저</div><div class="c-sub">HTTPS 요청</div></div>
      <div class="abs card card-blue-w" style="left:56px; top:272px; width:248px; height:76px; text-align:center;"><div class="c-title" style="font-size:14px;">Cloud LB</div><div class="c-sub"><span class="code-chip">externalTrafficPolicy</span></div></div>
      <div class="abs card card-blue" style="left:56px; top:382px; width:248px; height:106px; text-align:center;"><div class="c-title" style="font-size:14px; color:#2563EB;">Ingress (TLS · L7)</div><div class="c-sub">Host/Path 라우팅</div></div>

      <!-- 2. Compute & Traffic Hub (Mint Highlight) -->
      <div class="abs mint-zone" style="left:350px; top:112px; width:770px; height:400px; padding:14px;">
        <span class="pill" style="background:#0F766E;">2. 서비스 &amp; 무상태 컴퓨트 수렴 루프</span>
      </div>

      <div class="abs card card-mint" style="left:370px; top:162px; width:256px; height:174px;">
        <div class="c-title" style="color:#0F766E;">Service &amp; EndpointSlices</div>
        <div class="c-sub" style="margin-top:6px;">• 가상 ClusterIP + CoreDNS<br/>• Readiness 통과 Pod만 등록<br/>• <span class="code-chip">kube-proxy</span> DNAT</div>
      </div>

      <div class="abs card" style="left:708px; top:154px; width:384px; height:166px; background:#F8FAFC;"></div>
      <div class="abs card" style="left:702px; top:160px; width:384px; height:166px; background:#F8FAFC;"></div>
      <div class="abs card card-blue-w" style="left:696px; top:166px; width:384px; height:170px;">
        <div class="c-title" style="color:#2563EB;">Deployment Pods (Stateless × N)</div>
        <div class="c-sub" style="margin-top:6px;">• <span class="code-chip">Readiness</span> + <span class="code-chip">preStop</span> 무중단 배포<br/>• <span class="code-chip">ConfigMap</span>(<span class="code-chip">..data</span>) &amp; <span class="code-chip">Secret</span>(<span class="code-chip">tmpfs</span>)</div>
      </div>

      <div class="abs card card-amber" style="left:370px; top:364px; width:256px; height:128px;">
        <div class="c-title" style="font-size:14px; color:#B45309;">PDB (중단 예산)</div>
        <div class="c-sub"><span class="code-chip">minAvailable: 2</span>로 노드 Drain/업그레이드 시 동시 다운 방어</div>
      </div>

      <div class="abs card" style="left:696px; top:364px; width:384px; height:128px;">
        <div class="c-title" style="font-size:14px;">cAdvisor → Metrics Server → HPA</div>
        <div class="c-sub">15초마다 <span class="code-chip">requests</span> 대비 사용률 계산해 Pod 수 탄력 확장 (큐 적체는 KEDA)</div>
      </div>

      <!-- 3. Stateful & Storage -->
      <div class="abs amber-zone" style="left:1150px; top:112px; width:410px; height:400px;"></div>
      <div class="abs pill" style="left:1168px; top:128px; background:#B45309;">3. 상태 영속 계층</div>
      <div class="abs card card-amber-w" style="left:1168px; top:166px; width:374px; height:120px;">
        <div class="c-title" style="font-size:14.5px; color:#B45309;">Headless SVC → StatefulSet</div>
        <div class="c-sub" style="margin-top:6px;">고정 DNS (<span class="code-chip">db-0</span>, <span class="code-chip">db-1</span>) · At-Most-One (Split-Brain 방지)</div>
      </div>
      <div class="abs card" style="left:1168px; top:332px; width:374px; height:156px;">
        <div class="c-title" style="font-size:14.5px;">PVC → StorageClass → PV</div>
        <div class="c-sub" style="margin-top:6px;"><span class="code-chip">WaitForFirstConsumer</span> · <span class="code-chip">Retain</span><br/>CSI 3단계(Provision · Attach · Mount)</div>
      </div>

      <!-- Bottom Guardrail Strip -->
      <div class="abs stage-box" style="left:40px; top:534px; width:1520px; height:180px; padding:16px;">
        <div style="display:flex; align-items:center; gap:10px; margin-bottom:12px;">
          <span class="pill" style="background:#17263C;">4. 제로 트러스트 가드레일 &amp; 관측성</span>
          <strong style="font-size:15px;">단일 파드 침해나 장애가 클러스터 전체로 번지는 Blast Radius 차단</strong>
        </div>
        <div style="display:grid; grid-template-columns:repeat(4,1fr); gap:16px;">
          <div class="card card-blue-w" style="padding:10px 12px;"><div class="c-title" style="font-size:14px;">RBAC 최소 권한</div><div class="c-sub"><span class="code-chip">automountSA: false</span> · <span class="code-chip">resourceNames</span> 제한</div></div>
          <div class="card card-mint" style="padding:10px 12px;"><div class="c-title" style="font-size:14px; color:#0F766E;">NetworkPolicy</div><div class="c-sub">Default-Deny + CoreDNS <span class="code-chip">:53</span> 예외 허용</div></div>
          <div class="card card-amber-w" style="padding:10px 12px;"><div class="c-title" style="font-size:14px; color:#B45309;">Resources &amp; 배치</div><div class="c-sub">Mem <span class="code-chip">req==limit</span> · <span class="code-chip">Anti-Affinity</span> · Taint</div></div>
          <div class="card" style="padding:10px 12px;"><div class="c-title" style="font-size:14px;">관측성 &amp; 진단</div><div class="c-sub">Prometheus + <span class="code-chip">stdout</span> 로그 + 1분 런북</div></div>
        </div>
      </div>

      <svg class="overlay" viewBox="0 0 1600 900">
        ${ARROW_DEFS}
        <!-- Entry vertical -->
        <line x1="180" y1="238" x2="180" y2="266" stroke="#2563EB" stroke-width="3" marker-end="url(#arr-blue)" />
        <line x1="180" y1="348" x2="180" y2="376" stroke="#2563EB" stroke-width="3" marker-end="url(#arr-blue)" />
        <!-- Ingress -> Service -->
        <path d="M 304 435 L 336 435 L 336 248 L 364 248" fill="none" stroke="#2563EB" stroke-width="3.5" marker-end="url(#arr-blue)" />
        <!-- Service -> Deployment Pods -->
        <line x1="626" y1="248" x2="690" y2="248" stroke="#0F766E" stroke-width="3.5" marker-end="url(#arr-mint)" />
        <!-- Deployment Pods -> StatefulSet -->
        <line x1="1080" y1="248" x2="1162" y2="248" stroke="#B45309" stroke-width="3" marker-end="url(#arr-amber)" />
        <!-- StatefulSet -> PVC/PV -->
        <line x1="1355" y1="286" x2="1355" y2="326" stroke="#B45309" stroke-width="2.5" marker-end="url(#arr-amber)" />
        <!-- HPA -> Deployment Pods -->
        <line x1="888" y1="364" x2="888" y2="342" stroke="#17263C" stroke-width="2.5" stroke-dasharray="4 3" marker-end="url(#arr-ink)" />
        <!-- PDB -> Deployment Pods -->
        <path d="M 626 428 L 660 428 L 660 286 L 690 286" fill="none" stroke="#B45309" stroke-width="2" stroke-dasharray="4 3" marker-end="url(#arr-amber)" />
      </svg>

      <div class="abs" style="left:642px; top:216px;"><span class="num-c" style="background:#0F766E;">1</span></div>
      <div class="abs" style="left:1106px; top:216px;"><span class="num-c" style="background:#B45309;">2</span></div>`,
    legendHtml: `
      <span>──▶ End-to-End 데이터/트래픽 흐름</span>
      <span>- -▶ 제어 루프 (HPA 탄력 확장 · PDB 보호)</span>
      <span><span class="num-p" style="background:#0F766E;">Self-Healing</span> 5개 제어 루프의 선언적 협업</span>`,
    notesHtml: `
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#0F766E;">1</span><div class="c-body"><strong>자가 치유</strong> — Kubelet·EndpointSlices·ReplicaSet·Scheduler가 각자 규칙만 지켜 복구한다.</div></div>
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#B45309;">2</span><div class="c-body"><strong>자발적 중단</strong> — 노드 업그레이드 중 서비스를 지키려면 <span class="code-chip">replicas ≥ 2 + PDB</span>가 필수다.</div></div>
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#2563EB;">3</span><div class="c-body"><strong>성숙도 진화</strong> — Foundation(배포) → Production(HPA/PDB/관측) → Zero Trust로 발전시킨다.</div></div>
      <div style="display:flex; gap:10px;"><span class="num-c" style="background:#17263C;">★</span><div class="c-body"><strong>균형 감각</strong> — 팀 규모와 트래픽 대비 K8s 인지 부하가 과도하지 않게 관리형+GitOps를 쓴다.</div></div>`,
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
