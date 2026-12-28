import type { DrawioFlowStep } from "@/components/public/diagrams/DrawioFlowViewer";

export interface DrawioSampleConfig {
  id: string;
  category: string;
  postHref: string;
  title: string;
  subtitle: string;
  downloadHref: string;
  xml: string;
  flowSteps: readonly DrawioFlowStep[];
}

export const DRAWIO_SAMPLES: Record<string, DrawioSampleConfig> = {
  "hash-ponketmon": {
    id: "hash-ponketmon",
    category: "Algorithm",
    postHref: "/algorithm/hash-ponketmon",
    title: "폰켓몬 — 고유 종류 집합(HashSet) + 조기 종료 플로우",
    subtitle: "세로 탐색 + 루프백 분기(Draw.io) 위에서 집합 크기와 조기 종료 조건을 추적합니다.",
    downloadHref: "/diagrams/drawio/algorithm-hash-ponketmon.drawio",
    xml: `<mxfile host="app.diagrams.net">
  <diagram id="algo-ponketmon" name="HashSet Early Exit Flow">
    <mxGraphModel dx="900" dy="540" grid="1" gridSize="10" guides="1" tooltips="1" connect="1" arrows="1" fold="1" page="1" pageScale="1" pageWidth="740" pageHeight="390">
      <root>
        <mxCell id="0" />
        <mxCell id="1" parent="0" />
        <mxCell id="lane-in" value="1. 입력 배열 (총 4마리, 선택 정원 limit = 2)" style="swimlane;" vertex="1" parent="1">
          <mxGeometry x="150" y="14" width="420" height="84" as="geometry" />
        </mxCell>
        <mxCell id="arr-0" value="0번: 3" style="rounded=1;" vertex="1" parent="lane-in">
          <mxGeometry x="16" y="34" width="84" height="36" as="geometry" />
        </mxCell>
        <mxCell id="arr-1" value="1번: 1" style="rounded=1;" vertex="1" parent="lane-in">
          <mxGeometry x="112" y="34" width="84" height="36" as="geometry" />
        </mxCell>
        <mxCell id="arr-2" value="2~3번: [2, 3] (스킵)" style="rounded=1;dashed=1;" vertex="1" parent="lane-in">
          <mxGeometry x="210" y="34" width="194" height="36" as="geometry" />
        </mxCell>
        <mxCell id="hashset" value="고유 종류 집합 (HashSet)&lt;br/&gt;중복 제거 · O(1) 삽입" style="shape=cylinder3;" vertex="1" parent="1">
          <mxGeometry x="260" y="136" width="200" height="68" as="geometry" />
        </mxCell>
        <mxCell id="cond" value="고유 종류 수 == 2?" style="rhombus;" vertex="1" parent="1">
          <mxGeometry x="275" y="246" width="170" height="82" as="geometry" />
        </mxCell>
        <mxCell id="next" value="다음 원소 이동&lt;br/&gt;(루프 계속)" style="rounded=1;dashed=1;" vertex="1" parent="1">
          <mxGeometry x="24" y="258" width="144" height="58" as="geometry" />
        </mxCell>
        <mxCell id="exit" value="조기 종료 (Early Exit)&lt;br/&gt;최댓값 2 즉시 반환" style="rounded=1;" vertex="1" parent="1">
          <mxGeometry x="536" y="256" width="168" height="62" as="geometry" />
        </mxCell>
        <mxCell id="e1" value="3 삽입" style="edgeStyle=orthogonalEdgeStyle;" edge="1" parent="1" source="arr-0" target="hashset">
          <mxGeometry relative="1" as="geometry" />
        </mxCell>
        <mxCell id="e2" value="1 삽입" style="edgeStyle=orthogonalEdgeStyle;" edge="1" parent="1" source="arr-1" target="hashset">
          <mxGeometry relative="1" as="geometry" />
        </mxCell>
        <mxCell id="e3" value="크기 확인" style="edgeStyle=orthogonalEdgeStyle;" edge="1" parent="1" source="hashset" target="cond">
          <mxGeometry relative="1" as="geometry" />
        </mxCell>
        <mxCell id="e4" value="아니오 (1 &lt; 2)" style="edgeStyle=orthogonalEdgeStyle;dashed=1;" edge="1" parent="1" source="cond" target="next">
          <mxGeometry relative="1" as="geometry" />
        </mxCell>
        <mxCell id="e5" value="루프백" style="edgeStyle=orthogonalEdgeStyle;dashed=1;" edge="1" parent="1" source="next" target="arr-1">
          <mxGeometry relative="1" as="geometry">
            <Array as="points">
              <mxPoint x="96" y="130" />
              <mxPoint x="200" y="130" />
            </Array>
          </mxGeometry>
        </mxCell>
        <mxCell id="e6" value="예 (2 == 2)" style="edgeStyle=orthogonalEdgeStyle;" edge="1" parent="1" source="cond" target="exit">
          <mxGeometry relative="1" as="geometry" />
        </mxCell>
      </root>
    </mxGraphModel>
  </diagram>
</mxfile>`,
    flowSteps: [
      {
        label: "원소 3 삽입",
        caption: "0번 원소(3)를 고유 종류 집합에 O(1)로 삽입합니다. 현재 크기는 1입니다.",
        activeNodeIds: ["arr-0", "hashset"],
        activeEdgeIds: ["e1"],
        stateChips: ["정원 limit = 2", "집합 = {3}", "크기 = 1"],
      },
      {
        label: "루프백 (1 < 2)",
        caption: "크기(1)가 정원(2)보다 작으므로 다음 원소(1번: 1)로 루프를 이어갑니다.",
        activeNodeIds: ["hashset", "cond", "next", "arr-1"],
        activeEdgeIds: ["e3", "e4", "e5"],
        stateChips: ["크기(1) < 정원(2)", "다음 원소 이동"],
      },
      {
        label: "원소 1 삽입",
        caption: "1번 원소(1)를 집합에 추가해 집합 = {3, 1}, 크기 2가 됩니다.",
        activeNodeIds: ["arr-1", "hashset"],
        activeEdgeIds: ["e2"],
        stateChips: ["집합 = {3, 1}", "크기 = 2"],
      },
      {
        label: "조기 종료 (2 반환)",
        caption: "고유 종류 수가 정원(2)에 도달해 나머지 [2, 3]을 보지 않고 즉시 2를 반환합니다.",
        activeNodeIds: ["cond", "exit"],
        activeEdgeIds: ["e3", "e6"],
        warnNodeIds: ["arr-2"],
        stateChips: ["크기 == 정원 (2)", "조기 종료 → 2", "[2, 3] 스킵"],
      },
    ],
  },
  "core-concepts-cluster-and-pods": {
    id: "core-concepts-cluster-and-pods",
    category: "Kubernetes",
    postHref: "/kubernetes/core-concepts-cluster-and-pods",
    title: "Kubernetes 클러스터 제어 계층과 실행 계층 (2D 입체 구조)",
    subtitle: "상단 Control Plane과 하단 Worker Node 간 수평·수직 제어 흐름을 시각화합니다.",
    downloadHref: "/diagrams/drawio/k8s-cluster-and-pods.drawio",
    xml: `<mxfile host="app.diagrams.net">
  <diagram id="k8s-cluster" name="Control Plane and Worker Node 2D">
    <mxGraphModel dx="900" dy="540" grid="1" gridSize="10" guides="1" tooltips="1" connect="1" arrows="1" fold="1" page="1" pageScale="1" pageWidth="740" pageHeight="410">
      <root>
        <mxCell id="0" />
        <mxCell id="1" parent="0" />
        <mxCell id="kubectl" value="사용자 (kubectl)&lt;br/&gt;YAML 선언 요청" style="rounded=1;" vertex="1" parent="1">
          <mxGeometry x="20" y="66" width="136" height="58" as="geometry" />
        </mxCell>
        <mxCell id="cp" value="Control Plane (클러스터 제어 계층)" style="swimlane;" vertex="1" parent="1">
          <mxGeometry x="192" y="16" width="522" height="190" as="geometry" />
        </mxCell>
        <mxCell id="apiserver" value="kube-apiserver&lt;br/&gt;유일한 API 관문" style="rounded=1;" vertex="1" parent="cp">
          <mxGeometry x="22" y="38" width="170" height="54" as="geometry" />
        </mxCell>
        <mxCell id="etcd" value="etcd&lt;br/&gt;클러스터 상태 저장" style="shape=cylinder3;" vertex="1" parent="cp">
          <mxGeometry x="332" y="34" width="156" height="62" as="geometry" />
        </mxCell>
        <mxCell id="sched" value="kube-scheduler&lt;br/&gt;노드 배치 결정" style="rounded=1;" vertex="1" parent="cp">
          <mxGeometry x="22" y="122" width="170" height="52" as="geometry" />
        </mxCell>
        <mxCell id="cm" value="Controller Manager&lt;br/&gt;목표 상태 Reconcile" style="rounded=1;" vertex="1" parent="cp">
          <mxGeometry x="320" y="122" width="176" height="52" as="geometry" />
        </mxCell>
        <mxCell id="wn" value="Worker Node (컨테이너 실행 계층)" style="swimlane;" vertex="1" parent="1">
          <mxGeometry x="192" y="236" width="522" height="132" as="geometry" />
        </mxCell>
        <mxCell id="kubelet" value="kubelet + CRI&lt;br/&gt;컨테이너 생성·감시" style="rounded=1;" vertex="1" parent="wn">
          <mxGeometry x="22" y="46" width="170" height="60" as="geometry" />
        </mxCell>
        <mxCell id="pod" value="Pod (Running)&lt;br/&gt;공유 네트워크 · 볼륨" style="rounded=1;" vertex="1" parent="wn">
          <mxGeometry x="320" y="46" width="176" height="60" as="geometry" />
        </mxCell>
        <mxCell id="e1" value="REST API" style="edgeStyle=orthogonalEdgeStyle;" edge="1" parent="1" source="kubectl" target="apiserver">
          <mxGeometry relative="1" as="geometry" />
        </mxCell>
        <mxCell id="e2" value="상태 영속화" style="edgeStyle=orthogonalEdgeStyle;" edge="1" parent="1" source="apiserver" target="etcd">
          <mxGeometry relative="1" as="geometry" />
        </mxCell>
        <mxCell id="e3" value="Watch" style="edgeStyle=orthogonalEdgeStyle;dashed=1;" edge="1" parent="1" source="apiserver" target="sched">
          <mxGeometry relative="1" as="geometry" />
        </mxCell>
        <mxCell id="e4" value="Watch" style="edgeStyle=orthogonalEdgeStyle;dashed=1;" edge="1" parent="1" source="apiserver" target="cm">
          <mxGeometry relative="1" as="geometry" />
        </mxCell>
        <mxCell id="e5" value="PodSpec 배정" style="edgeStyle=orthogonalEdgeStyle;" edge="1" parent="1" source="sched" target="kubelet">
          <mxGeometry relative="1" as="geometry" />
        </mxCell>
        <mxCell id="e6" value="컨테이너 기동" style="edgeStyle=orthogonalEdgeStyle;" edge="1" parent="1" source="kubelet" target="pod">
          <mxGeometry relative="1" as="geometry" />
        </mxCell>
      </root>
    </mxGraphModel>
  </diagram>
</mxfile>`,
    flowSteps: [
      {
        label: "API 요청 & etcd 저장",
        caption: "kubectl 선언 요청이 kube-apiserver의 인증·검증을 거쳐 etcd에 목표 상태로 기록됩니다.",
        activeNodeIds: ["kubectl", "apiserver", "etcd"],
        activeEdgeIds: ["e1", "e2"],
        stateChips: ["Phase: Pending", "etcd: Stored"],
      },
      {
        label: "Watch & 스케줄링",
        caption: "kube-scheduler와 Controller Manager가 Watch로 미배정 Pod를 감지하고 노드를 배정합니다.",
        activeNodeIds: ["apiserver", "sched", "cm"],
        activeEdgeIds: ["e3", "e4"],
        stateChips: ["Scheduler: Node Bound", "Reconcile Loop"],
      },
      {
        label: "kubelet Pod 기동",
        caption: "하단 Worker Node의 kubelet이 CRI로 컨테이너를 생성해 Pod를 Running 상태로 만듭니다.",
        activeNodeIds: ["sched", "kubelet", "pod"],
        activeEdgeIds: ["e5", "e6"],
        stateChips: ["CRI: ContainerCreated", "Pod: Running"],
      },
      {
        label: "장애 점검 포인트",
        caption: "Pending이 지속되면 scheduler 이벤트를, CrashLoopBackOff면 kubelet/Pod 로그를 확인합니다.",
        activeNodeIds: ["sched", "kubelet", "pod"],
        activeEdgeIds: ["e5", "e6"],
        warnNodeIds: ["pod"],
        stateChips: ["kubectl describe pod", "kubectl logs --previous"],
      },
    ],
  },
  "cs-cpu-memory-cache-hierarchy": {
    id: "cs-cpu-memory-cache-hierarchy",
    category: "CS & Architecture",
    postHref: "/cs-architecture/cs-cpu-memory-cache-hierarchy",
    title: "CPU 메모리 계층 피라미드 (세로 계층 흐름)",
    subtitle: "상단 CPU 코어에서 하단 NVMe SSD까지 내려가는 수직 메모리 계층을 시각화합니다.",
    downloadHref: "/diagrams/drawio/cs-cpu-memory-cache-hierarchy.drawio",
    xml: `<mxfile host="app.diagrams.net">
  <diagram id="cs-cache-hierarchy" name="CPU Memory Hierarchy Vertical">
    <mxGraphModel dx="900" dy="540" grid="1" gridSize="10" guides="1" tooltips="1" connect="1" arrows="1" fold="1" page="1" pageScale="1" pageWidth="720" pageHeight="430">
      <root>
        <mxCell id="0" />
        <mxCell id="1" parent="0" />
        <mxCell id="cpu-pkg" value="CPU 패키지 내부 (초고속 SRAM 계층)" style="swimlane;" vertex="1" parent="1">
          <mxGeometry x="60" y="14" width="600" height="206" as="geometry" />
        </mxCell>
        <mxCell id="core0" value="CPU Core 0&lt;br/&gt;명령 실행 (0.5ns)" style="rounded=1;" vertex="1" parent="cpu-pkg">
          <mxGeometry x="44" y="34" width="170" height="52" as="geometry" />
        </mxCell>
        <mxCell id="core1" value="CPU Core 1&lt;br/&gt;동일 캐시 라인 경쟁" style="rounded=1;dashed=1;" vertex="1" parent="cpu-pkg">
          <mxGeometry x="386" y="34" width="170" height="52" as="geometry" />
        </mxCell>
        <mxCell id="l1" value="L1 / L2 캐시 (~1~4ns)&lt;br/&gt;64바이트 캐시 라인 단위 적재" style="rounded=1;" vertex="1" parent="cpu-pkg">
          <mxGeometry x="165" y="100" width="270" height="48" as="geometry" />
        </mxCell>
        <mxCell id="l3" value="공유 L3 캐시 (~12ns)" style="rounded=1;" vertex="1" parent="cpu-pkg">
          <mxGeometry x="200" y="156" width="200" height="38" as="geometry" />
        </mxCell>
        <mxCell id="ram" value="메인 메모리 RAM (~80ns)&lt;br/&gt;캐시 미스 시 64B 블록 로드" style="shape=cylinder3;" vertex="1" parent="1">
          <mxGeometry x="235" y="246" width="250" height="66" as="geometry" />
        </mxCell>
        <mxCell id="ssd" value="NVMe SSD (~50µs)&lt;br/&gt;OS Page Fault 발생 시 디스크 I/O" style="shape=cylinder3;" vertex="1" parent="1">
          <mxGeometry x="220" y="344" width="280" height="68" as="geometry" />
        </mxCell>
        <mxCell id="e1" value="Hit (1ns)" style="edgeStyle=orthogonalEdgeStyle;" edge="1" parent="1" source="core0" target="l1">
          <mxGeometry relative="1" as="geometry" />
        </mxCell>
        <mxCell id="e2" value="MESI 무효화" style="edgeStyle=orthogonalEdgeStyle;dashed=1;" edge="1" parent="1" source="core1" target="l1">
          <mxGeometry relative="1" as="geometry" />
        </mxCell>
        <mxCell id="e3" value="L1/L2 Miss" style="edgeStyle=orthogonalEdgeStyle;" edge="1" parent="1" source="l1" target="l3">
          <mxGeometry relative="1" as="geometry" />
        </mxCell>
        <mxCell id="e4" value="64B 채우기" style="edgeStyle=orthogonalEdgeStyle;" edge="1" parent="1" source="l3" target="ram">
          <mxGeometry relative="1" as="geometry" />
        </mxCell>
        <mxCell id="e5" value="Page Fault" style="edgeStyle=orthogonalEdgeStyle;dashed=1;" edge="1" parent="1" source="ram" target="ssd">
          <mxGeometry relative="1" as="geometry" />
        </mxCell>
      </root>
    </mxGraphModel>
  </diagram>
</mxfile>`,
    flowSteps: [
      {
        label: "L1 Hit (~1ns)",
        caption: "배열의 연속 원소를 순회하면 이미 적재된 64바이트 캐시 라인에서 1ns 만에 즉시 Hit됩니다.",
        activeNodeIds: ["core0", "l1"],
        activeEdgeIds: ["e1"],
        stateChips: ["Latency: ~1ns", "공간 지역성 Hit"],
      },
      {
        label: "캐시 미스 → RAM",
        caption: "L1/L3에 모두 없으면 하단 RAM(~80ns)에서 64바이트 블록 전체를 캐시로 끌어올립니다.",
        activeNodeIds: ["l1", "l3", "ram"],
        activeEdgeIds: ["e3", "e4"],
        stateChips: ["Latency: ~80ns", "64B 캐시 라인 적재"],
      },
      {
        label: "Page Fault → NVMe",
        caption: "RAM에도 페이지가 없으면 OS Page Fault로 최하단 NVMe SSD(~50µs)까지 내려갑니다.",
        activeNodeIds: ["ram", "ssd"],
        activeEdgeIds: ["e5"],
        warnNodeIds: ["ssd"],
        stateChips: ["Latency: ~50µs", "OS Page Fault"],
      },
      {
        label: "False Sharing",
        caption: "Core 0과 Core 1이 같은 64바이트 라인의 다른 변수를 쓰면 MESI 무효화가 반복됩니다.",
        activeNodeIds: ["core0", "core1", "l1"],
        activeEdgeIds: ["e1", "e2"],
        warnNodeIds: ["core1", "l1"],
        stateChips: ["MESI 무효화 반복", "해결: 64B 패딩"],
      },
    ],
  },
  "kafka-why-event-streaming-commit-log": {
    id: "kafka-why-event-streaming-commit-log",
    category: "Kafka",
    postHref: "/kafka/kafka-why-event-streaming-commit-log",
    title: "Kafka 분산 커밋 로그와 다중 Consumer Offset (Draw.io + TSX)",
    subtitle: "Append-only Log와 독립 Consumer Group Pull/Replay 흐름을 확인합니다.",
    downloadHref: "/diagrams/drawio/kafka-commit-log.drawio",
    xml: `<mxfile host="app.diagrams.net">
  <diagram id="kafka-commit-log" name="Kafka Distributed Commit Log">
    <mxGraphModel dx="900" dy="500" grid="1" gridSize="10" guides="1" tooltips="1" connect="1" arrows="1" fold="1" page="1" pageScale="1" pageWidth="760" pageHeight="260">
      <root>
        <mxCell id="0" />
        <mxCell id="1" parent="0" />
        <mxCell id="prod" value="Producer&lt;br/&gt;key=order-7" style="rounded=1;" vertex="1" parent="1">
          <mxGeometry x="16" y="92" width="114" height="58" as="geometry" />
        </mxCell>
        <mxCell id="part" value="Topic: orders · Partition 0 (Append-only Log)" style="swimlane;" vertex="1" parent="1">
          <mxGeometry x="168" y="34" width="332" height="172" as="geometry" />
        </mxCell>
        <mxCell id="off0" value="#0..#2&lt;br/&gt;Retained" style="rounded=0;" vertex="1" parent="part">
          <mxGeometry x="16" y="48" width="90" height="54" as="geometry" />
        </mxCell>
        <mxCell id="off3" value="#3..#4&lt;br/&gt;Latest" style="rounded=0;" vertex="1" parent="part">
          <mxGeometry x="120" y="48" width="90" height="54" as="geometry" />
        </mxCell>
        <mxCell id="off5" value="#5 (+) &lt;br/&gt;Next" style="rounded=0;dashed=1;" vertex="1" parent="part">
          <mxGeometry x="224" y="48" width="90" height="54" as="geometry" />
        </mxCell>
        <mxCell id="cga" value="Consumer Group A&lt;br/&gt;주문 처리 (Offset=4)" style="rounded=1;" vertex="1" parent="1">
          <mxGeometry x="542" y="34" width="174" height="62" as="geometry" />
        </mxCell>
        <mxCell id="cgb" value="Consumer Group B&lt;br/&gt;실시간 분석 (Offset=1)" style="rounded=1;" vertex="1" parent="1">
          <mxGeometry x="542" y="138" width="174" height="62" as="geometry" />
        </mxCell>
        <mxCell id="e1" value="Append" style="edgeStyle=orthogonalEdgeStyle;" edge="1" parent="1" source="prod" target="off3">
          <mxGeometry relative="1" as="geometry" />
        </mxCell>
        <mxCell id="e2" value="Pull" style="edgeStyle=orthogonalEdgeStyle;" edge="1" parent="1" source="off3" target="cga">
          <mxGeometry relative="1" as="geometry" />
        </mxCell>
        <mxCell id="e3" value="Pull / Replay" style="edgeStyle=orthogonalEdgeStyle;dashed=1;" edge="1" parent="1" source="off0" target="cgb">
          <mxGeometry relative="1" as="geometry" />
        </mxCell>
      </root>
    </mxGraphModel>
  </diagram>
</mxfile>`,
    flowSteps: [
      {
        label: "Producer Append",
        caption: "Producer가 보낸 이벤트가 Partition 0 끝(Offset #3..#4)에 순차 Append 됩니다.",
        activeNodeIds: ["prod", "off3"],
        activeEdgeIds: ["e1"],
        stateChips: ["Log End Offset: #4", "Sequential I/O"],
      },
      {
        label: "Group A Pull (주문)",
        caption: "Consumer Group A가 자신의 오프셋 기준으로 최신 레코드(#3..#4)를 Pull 소비합니다.",
        activeNodeIds: ["off3", "cga"],
        activeEdgeIds: ["e2"],
        stateChips: ["Group A Offset: 4", "Data Retained"],
      },
      {
        label: "Group B 독립 Replay",
        caption: "Group A와 무관하게 Group B는 과거 오프셋(#0..#2)부터 독립적으로 읽고 Replay할 수 있습니다.",
        activeNodeIds: ["off0", "cgb"],
        activeEdgeIds: ["e3"],
        stateChips: ["Group B Offset: 0 (Replay)", "Zero Interference"],
      },
    ],
  },
  "redis-single-thread-event-loop-io": {
    id: "redis-single-thread-event-loop-io",
    category: "Redis",
    postHref: "/redis/redis-single-thread-event-loop-io",
    title: "Redis 싱글 스레드 이벤트 루프와 epoll I/O (Draw.io + TSX)",
    subtitle: "I/O 멀티플렉싱, 단일 스레드 원자 실행, O(N) 블로킹 경고를 확인합니다.",
    downloadHref: "/diagrams/drawio/redis-event-loop.drawio",
    xml: `<mxfile host="app.diagrams.net">
  <diagram id="redis-event-loop" name="Redis Event Loop">
    <mxGraphModel dx="900" dy="500" grid="1" gridSize="10" guides="1" tooltips="1" connect="1" arrows="1" fold="1" page="1" pageScale="1" pageWidth="760" pageHeight="260">
      <root>
        <mxCell id="0" />
        <mxCell id="1" parent="0" />
        <mxCell id="clients" value="Client Sockets" style="swimlane;" vertex="1" parent="1">
          <mxGeometry x="16" y="24" width="144" height="190" as="geometry" />
        </mxCell>
        <mxCell id="c1" value="GET / INCR" style="rounded=1;" vertex="1" parent="clients">
          <mxGeometry x="14" y="38" width="116" height="44" as="geometry" />
        </mxCell>
        <mxCell id="c2" value="KEYS * (Slow)" style="rounded=1;dashed=1;" vertex="1" parent="clients">
          <mxGeometry x="14" y="108" width="116" height="44" as="geometry" />
        </mxCell>
        <mxCell id="mux" value="epoll / kqueue&lt;br/&gt;I/O Threads (6.0+)" style="rounded=1;" vertex="1" parent="1">
          <mxGeometry x="196" y="78" width="138" height="72" as="geometry" />
        </mxCell>
        <mxCell id="loop" value="Single-Thread&lt;br/&gt;Event Loop" style="rounded=1;" vertex="1" parent="1">
          <mxGeometry x="372" y="78" width="138" height="72" as="geometry" />
        </mxCell>
        <mxCell id="ram" value="In-Memory RAM&lt;br/&gt;redisObject" style="shape=cylinder3;" vertex="1" parent="1">
          <mxGeometry x="556" y="26" width="148" height="68" as="geometry" />
        </mxCell>
        <mxCell id="bg" value="Background Thread&lt;br/&gt;UNLINK / AOF" style="rounded=1;" vertex="1" parent="1">
          <mxGeometry x="556" y="138" width="148" height="60" as="geometry" />
        </mxCell>
        <mxCell id="e1" value="Ready" style="edgeStyle=orthogonalEdgeStyle;" edge="1" parent="1" source="c1" target="mux">
          <mxGeometry relative="1" as="geometry" />
        </mxCell>
        <mxCell id="e2" value="Blocking" style="edgeStyle=orthogonalEdgeStyle;dashed=1;" edge="1" parent="1" source="c2" target="mux">
          <mxGeometry relative="1" as="geometry" />
        </mxCell>
        <mxCell id="e3" value="Queue" style="edgeStyle=orthogonalEdgeStyle;" edge="1" parent="1" source="mux" target="loop">
          <mxGeometry relative="1" as="geometry" />
        </mxCell>
        <mxCell id="e4" value="Atomic us" style="edgeStyle=orthogonalEdgeStyle;" edge="1" parent="1" source="loop" target="ram">
          <mxGeometry relative="1" as="geometry" />
        </mxCell>
        <mxCell id="e5" value="Async" style="edgeStyle=orthogonalEdgeStyle;dashed=1;" edge="1" parent="1" source="loop" target="bg">
          <mxGeometry relative="1" as="geometry" />
        </mxCell>
      </root>
    </mxGraphModel>
  </diagram>
</mxfile>`,
    flowSteps: [
      {
        label: "epoll 준비 큐",
        caption: "수만 개 소켓 중 데이터가 도착한 소켓만 epoll/kqueue가 감지해 준비 큐에 올립니다.",
        activeNodeIds: ["c1", "mux"],
        activeEdgeIds: ["e1"],
        stateChips: ["epoll_wait()", "Non-blocking I/O"],
      },
      {
        label: "단일 스레드 원자 실행",
        caption: "Event Loop가 명령을 락 없이 순차 실행해 인메모리에서 수 마이크로초 만에 완료합니다.",
        activeNodeIds: ["mux", "loop", "ram"],
        activeEdgeIds: ["e3", "e4"],
        stateChips: ["Lock-free Atomic", "Latency: µs"],
      },
      {
        label: "백그라운드 위임",
        caption: "UNLINK 비동기 삭제와 AOF 디스크 쓰기는 Background Thread로 넘겨 루프 지연을 막습니다.",
        activeNodeIds: ["loop", "bg"],
        activeEdgeIds: ["e5"],
        stateChips: ["BIO Thread", "UNLINK / AOF"],
      },
      {
        label: "O(N) 블로킹 경고",
        caption: "KEYS * 같은 O(N) 명령이 들어오면 단일 이벤트 루프가 멈춰 후속 요청이 모두 대기합니다.",
        activeNodeIds: ["c2", "mux", "loop"],
        activeEdgeIds: ["e2", "e3"],
        warnNodeIds: ["c2", "loop"],
        stateChips: ["⚠ Loop Stall", "대안: SCAN 사용"],
      },
    ],
  },
};
