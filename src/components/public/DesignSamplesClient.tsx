"use client";

import {
  ArrowRight,
  BookOpen,
  Check,
  Code2,
  Copy,
  Layers,
  LayoutGrid,
  Maximize2,
  Terminal,
} from "lucide-react";
import { useState, type CSSProperties } from "react";

type ThemeId = "current" | "a" | "b" | "c" | "d";
type ViewMode = "single" | "grid";
type CategoryKey = "portfolio" | "cs" | "algorithm" | "kubernetes";
type CodeTab = "java" | "bash";

interface BadgeStyleSpec {
  label: string;
  bg: string;
  text: string;
  border: string;
  dot: string;
}

interface ThemePreset {
  id: ThemeId;
  tabLabel: string;
  title: string;
  subtitle: string;
  dna: string;
  summary: string;
  palette: {
    canvas: string;
    surface: string;
    elevated: string;
    ink: string;
    muted: string;
    accent: string;
    accentSoft: string;
    accentText: string;
    secondary: string;
    secondarySoft: string;
    border: string;
    borderStrong: string;
    codeBg: string;
    codeHeaderBg: string;
    codeBorder: string;
    codeText: string;
    codeMuted: string;
    codeKeyword: string;
    codeString: string;
    codeComment: string;
    codeType: string;
  };
  radius: {
    card: string;
    badge: string;
    button: string;
    code: string;
  };
  shadow: {
    card: string;
    callout: string;
    button: string;
  };
  heroStyle: CSSProperties;
  headingFont: "serif" | "sans";
  projectLayout: "editorial" | "cards" | "matrix";
  calloutMode: "rule" | "leftBar" | "thickBorder" | "hairline" | "tinted";
  badgeMode: "rule" | "solidTint" | "dotBorder" | "swissDot" | "pastel";
  categories: Record<CategoryKey, BadgeStyleSpec>;
}

const THEME_PRESETS: readonly ThemePreset[] = [
  {
    id: "current",
    tabLabel: "현재(Warm Paper)",
    title: "Current · Warm Paper",
    subtitle: "비교 기준선 (현재 운영 테마)",
    dna: "Warm Editorial Paper · Career-OS Palette",
    summary:
      "종이 질감의 따뜻한 오프화이트 배경과 딥 포레스트 그린(#1F4E46), 테라코타(#A64B2A) 대비로 차분한 에디토리얼 톤을 유지합니다.",
    palette: {
      canvas: "#FAF9F6",
      surface: "#F2EFE9",
      elevated: "#EAE6DE",
      ink: "#1C1B18",
      muted: "#5E5B53",
      accent: "#1F4E46",
      accentSoft: "#E8F0EE",
      accentText: "#FAF9F6",
      secondary: "#A64B2A",
      secondarySoft: "#F5EAE5",
      border: "#DBD5C9",
      borderStrong: "#BEB6A6",
      codeBg: "#F2EFE9",
      codeHeaderBg: "#EAE6DE",
      codeBorder: "#DBD5C9",
      codeText: "#1C1B18",
      codeMuted: "#6B675E",
      codeKeyword: "#1F4E46",
      codeString: "#A64B2A",
      codeComment: "#7B766C",
      codeType: "#2D5A52",
    },
    radius: {
      card: "4px",
      badge: "2px",
      button: "4px",
      code: "4px",
    },
    shadow: {
      card: "none",
      callout: "none",
      button: "none",
    },
    heroStyle: {
      backgroundColor: "#FAF9F6",
      borderBottom: "1px solid #DBD5C9",
    },
    headingFont: "serif",
    projectLayout: "editorial",
    calloutMode: "rule",
    badgeMode: "rule",
    categories: {
      portfolio: {
        label: "Portfolio",
        bg: "#F2EFE9",
        text: "#1C1B18",
        border: "#DBD5C9",
        dot: "#1C1B18",
      },
      cs: {
        label: "CS",
        bg: "#E8F0EE",
        text: "#1F4E46",
        border: "#B7CFC9",
        dot: "#1F4E46",
      },
      algorithm: {
        label: "Algorithm",
        bg: "#F5EAE5",
        text: "#A64B2A",
        border: "#DEC3B7",
        dot: "#A64B2A",
      },
      kubernetes: {
        label: "Kubernetes",
        bg: "#EAE6DE",
        text: "#1F4E46",
        border: "#DBD5C9",
        dot: "#1F4E46",
      },
    },
  },
  {
    id: "a",
    tabLabel: "시안 A · Crisp Tech",
    title: "시안 A · Crisp Modern Tech Editorial",
    subtitle: "명확한 정보 계층과 기술 블로그다운 신뢰감",
    dna: "Toss Tech · Stripe Blog · Tailwind Blog",
    summary:
      "순백 캔버스와 쿨 그레이 서피스, 네이비 잉크(#0A2540)에 Cobalt(#2563EB)·Cyan(#0891B2)을 조합하고 은은한 도트 그리드 히어로와 4색 카테고리 배지로 기술 문서를 선명하게 구분합니다.",
    palette: {
      canvas: "#FFFFFF",
      surface: "#F6F9FC",
      elevated: "#EDF2F7",
      ink: "#0A2540",
      muted: "#425466",
      accent: "#2563EB",
      accentSoft: "#EFF6FF",
      accentText: "#FFFFFF",
      secondary: "#0891B2",
      secondarySoft: "#ECFEFF",
      border: "#E2E8F0",
      borderStrong: "#CBD5E1",
      codeBg: "#0F172A",
      codeHeaderBg: "#1E293B",
      codeBorder: "#1E293B",
      codeText: "#E2E8F0",
      codeMuted: "#94A3B8",
      codeKeyword: "#60A5FA",
      codeString: "#67E8F9",
      codeComment: "#64748B",
      codeType: "#A5B4FC",
    },
    radius: {
      card: "12px",
      badge: "999px",
      button: "8px",
      code: "10px",
    },
    shadow: {
      card: "0 1px 2px rgba(10, 37, 64, 0.04), 0 8px 24px -16px rgba(10, 37, 64, 0.14)",
      callout: "0 4px 16px -8px rgba(8, 145, 178, 0.18)",
      button: "0 1px 2px rgba(37, 99, 235, 0.24)",
    },
    heroStyle: {
      backgroundColor: "#F6F9FC",
      backgroundImage: "radial-gradient(#CBD5E1 1px, transparent 1px)",
      backgroundSize: "18px 18px",
      borderBottom: "1px solid #E2E8F0",
    },
    headingFont: "sans",
    projectLayout: "cards",
    calloutMode: "leftBar",
    badgeMode: "solidTint",
    categories: {
      portfolio: {
        label: "Portfolio",
        bg: "#EFF6FF",
        text: "#1D4ED8",
        border: "#BFDBFE",
        dot: "#2563EB",
      },
      cs: {
        label: "CS",
        bg: "#ECFDF5",
        text: "#047857",
        border: "#A7F3D0",
        dot: "#10B981",
      },
      algorithm: {
        label: "Algorithm",
        bg: "#FFFBEB",
        text: "#B45309",
        border: "#FDE68A",
        dot: "#F59E0B",
      },
      kubernetes: {
        label: "Kubernetes",
        bg: "#ECFEFF",
        text: "#0E7490",
        border: "#A5F3FC",
        dot: "#0891B2",
      },
    },
  },
  {
    id: "b",
    tabLabel: "시안 B · Expressive",
    title: "시안 B · Expressive Interactive Dev Blog",
    subtitle: "입체감 있는 콜아웃과 학습 몰입도를 높이는 시각 신호",
    dna: "Josh W. Comeau · samwho.dev · Overreacted",
    summary:
      "거의 순백에 가까운 캔버스 위에 부드러운 그림자 카드와 2px 컬러 보더 콜아웃을 배치하고, Indigo(#3B5BDB)·Coral(#F05252) 포인트와 상태 도트로 학습 단계와 핵심 트레이드오프를 생동감 있게 드러냅니다.",
    palette: {
      canvas: "#FCFCFD",
      surface: "#FFFFFF",
      elevated: "#F3F4F6",
      ink: "#111827",
      muted: "#4B5563",
      accent: "#3B5BDB",
      accentSoft: "#EEF2FF",
      accentText: "#FFFFFF",
      secondary: "#F05252",
      secondarySoft: "#FEF2F2",
      border: "#E5E7EB",
      borderStrong: "#C7D2FE",
      codeBg: "#111827",
      codeHeaderBg: "#1F2937",
      codeBorder: "#374151",
      codeText: "#F9FAFB",
      codeMuted: "#9CA3AF",
      codeKeyword: "#818CF8",
      codeString: "#FCA5A5",
      codeComment: "#6B7280",
      codeType: "#6EE7B7",
    },
    radius: {
      card: "14px",
      badge: "8px",
      button: "10px",
      code: "12px",
    },
    shadow: {
      card: "0 10px 26px -14px rgba(17, 24, 39, 0.16), 0 2px 6px rgba(17, 24, 39, 0.05)",
      callout: "4px 4px 0px #3B5BDB",
      button: "0 4px 12px -4px rgba(59, 91, 219, 0.45)",
    },
    heroStyle: {
      backgroundColor: "#FCFCFD",
      backgroundImage:
        "radial-gradient(circle at 88% 18%, rgba(59, 91, 219, 0.12), transparent 40%), radial-gradient(circle at 12% 88%, rgba(240, 82, 82, 0.09), transparent 36%)",
      borderBottom: "2px solid #E5E7EB",
    },
    headingFont: "sans",
    projectLayout: "cards",
    calloutMode: "thickBorder",
    badgeMode: "dotBorder",
    categories: {
      portfolio: {
        label: "Portfolio",
        bg: "#EEF2FF",
        text: "#364FC7",
        border: "#3B5BDB",
        dot: "#3B5BDB",
      },
      cs: {
        label: "CS",
        bg: "#ECFDF5",
        text: "#065F46",
        border: "#10B981",
        dot: "#10B981",
      },
      algorithm: {
        label: "Algorithm",
        bg: "#FEF2F2",
        text: "#B91C1C",
        border: "#F05252",
        dot: "#F05252",
      },
      kubernetes: {
        label: "Kubernetes",
        bg: "#F5F3FF",
        text: "#5B21B6",
        border: "#7C3AED",
        dot: "#7C3AED",
      },
    },
  },
  {
    id: "c",
    tabLabel: "시안 C · Swiss Tech",
    title: "시안 C · Swiss Editorial Magazine / Bauhaus Tech",
    subtitle: "절제된 1px 헤어라인 격자와 고밀도 1-Row 인덱스",
    dna: "Rauno · Emil Kowalski · Linear",
    summary:
      "무채색 모노크롬(#FAFAFA / #F4F4F5 / #09090B) 위에 Electric Cobalt(#0055FF)와 Vermilion(#EA580C)을 점처럼 절제해 사용하고, 1px 헤어라인 프레임과 컬러 도트 배지·1-Row 매트릭스 리스트로 극도로 정밀한 인상을 줍니다.",
    palette: {
      canvas: "#FAFAFA",
      surface: "#F4F4F5",
      elevated: "#FFFFFF",
      ink: "#09090B",
      muted: "#52525B",
      accent: "#0055FF",
      accentSoft: "#EEF4FF",
      accentText: "#FFFFFF",
      secondary: "#EA580C",
      secondarySoft: "#FFF7ED",
      border: "#D4D4D8",
      borderStrong: "#09090B",
      codeBg: "#09090B",
      codeHeaderBg: "#18181B",
      codeBorder: "#27272A",
      codeText: "#FAFAFA",
      codeMuted: "#A1A1AA",
      codeKeyword: "#60A5FA",
      codeString: "#FB923C",
      codeComment: "#71717A",
      codeType: "#E4E4E7",
    },
    radius: {
      card: "2px",
      badge: "2px",
      button: "2px",
      code: "2px",
    },
    shadow: {
      card: "none",
      callout: "none",
      button: "none",
    },
    heroStyle: {
      backgroundColor: "#FAFAFA",
      backgroundImage:
        "linear-gradient(to right, rgba(9, 9, 11, 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(9, 9, 11, 0.05) 1px, transparent 1px)",
      backgroundSize: "36px 36px",
      borderBottom: "1px solid #09090B",
    },
    headingFont: "sans",
    projectLayout: "matrix",
    calloutMode: "hairline",
    badgeMode: "swissDot",
    categories: {
      portfolio: {
        label: "Portfolio",
        bg: "#FFFFFF",
        text: "#09090B",
        border: "#D4D4D8",
        dot: "#09090B",
      },
      cs: {
        label: "CS",
        bg: "#FFFFFF",
        text: "#09090B",
        border: "#D4D4D8",
        dot: "#0055FF",
      },
      algorithm: {
        label: "Algorithm",
        bg: "#FFFFFF",
        text: "#09090B",
        border: "#D4D4D8",
        dot: "#EA580C",
      },
      kubernetes: {
        label: "Kubernetes",
        bg: "#FFFFFF",
        text: "#09090B",
        border: "#D4D4D8",
        dot: "#0891B2",
      },
    },
  },
  {
    id: "d",
    tabLabel: "시안 D · Nordic Slate",
    title: "시안 D · Modern Nordic / Botanical Slate",
    subtitle: "장시간 정독에 편안한 쿨 슬레이트와 피오르드 틸",
    dna: "Nordic Slate · Ciechanowski · Brandur",
    summary:
      "서늘하고 눈이 편한 슬레이트 캔버스(#F8FAFC / #F1F5F9)와 딥 슬레이트 잉크(#1E293B), Fjord Teal(#0F766E)·Terracotta(#C2410C) 조화로 긴 CS/K8s 정독 아티클에 최적화된 차분한 파스텔 틴트 시스템을 구성합니다.",
    palette: {
      canvas: "#F8FAFC",
      surface: "#F1F5F9",
      elevated: "#FFFFFF",
      ink: "#1E293B",
      muted: "#475569",
      accent: "#0F766E",
      accentSoft: "#CCFBF1",
      accentText: "#FFFFFF",
      secondary: "#C2410C",
      secondarySoft: "#FFEDD5",
      border: "#CBD5E1",
      borderStrong: "#94A3B8",
      codeBg: "#1E293B",
      codeHeaderBg: "#0F172A",
      codeBorder: "#334155",
      codeText: "#F1F5F9",
      codeMuted: "#94A3B8",
      codeKeyword: "#5EEAD4",
      codeString: "#FDBA74",
      codeComment: "#64748B",
      codeType: "#BAE6FD",
    },
    radius: {
      card: "10px",
      badge: "999px",
      button: "8px",
      code: "10px",
    },
    shadow: {
      card: "0 1px 3px rgba(30, 41, 59, 0.05)",
      callout: "none",
      button: "none",
    },
    heroStyle: {
      backgroundColor: "#F1F5F9",
      backgroundImage:
        "linear-gradient(135deg, rgba(15, 118, 110, 0.08) 0%, rgba(248, 250, 252, 0.9) 55%, rgba(194, 65, 12, 0.06) 100%)",
      borderBottom: "1px solid #CBD5E1",
    },
    headingFont: "serif",
    projectLayout: "cards",
    calloutMode: "tinted",
    badgeMode: "pastel",
    categories: {
      portfolio: {
        label: "Portfolio",
        bg: "#E2E8F0",
        text: "#1E293B",
        border: "#CBD5E1",
        dot: "#334155",
      },
      cs: {
        label: "CS",
        bg: "#CCFBF1",
        text: "#115E59",
        border: "#99F6E4",
        dot: "#0F766E",
      },
      algorithm: {
        label: "Algorithm",
        bg: "#FFEDD5",
        text: "#9A3412",
        border: "#FED7AA",
        dot: "#C2410C",
      },
      kubernetes: {
        label: "Kubernetes",
        bg: "#E0F2FE",
        text: "#075985",
        border: "#BAE6FD",
        dot: "#0284C7",
      },
    },
  },
];

const COMPARE_IDS: readonly ThemeId[] = ["a", "b", "c", "d"];

const SAMPLE_PROJECTS = [
  {
    code: "CASE 01",
    title: "여신 4채널 연동 · 공통 PL",
    company: "다우기술 / 키움저축은행 · 키움증권",
    period: "2020.08 ~ 2023.10",
    impact: "조회 Loop 10→4단계·10초 이내(약 95% 개선), 일 2만여 건",
    tag: "fintech · tx_integrity",
  },
  {
    code: "CASE 02",
    title: "대량 배치 병렬화 · 집합 DML",
    company: "다우기술 / 키움저축은행",
    period: "2021.04 ~ 2023.10",
    impact: "주요 배치 평균 28→9분대(-68%), 파기 배치 -75%",
    tag: "batch · concurrency",
  },
  {
    code: "CASE 03",
    title: "JVM Heap RCA · 캐시 정비",
    company: "다우기술 / 키움저축은행",
    period: "2021 ~ 2023",
    impact: "증설 0대로 피크 Heap 10→3.5GB(-65%), GC -60%",
    tag: "jvm · profiling",
  },
  {
    code: "CASE 04",
    title: "다중 Pod 비동기 E2E 검증",
    company: "현대오토에버 SF융합기술팀",
    period: "2024.06 ~ 현재",
    impact: "11개 스위트 157 tests 통과, 이미지 6.96→2.87GB(-58.8%)",
    tag: "kubernetes · e2e",
  },
] as const;

type CodeTokenRole = "plain" | "kw" | "type" | "str" | "comment";
type CodeLine = ReadonlyArray<{ text: string; role: CodeTokenRole }>;

const SAMPLE_JAVA_LINES: ReadonlyArray<CodeLine> = [
  [{ text: "// Approach 3 · HashSet 접두어 조회 vs 정렬 인접 비교", role: "comment" }],
  [
    { text: "Set", role: "type" },
    { text: "<", role: "plain" },
    { text: "String", role: "type" },
    { text: "> set = ", role: "plain" },
    { text: "new", role: "kw" },
    { text: " ", role: "plain" },
    { text: "HashSet", role: "type" },
    { text: "<>((", role: "plain" },
    { text: "int", role: "kw" },
    { text: ") (phoneBook.length / 0.75f) + 1);", role: "plain" },
  ],
  [
    { text: "Collections", role: "type" },
    { text: ".addAll(set, phoneBook);", role: "plain" },
  ],
  [
    { text: "for", role: "kw" },
    { text: " (", role: "plain" },
    { text: "String", role: "type" },
    { text: " num : phoneBook) {", role: "plain" },
  ],
  [
    { text: "  for", role: "kw" },
    { text: " (", role: "plain" },
    { text: "int", role: "kw" },
    { text: " i = 1; i < num.length(); i++) {", role: "plain" },
  ],
  [
    { text: "    if", role: "kw" },
    { text: " (set.contains(num.substring(0, i))) ", role: "plain" },
    { text: "return false", role: "kw" },
    { text: ";", role: "plain" },
  ],
  [{ text: "  }", role: "plain" }],
  [{ text: "}", role: "plain" }],
  [
    { text: "return true", role: "kw" },
    { text: "; ", role: "plain" },
    { text: "// 실측: Sort 447.04ms vs HashSet 637.42ms", role: "comment" },
  ],
];

const SAMPLE_BASH_LINES: ReadonlyArray<CodeLine> = [
  [{ text: "# CKAD 실전: Deployment 매니페스트 초안 빠른 생성", role: "comment" }],
  [
    { text: "kubectl", role: "kw" },
    { text: " create deploy web-api \\", role: "plain" },
  ],
  [
    { text: "  --image=", role: "type" },
    { text: "nginx:1.27-alpine", role: "str" },
    { text: " --replicas=3 \\", role: "plain" },
  ],
  [
    { text: "  --dry-run=client", role: "type" },
    { text: " -o yaml > deploy.yaml", role: "plain" },
  ],
  [{ text: "", role: "plain" }],
  [{ text: "# selector.matchLabels 변경 불가 여부 및 롤아웃 확인", role: "comment" }],
  [
    { text: "kubectl", role: "kw" },
    { text: " rollout status deploy/web-api -n prod", role: "plain" },
  ],
  [
    { text: "kubectl", role: "kw" },
    { text: " get rs,pods -l ", role: "plain" },
    { text: "app=web-api", role: "str" },
    { text: " -o wide", role: "plain" },
  ],
];

const PLAIN_JAVA_TEXT = SAMPLE_JAVA_LINES.map((tokens) =>
  tokens.map((t) => t.text).join(""),
).join("\n");

const PLAIN_BASH_TEXT = SAMPLE_BASH_LINES.map((tokens) =>
  tokens.map((t) => t.text).join(""),
).join("\n");

function getPresetById(id: ThemeId): ThemePreset {
  return THEME_PRESETS.find((preset) => preset.id === id) ?? THEME_PRESETS[0];
}

function getHeadingFontFamily(font: "serif" | "sans"): string {
  return font === "serif"
    ? "var(--font-newsreader), Georgia, serif"
    : "var(--font-pretendard)";
}

function copyText(value: string): void {
  if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
    void navigator.clipboard.writeText(value).catch(() => {});
  }
}

function CategoryBadge({
  theme,
  category,
  compact = false,
}: {
  theme: ThemePreset;
  category: CategoryKey;
  compact?: boolean;
}) {
  const spec = theme.categories[category];
  const borderWidth = theme.badgeMode === "dotBorder" ? "1.5px" : "1px";
  const showDot =
    theme.badgeMode === "swissDot" ||
    theme.badgeMode === "dotBorder" ||
    theme.badgeMode === "solidTint";

  return (
    <span
      className={
        compact
          ? "inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold tracking-wide"
          : "inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold tracking-wide"
      }
      style={{
        backgroundColor: spec.bg,
        color: spec.text,
        border: `${borderWidth} solid ${spec.border}`,
        borderRadius: theme.radius.badge,
        padding: compact ? "2px 7px" : "4px 10px",
        boxShadow:
          theme.badgeMode === "dotBorder"
            ? `2px 2px 0px ${spec.border}33`
            : "none",
      }}
    >
      {showDot ? (
        <span
          aria-hidden="true"
          className="h-1.5 w-1.5 shrink-0 rounded-full"
          style={{ backgroundColor: spec.dot }}
        />
      ) : null}
      {spec.label}
    </span>
  );
}

function getCalloutStyle(theme: ThemePreset): CSSProperties {
  const { palette, radius, shadow, calloutMode } = theme;
  if (calloutMode === "leftBar") {
    return {
      backgroundColor: palette.secondarySoft,
      border: `1px solid ${palette.border}`,
      borderLeft: `4px solid ${palette.secondary}`,
      borderRadius: radius.card,
      boxShadow: shadow.callout,
    };
  }
  if (calloutMode === "thickBorder") {
    return {
      backgroundColor: palette.surface,
      border: `2px solid ${palette.accent}`,
      borderRadius: radius.card,
      boxShadow: shadow.callout,
    };
  }
  if (calloutMode === "hairline") {
    return {
      backgroundColor: palette.elevated,
      border: `1px solid ${palette.borderStrong}`,
      borderRadius: radius.card,
      boxShadow: "none",
    };
  }
  if (calloutMode === "tinted") {
    return {
      backgroundColor: palette.surface,
      border: `1px solid ${palette.border}`,
      borderLeft: `3px solid ${palette.accent}`,
      borderRadius: radius.card,
      boxShadow: shadow.card,
    };
  }
  return {
    backgroundColor: palette.surface,
    border: `1px solid ${palette.border}`,
    borderRadius: radius.card,
    boxShadow: "none",
  };
}

function CodePreviewCard({
  theme,
  compact = false,
}: {
  theme: ThemePreset;
  compact?: boolean;
}) {
  const [tab, setTab] = useState<CodeTab>("java");
  const [copied, setCopied] = useState(false);

  const lines = tab === "java" ? SAMPLE_JAVA_LINES : SAMPLE_BASH_LINES;
  const plainText = tab === "java" ? PLAIN_JAVA_TEXT : PLAIN_BASH_TEXT;
  const { palette, radius } = theme;

  const colorForRole = (
    role: "plain" | "kw" | "type" | "str" | "comment",
  ): string => {
    switch (role) {
      case "kw":
        return palette.codeKeyword;
      case "type":
        return palette.codeType;
      case "str":
        return palette.codeString;
      case "comment":
        return palette.codeComment;
      default:
        return palette.codeText;
    }
  };

  const handleCopy = () => {
    copyText(plainText);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1400);
  };

  return (
    <div
      style={{
        backgroundColor: palette.codeBg,
        border: `1px solid ${palette.codeBorder}`,
        borderRadius: radius.code,
        overflow: "hidden",
      }}
    >
      <div
        className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2"
        style={{
          backgroundColor: palette.codeHeaderBg,
          borderBottom: `1px solid ${palette.codeBorder}`,
        }}
      >
        <div className="flex items-center gap-1.5">
          <Terminal
            className="mr-1 h-3.5 w-3.5"
            style={{ color: palette.codeMuted }}
            aria-hidden="true"
          />
          {(
            [
              { id: "java", label: "java · hash-phone-book" },
              { id: "bash", label: "bash · kubectl" },
            ] as const
          ).map((item) => {
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className="cursor-pointer px-2 py-0.5 font-mono text-[11px] font-medium transition-opacity"
                style={{
                  borderRadius: radius.badge,
                  backgroundColor: active
                    ? palette.accent
                    : "transparent",
                  color: active ? palette.accentText : palette.codeMuted,
                }}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex cursor-pointer items-center gap-1 px-2 py-0.5 font-mono text-[11px] transition-opacity hover:opacity-85"
          style={{
            borderRadius: radius.badge,
            border: `1px solid ${palette.codeBorder}`,
            color: copied ? palette.codeString : palette.codeMuted,
            backgroundColor: palette.codeBg,
          }}
        >
          {copied ? (
            <>
              <Check className="h-3 w-3" aria-hidden="true" />
              복사됨
            </>
          ) : (
            <>
              <Copy className="h-3 w-3" aria-hidden="true" />
              복사
            </>
          )}
        </button>
      </div>

      <pre
        className={
          compact
            ? "overflow-x-auto p-3 font-mono text-[11.5px] leading-[1.55]"
            : "overflow-x-auto p-4 font-mono text-[12.5px] leading-[1.65]"
        }
        style={{ color: palette.codeText, margin: 0 }}
      >
        <code>
          {lines.map((tokens, lineIdx) => (
            <div key={lineIdx}>
              {tokens.length === 1 && tokens[0].text === "" ? (
                "\u00A0"
              ) : (
                tokens.map((token, tokIdx) => (
                  <span key={tokIdx} style={{ color: colorForRole(token.role) }}>
                    {token.text}
                  </span>
                ))
              )}
            </div>
          ))}
        </code>
      </pre>
    </div>
  );
}

function SwatchBar({
  theme,
  copiedHex,
  onCopyHex,
}: {
  theme: ThemePreset;
  copiedHex: string | null;
  onCopyHex: (hex: string) => void;
}) {
  const { palette, radius } = theme;
  const swatches = [
    { name: "Canvas", hex: palette.canvas },
    { name: "Surface", hex: palette.surface },
    { name: "Ink", hex: palette.ink },
    { name: "Muted", hex: palette.muted },
    { name: "Primary", hex: palette.accent },
    { name: "Secondary", hex: palette.secondary },
    { name: "Border", hex: palette.border },
  ] as const;

  return (
    <div
      className="p-4 sm:p-5"
      style={{
        backgroundColor: palette.elevated,
        border: `1px solid ${palette.border}`,
        borderRadius: radius.card,
      }}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3">
        <div>
          <p
            className="font-mono text-[10.5px] font-semibold tracking-[0.14em] uppercase"
            style={{ color: palette.accent }}
          >
            01 · Palette Tokens (클릭 시 Hex 복사)
          </p>
          <p className="mt-0.5 text-[13px]" style={{ color: palette.muted }}>
            레퍼런스 DNA:{" "}
            <strong style={{ color: palette.ink, fontWeight: 600 }}>
              {theme.dna}
            </strong>
          </p>
        </div>
        <span
          className="font-mono text-[11px]"
          style={{
            color: palette.ink,
            backgroundColor: palette.canvas,
            border: `1px solid ${palette.border}`,
            borderRadius: radius.badge,
            padding: "2px 8px",
          }}
        >
          Heading: {theme.headingFont === "serif" ? "Serif (Newsreader)" : "Sans (Pretendard)"}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-7">
        {swatches.map((swatch) => {
          const isCopied = copiedHex === `${theme.id}:${swatch.hex}`;
          return (
            <button
              key={swatch.name}
              type="button"
              onClick={() => onCopyHex(swatch.hex)}
              className="group cursor-pointer overflow-hidden text-left transition-transform hover:-translate-y-0.5"
              style={{
                backgroundColor: palette.canvas,
                border: `1px solid ${isCopied ? palette.accent : palette.border}`,
                borderRadius: radius.button,
              }}
              aria-label={`${swatch.name} ${swatch.hex} 복사`}
            >
              <div
                className="h-9 w-full"
                style={{
                  backgroundColor: swatch.hex,
                  borderBottom: `1px solid ${palette.border}`,
                }}
              />
              <div className="px-2 py-1.5">
                <p
                  className="text-[11px] font-semibold leading-none"
                  style={{ color: palette.ink }}
                >
                  {swatch.name}
                </p>
                <p
                  className="mt-1 font-mono text-[10px] tabular-nums"
                  style={{
                    color: isCopied ? palette.accent : palette.muted,
                  }}
                >
                  {isCopied ? "복사됨!" : swatch.hex}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function FullThemePreview({
  theme,
  copiedHex,
  onCopyHex,
}: {
  theme: ThemePreset;
  copiedHex: string | null;
  onCopyHex: (hex: string) => void;
}) {
  const { palette, radius, shadow } = theme;
  const headingStyle: CSSProperties = {
    fontFamily: getHeadingFontFamily(theme.headingFont),
    color: palette.ink,
  };
  const calloutStyle = getCalloutStyle(theme);

  return (
    <div
      className="overflow-hidden"
      style={{
        backgroundColor: palette.canvas,
        color: palette.ink,
        border: `1px solid ${theme.calloutMode === "hairline" ? palette.borderStrong : palette.border}`,
        borderRadius: radius.card,
        boxShadow: shadow.card,
      }}
    >
      {/* 2. Mock Navigation Bar & Hero */}
      <div
        className="flex flex-wrap items-center justify-between gap-3 px-6 py-3.5"
        style={{
          backgroundColor: palette.canvas,
          borderBottom: `1px solid ${palette.border}`,
        }}
      >
        <div className="flex items-center gap-2">
          <span
            className="inline-block h-2.5 w-2.5"
            style={{
              backgroundColor: palette.accent,
              borderRadius: theme.id === "c" ? "0px" : "999px",
            }}
            aria-hidden="true"
          />
          <span
            className="font-mono text-[13.5px] font-bold tracking-tight"
            style={{ color: palette.ink }}
          >
            Jade
          </span>
          <span
            className="font-mono text-[10px] tracking-widest uppercase"
            style={{ color: palette.muted }}
          >
            / Preview
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[12.5px]">
          {["Home", "About", "Projects", "Writing", "Algorithm", "Kubernetes"].map(
            (navLabel, idx) => {
              const isActive = idx === 5;
              return (
                <span
                  key={navLabel}
                  className="pb-0.5 font-medium"
                  style={{
                    color: isActive ? palette.accent : palette.muted,
                    borderBottom: isActive
                      ? `2px solid ${palette.accent}`
                      : "2px solid transparent",
                  }}
                >
                  {navLabel}
                </span>
              );
            },
          )}
        </div>
      </div>

      <section className="relative px-6 py-10 sm:px-8 sm:py-12" style={theme.heroStyle}>
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-[650px]">
            <p
              className="font-mono text-[11px] font-semibold tracking-[0.16em] uppercase"
              style={{ color: palette.accent }}
            >
              02 · Hero Banner · Backend · Platform · AI-Native
            </p>
            <h2
              className="mt-3 text-[26px] font-semibold leading-[1.25] tracking-tight sm:text-[34px]"
              style={headingStyle}
            >
              요청의 처리 경계와 데이터·상태 정합성을 설계하고,
              실행 흐름과 운영 지표로 성능을 개선합니다.
            </h2>
            <p
              className="mt-3 text-[14.5px] leading-relaxed"
              style={{ color: palette.muted }}
            >
              {theme.summary}
            </p>

            {/* 3. 4 Category Badges */}
            <div className="mt-5 flex flex-wrap items-center gap-2">
              <span
                className="mr-1 font-mono text-[10.5px] tracking-wider uppercase"
                style={{ color: palette.muted }}
              >
                03 · Categories:
              </span>
              {(["portfolio", "cs", "algorithm", "kubernetes"] as const).map(
                (key) => (
                  <CategoryBadge key={key} theme={theme} category={key} />
                ),
              )}
            </div>
          </div>

          <div className="flex shrink-0 flex-col items-start gap-2 lg:items-end">
            {theme.id === "c" ? (
              <span
                className="font-mono text-[42px] font-light leading-none tracking-tighter tabular-nums"
                style={{ color: palette.accent }}
                aria-hidden="true"
              >
                04
              </span>
            ) : null}
            <div className="flex items-center gap-2">
              <span
                className="inline-flex items-center gap-1.5 px-3.5 py-2 font-mono text-[12px] font-semibold"
                style={{
                  backgroundColor: palette.accent,
                  color: palette.accentText,
                  borderRadius: radius.button,
                  boxShadow: shadow.button,
                }}
              >
                Kubernetes 허브
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <span
                className="inline-flex items-center gap-1.5 px-3.5 py-2 font-mono text-[12px] font-medium"
                style={{
                  backgroundColor: palette.canvas,
                  color: palette.ink,
                  border: `1px solid ${palette.borderStrong}`,
                  borderRadius: radius.button,
                }}
              >
                Projects
              </span>
            </div>
          </div>
        </div>
      </section>

      <div className="space-y-8 p-6 sm:p-8">
        {/* 1. Swatch Bar */}
        <SwatchBar theme={theme} copiedHex={copiedHex} onCopyHex={onCopyHex} />

        {/* 4. 3 Representative Content Cards */}
        <section aria-label="대표 콘텐츠 카드 3종">
          <div className="mb-3.5 flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <p
                className="font-mono text-[10.5px] font-semibold tracking-[0.14em] uppercase"
                style={{ color: palette.accent }}
              >
                04 · Content Cards (CS · Algorithm · Kubernetes Step 2 Deep Dive)
              </p>
              <h3
                className="mt-1 text-[20px] font-semibold tracking-tight"
                style={headingStyle}
              >
                실제 블로그 대표 포맷 3종 미리보기
              </h3>
            </div>
          </div>

          <div className="grid gap-4 lg:grid-cols-3">
            {/* Card 1: CS Deep Dive */}
            <article
              className="flex flex-col justify-between p-5"
              style={{
                backgroundColor:
                  theme.id === "b" ? palette.surface : palette.canvas,
                border:
                  theme.id === "b"
                    ? `1.5px solid ${palette.border}`
                    : `1px solid ${palette.border}`,
                borderRadius: radius.card,
                boxShadow: shadow.card,
              }}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <CategoryBadge theme={theme} category="cs" compact />
                  <span
                    className="font-mono text-[10.5px] tabular-nums"
                    style={{ color: palette.muted }}
                  >
                    8 min · 2026.12
                  </span>
                </div>
                <h4
                  className="mt-3 text-[16.5px] font-semibold leading-snug tracking-tight"
                  style={headingStyle}
                >
                  Heap 누수 RCA — 증설 없이 피크 메모리 10GB → 3.5GB로 줄인 프로파일링 경계
                </h4>
                <p
                  className="mt-2 text-[13px] leading-relaxed"
                  style={{ color: palette.muted }}
                >
                  Full GC 200→80건(-60%)과 LRU 캐시 점유 -90%를 확인하기까지
                  Heap Dump·Dominator Tree로 누수 객체를 좁혀 나간 진단 순서.
                </p>
              </div>
              <div
                className="mt-4 flex items-center justify-between pt-3 font-mono text-[11px]"
                style={{
                  borderTop: `1px solid ${palette.border}`,
                  color: palette.accent,
                }}
              >
                <span className="inline-flex items-center gap-1">
                  <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                  CS Deep Dive
                </span>
                <span>읽기 →</span>
              </div>
            </article>

            {/* Card 2: Algorithm Complexity */}
            <article
              className="flex flex-col justify-between p-5"
              style={{
                backgroundColor:
                  theme.id === "b" ? palette.surface : palette.canvas,
                border:
                  theme.id === "b"
                    ? `1.5px solid ${palette.border}`
                    : `1px solid ${palette.border}`,
                borderRadius: radius.card,
                boxShadow: shadow.card,
              }}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <CategoryBadge theme={theme} category="algorithm" compact />
                  <span
                    className="font-mono text-[10.5px] tabular-nums"
                    style={{ color: palette.muted }}
                  >
                    Hash · Lv.2
                  </span>
                </div>
                <h4
                  className="mt-3 text-[16.5px] font-semibold leading-snug tracking-tight"
                  style={headingStyle}
                >
                  전화번호 목록 — 접두어 탐색의 GC 트레이드오프
                </h4>

                {/* Complexity Progression Strip */}
                <div
                  className="mt-3 flex flex-wrap items-center gap-1.5 p-2.5 font-mono text-[10.5px] font-semibold"
                  style={{
                    backgroundColor: palette.surface,
                    border: `1px solid ${palette.border}`,
                    borderRadius: radius.button,
                  }}
                >
                  <span style={{ color: palette.muted }}>O(N²)</span>
                  <span style={{ color: palette.muted }}>→</span>
                  <span
                    className="px-1.5 py-0.5"
                    style={{
                      backgroundColor: palette.accentSoft,
                      color: palette.accent,
                      borderRadius: radius.badge,
                    }}
                  >
                    O(N log N) ★ 447ms
                  </span>
                  <span style={{ color: palette.muted }}>→</span>
                  <span
                    className="px-1.5 py-0.5"
                    style={{
                      backgroundColor: palette.secondarySoft,
                      color: palette.secondary,
                      borderRadius: radius.badge,
                    }}
                  >
                    O(N) 637ms
                  </span>
                </div>

                <p
                  className="mt-2.5 text-[12.5px] leading-relaxed"
                  style={{ color: palette.muted }}
                >
                  100만 건 실측에서 정렬 인접 비교가{" "}
                  <code
                    className="px-1 py-0.5 font-mono text-[0.9em]"
                    style={{
                      backgroundColor: palette.surface,
                      border: `1px solid ${palette.border}`,
                      borderRadius: radius.badge,
                      color: palette.ink,
                    }}
                  >
                    substring
                  </code>{" "}
                  할당이 없는 덕분에 HashSet보다 1.43배 빠름을 벤치마크로 검증했습니다.
                </p>
              </div>
              <div
                className="mt-4 flex items-center justify-between pt-3 font-mono text-[11px]"
                style={{
                  borderTop: `1px solid ${palette.border}`,
                  color: palette.secondary,
                }}
              >
                <span className="inline-flex items-center gap-1">
                  <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                  3 Approaches
                </span>
                <span>비교 보기 →</span>
              </div>
            </article>

            {/* Card 3: Kubernetes Step 2 Deep Dive Callout */}
            <article className="flex flex-col justify-between p-5" style={calloutStyle}>
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <CategoryBadge theme={theme} category="kubernetes" compact />
                  <span
                    className="px-2 py-0.5 font-mono text-[10px] font-semibold tabular-nums"
                    style={{
                      backgroundColor: palette.canvas,
                      color: palette.ink,
                      border: `1px solid ${palette.border}`,
                      borderRadius: radius.badge,
                    }}
                  >
                    상세 개념 4건
                  </span>
                </div>

                <p
                  className="mt-3 font-mono text-[10.5px] font-bold tracking-[0.12em] uppercase"
                  style={{
                    color:
                      theme.calloutMode === "leftBar"
                        ? palette.secondary
                        : palette.accent,
                  }}
                >
                  STEP 02 · 핵심 개념 상세 학습 (Deep Dive)
                </p>
                <h4
                  className="mt-1 text-[16px] font-semibold leading-snug tracking-tight"
                  style={headingStyle}
                >
                  Control Plane 4대 컴포넌트와 List-Watch
                </h4>
                <p
                  className="mt-2 text-[12.5px] leading-relaxed"
                  style={{ color: palette.muted }}
                >
                  <strong style={{ color: palette.ink }}>멘탈 모델:</strong>{" "}
                  주방 중앙 화이트보드(etcd)와 유일한 창구 매니저(kube-apiserver).
                  모든 컴포넌트는 Watch 알림만 보고 상태를 비동기 수렴시킵니다.
                </p>
              </div>
              <div
                className="mt-4 flex items-center justify-between pt-3 font-mono text-[11px]"
                style={{
                  borderTop: `1px solid ${palette.border}`,
                  color: palette.accent,
                }}
              >
                <span className="inline-flex items-center gap-1">
                  <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                  Why · How · 비교표
                </span>
                <span>예습 시작 →</span>
              </div>
            </article>
          </div>
        </section>

        {/* 5. Portfolio Showcase (Card vs 1-Row Matrix) */}
        <section aria-label="Portfolio 프로젝트 쇼케이스">
          <div className="mb-3.5 flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <p
                className="font-mono text-[10.5px] font-semibold tracking-[0.14em] uppercase"
                style={{ color: palette.accent }}
              >
                05 · Portfolio Showcase (
                {theme.projectLayout === "matrix"
                  ? "1-Row Hairline Matrix"
                  : theme.projectLayout === "cards"
                    ? "2-Column Card Grid"
                    : "Editorial List"}
                )
              </p>
              <h3
                className="mt-1 text-[20px] font-semibold tracking-tight"
                style={headingStyle}
              >
                핵심 실무 케이스 4선
              </h3>
            </div>
            <CategoryBadge theme={theme} category="portfolio" compact />
          </div>

          {theme.projectLayout === "matrix" ? (
            <div
              style={{
                borderTop: `1px solid ${palette.borderStrong}`,
                borderBottom: `1px solid ${palette.borderStrong}`,
                backgroundColor: palette.elevated,
              }}
            >
              {SAMPLE_PROJECTS.map((proj, idx) => (
                <div
                  key={proj.code}
                  className="grid grid-cols-1 gap-2 px-4 py-3 sm:grid-cols-[82px_210px_1fr_130px] sm:items-center sm:gap-4"
                  style={{
                    borderTop: idx > 0 ? `1px solid ${palette.border}` : "none",
                  }}
                >
                  <span
                    className="font-mono text-[11px] font-semibold tabular-nums"
                    style={{ color: palette.accent }}
                  >
                    {proj.code}
                  </span>
                  <span
                    className="text-[13.5px] font-semibold"
                    style={{ color: palette.ink }}
                  >
                    {proj.title}
                  </span>
                  <span className="text-[12.5px]" style={{ color: palette.muted }}>
                    {proj.impact}
                  </span>
                  <span
                    className="font-mono text-[11px] tabular-nums sm:text-right"
                    style={{ color: palette.muted }}
                  >
                    {proj.period}
                  </span>
                </div>
              ))}
            </div>
          ) : theme.projectLayout === "editorial" ? (
            <div
              style={{
                borderTop: `1px solid ${palette.border}`,
                borderBottom: `1px solid ${palette.border}`,
              }}
            >
              {SAMPLE_PROJECTS.map((proj, idx) => (
                <div
                  key={proj.code}
                  className="flex flex-col justify-between gap-2 py-4 sm:flex-row sm:items-baseline"
                  style={{
                    borderTop: idx > 0 ? `1px solid ${palette.border}` : "none",
                  }}
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className="font-mono text-[11px] font-medium tabular-nums"
                        style={{ color: palette.accent }}
                      >
                        {proj.code}
                      </span>
                      <span
                        className="text-[15px] font-semibold"
                        style={{ color: palette.ink }}
                      >
                        {proj.title}
                      </span>
                      <span
                        className="font-mono text-[10.5px]"
                        style={{ color: palette.muted }}
                      >
                        {proj.company}
                      </span>
                    </div>
                    <p
                      className="mt-1 text-[13px]"
                      style={{ color: palette.muted }}
                    >
                      {proj.impact}
                    </p>
                  </div>
                  <span
                    className="shrink-0 font-mono text-[11px] tabular-nums"
                    style={{ color: palette.muted }}
                  >
                    {proj.period}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid gap-3.5 sm:grid-cols-2">
              {SAMPLE_PROJECTS.map((proj) => (
                <div
                  key={proj.code}
                  className="p-4"
                  style={{
                    backgroundColor:
                      theme.id === "d" ? palette.elevated : palette.surface,
                    border:
                      theme.id === "b"
                        ? `1.5px solid ${palette.border}`
                        : `1px solid ${palette.border}`,
                    borderTop:
                      theme.id === "b"
                        ? `3px solid ${palette.accent}`
                        : undefined,
                    borderRadius: radius.card,
                    boxShadow: shadow.card,
                  }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="font-mono text-[11px] font-bold tabular-nums"
                      style={{ color: palette.accent }}
                    >
                      {proj.code}
                    </span>
                    <span
                      className="font-mono text-[10.5px] tabular-nums"
                      style={{ color: palette.muted }}
                    >
                      {proj.period}
                    </span>
                  </div>
                  <h4
                    className="mt-1.5 text-[15px] font-semibold"
                    style={{ color: palette.ink }}
                  >
                    {proj.title}
                  </h4>
                  <p
                    className="mt-1 text-[12.5px] leading-relaxed"
                    style={{ color: palette.muted }}
                  >
                    {proj.impact}
                  </p>
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                    <span
                      className="px-2 py-0.5 font-mono text-[10px] font-medium"
                      style={{
                        backgroundColor: palette.accentSoft,
                        color: palette.accent,
                        borderRadius: radius.badge,
                      }}
                    >
                      {proj.tag}
                    </span>
                    <span
                      className="text-[11px]"
                      style={{ color: palette.muted }}
                    >
                      {proj.company}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* 6. Code Snippet Preview */}
        <section aria-label="코드 스니펫 미리보기">
          <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <p
                className="font-mono text-[10.5px] font-semibold tracking-[0.14em] uppercase"
                style={{ color: palette.accent }}
              >
                06 · Code Block Preview (java / bash)
              </p>
              <h3
                className="mt-1 text-[18px] font-semibold tracking-tight"
                style={headingStyle}
              >
                탭 전환 가능한 코드 블록 미리보기
              </h3>
            </div>
          </div>
          <CodePreviewCard theme={theme} />
        </section>
      </div>
    </div>
  );
}

function CompareGridCard({
  theme,
  onSelectSingle,
}: {
  theme: ThemePreset;
  onSelectSingle: (id: ThemeId) => void;
}) {
  const { palette, radius, shadow } = theme;
  const calloutStyle = getCalloutStyle(theme);
  const headingStyle: CSSProperties = {
    fontFamily: getHeadingFontFamily(theme.headingFont),
    color: palette.ink,
  };

  return (
    <article
      className="flex flex-col overflow-hidden"
      style={{
        backgroundColor: palette.canvas,
        color: palette.ink,
        border:
          theme.calloutMode === "hairline"
            ? `1px solid ${palette.borderStrong}`
            : theme.id === "b"
              ? `2px solid ${palette.border}`
              : `1px solid ${palette.border}`,
        borderRadius: radius.card,
        boxShadow: shadow.card,
      }}
    >
      {/* Mini Hero Header */}
      <div className="px-5 py-4" style={theme.heroStyle}>
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <p
              className="font-mono text-[10px] font-bold tracking-[0.14em] uppercase"
              style={{ color: palette.accent }}
            >
              {theme.dna}
            </p>
            <h2
              className="mt-1 text-[17.5px] font-bold tracking-tight"
              style={headingStyle}
            >
              {theme.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={() => onSelectSingle(theme.id)}
            className="inline-flex shrink-0 cursor-pointer items-center gap-1 px-2.5 py-1 font-mono text-[10.5px] font-semibold transition-opacity hover:opacity-90"
            style={{
              backgroundColor: palette.accent,
              color: palette.accentText,
              borderRadius: radius.button,
              boxShadow: shadow.button,
            }}
          >
            <Maximize2 className="h-3 w-3" aria-hidden="true" />
            풀 프리뷰
          </button>
        </div>

        {/* Swatch strip */}
        <div className="mt-3 flex items-center gap-1.5">
          {[
            palette.canvas,
            palette.surface,
            palette.ink,
            palette.accent,
            palette.secondary,
            palette.border,
          ].map((hex, i) => (
            <span
              key={`${theme.id}-${i}`}
              title={hex}
              className="h-4 flex-1"
              style={{
                backgroundColor: hex,
                border: `1px solid ${palette.border}`,
                borderRadius: theme.id === "c" ? "1px" : "4px",
              }}
            />
          ))}
        </div>
      </div>

      {/* Compact Real Elements */}
      <div className="flex flex-1 flex-col gap-3.5 p-5">
        <div className="flex flex-wrap gap-1.5">
          {(["portfolio", "cs", "algorithm", "kubernetes"] as const).map(
            (key) => (
              <CategoryBadge key={key} theme={theme} category={key} compact />
            ),
          )}
        </div>

        {/* Mini K8s Step 2 Callout */}
        <div className="p-3.5" style={calloutStyle}>
          <div className="flex items-center justify-between gap-2">
            <span
              className="font-mono text-[10px] font-bold uppercase"
              style={{
                color:
                  theme.calloutMode === "leftBar"
                    ? palette.secondary
                    : palette.accent,
              }}
            >
              STEP 02 · Deep Dive
            </span>
            <span
              className="font-mono text-[10px] tabular-nums"
              style={{ color: palette.muted }}
            >
              상세 개념 4건
            </span>
          </div>
          <p
            className="mt-1 text-[13px] font-semibold"
            style={{ color: palette.ink }}
          >
            Control Plane 4대 컴포넌트와 List-Watch
          </p>
        </div>

        {/* Mini Algorithm Strip */}
        <div
          className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 font-mono text-[10.5px]"
          style={{
            backgroundColor: palette.surface,
            border: `1px solid ${palette.border}`,
            borderRadius: radius.button,
          }}
        >
          <span className="font-semibold" style={{ color: palette.ink }}>
            전화번호 목록
          </span>
          <span style={{ color: palette.accent }}>
            O(N²) → O(N log N) → O(N)
          </span>
        </div>

        {/* Mini Projects (shows matrix vs card difference) */}
        {theme.projectLayout === "matrix" ? (
          <div
            style={{
              borderTop: `1px solid ${palette.borderStrong}`,
              borderBottom: `1px solid ${palette.borderStrong}`,
            }}
          >
            {SAMPLE_PROJECTS.slice(0, 2).map((proj, idx) => (
              <div
                key={proj.code}
                className="flex items-center justify-between gap-2 px-2 py-2 text-[11.5px]"
                style={{
                  borderTop: idx > 0 ? `1px solid ${palette.border}` : "none",
                }}
              >
                <span className="flex items-center gap-2 truncate">
                  <span
                    className="font-mono text-[10px] font-bold"
                    style={{ color: palette.accent }}
                  >
                    {proj.code}
                  </span>
                  <span className="truncate font-semibold" style={{ color: palette.ink }}>
                    {proj.title}
                  </span>
                </span>
                <span
                  className="shrink-0 font-mono text-[10px]"
                  style={{ color: palette.muted }}
                >
                  {proj.period.slice(0, 7)}
                </span>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-2">
            {SAMPLE_PROJECTS.slice(0, 2).map((proj) => (
              <div
                key={proj.code}
                className="p-2.5"
                style={{
                  backgroundColor:
                    theme.id === "d" ? palette.elevated : palette.surface,
                  border: `1px solid ${palette.border}`,
                  borderTop:
                    theme.id === "b" ? `2px solid ${palette.accent}` : undefined,
                  borderRadius: radius.button,
                }}
              >
                <span
                  className="font-mono text-[9.5px] font-bold"
                  style={{ color: palette.accent }}
                >
                  {proj.code}
                </span>
                <p
                  className="mt-0.5 truncate text-[11.5px] font-semibold"
                  style={{ color: palette.ink }}
                >
                  {proj.title}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}

export function DesignSamplesClient() {
  const [selectedThemeId, setSelectedThemeId] = useState<ThemeId>("a");
  const [viewMode, setViewMode] = useState<ViewMode>("single");
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  const activeTheme = getPresetById(selectedThemeId);
  const currentBaseline = getPresetById("current");

  const handleCopyHex = (hex: string) => {
    copyText(hex);
    const key = `${selectedThemeId}:${hex}`;
    setCopiedHex(key);
    window.setTimeout(() => {
      setCopiedHex((prev) => (prev === key ? null : prev));
    }, 1300);
  };

  return (
    <div className="mx-auto max-w-6xl px-6 py-10 sm:py-14">
      <header className="max-w-[780px]">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-xs border border-accent/40 bg-accent-soft px-2 py-0.5 font-mono text-[10.5px] font-semibold tracking-wider text-accent uppercase">
            Local Design Lab · noindex
          </span>
          <span className="font-mono text-[11px] text-muted">
            globals.css 미수정 · 컴포넌트 인라인 격리 프리뷰
          </span>
        </div>
        <h1 className="mt-3 font-serif text-[28px] font-medium leading-tight tracking-tight text-ink sm:text-[34px]">
          Design Samples · A / B / C / D 비교
        </h1>
        <p className="mt-2 text-[14.5px] leading-relaxed text-muted">
          현재 운영 중인 Warm Paper 기준선과 4가지 리디자인 시안(A·B·C·D)을
          실제 블로그 요소(팔레트·히어로·카테고리 배지·CS/Algorithm/K8s 카드·프로젝트·코드 블록)로
          즉시 클릭해 비교할 수 있습니다.
        </p>
      </header>

      {/* Sticky Top Control Bar */}
      <div className="sticky top-[69px] z-20 mt-6 rounded-sm border border-rule bg-surface/95 p-3 backdrop-blur-xs">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          {/* Theme Preset Tabs */}
          <div
            role="tablist"
            aria-label="디자인 시안 선택"
            className="flex flex-wrap gap-1.5"
          >
            {THEME_PRESETS.map((preset) => {
              const isSelected =
                viewMode === "single" && selectedThemeId === preset.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => {
                    setSelectedThemeId(preset.id);
                    setViewMode("single");
                  }}
                  className={
                    isSelected
                      ? "inline-flex cursor-pointer items-center gap-1.5 rounded-sm border border-ink bg-ink px-3 py-1.5 font-mono text-[11.5px] font-semibold text-canvas transition-colors"
                      : "inline-flex cursor-pointer items-center gap-1.5 rounded-sm border border-rule bg-canvas px-3 py-1.5 font-mono text-[11.5px] text-ink transition-colors hover:border-accent hover:text-accent"
                  }
                >
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 rounded-full border border-black/15"
                    style={{ backgroundColor: preset.palette.accent }}
                  />
                  {preset.tabLabel}
                </button>
              );
            })}
          </div>

          {/* View Mode Switcher */}
          <div
            role="group"
            aria-label="비교 보기 모드 전환"
            className="flex shrink-0 items-center gap-1.5"
          >
            <button
              type="button"
              onClick={() => setViewMode("single")}
              aria-pressed={viewMode === "single"}
              className={
                viewMode === "single"
                  ? "inline-flex cursor-pointer items-center gap-1.5 rounded-sm border border-accent bg-accent-soft px-3 py-1.5 font-mono text-[11.5px] font-semibold text-accent"
                  : "inline-flex cursor-pointer items-center gap-1.5 rounded-sm border border-rule bg-canvas px-3 py-1.5 font-mono text-[11.5px] text-muted hover:text-ink"
              }
            >
              <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
              단일 시안 풀 프리뷰
            </button>
            <button
              type="button"
              onClick={() => setViewMode("grid")}
              aria-pressed={viewMode === "grid"}
              className={
                viewMode === "grid"
                  ? "inline-flex cursor-pointer items-center gap-1.5 rounded-sm border border-accent bg-accent-soft px-3 py-1.5 font-mono text-[11.5px] font-semibold text-accent"
                  : "inline-flex cursor-pointer items-center gap-1.5 rounded-sm border border-rule bg-canvas px-3 py-1.5 font-mono text-[11.5px] text-muted hover:text-ink"
              }
            >
              <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
              4종 한눈에 비교 그리드
            </button>
          </div>
        </div>
      </div>

      {/* Preview Body */}
      <div className="mt-6">
        {viewMode === "single" ? (
          <div className="space-y-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <h2 className="text-[20px] font-semibold tracking-tight text-ink">
                  {activeTheme.title}
                </h2>
                <p className="text-[13.5px] text-muted">
                  {activeTheme.subtitle} — {activeTheme.dna}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setViewMode("grid")}
                className="cursor-pointer font-mono text-[12px] text-accent underline underline-offset-4 hover:opacity-80"
              >
                A/B/C/D 2×2로 한눈에 비교하기 →
              </button>
            </div>

            <FullThemePreview
              theme={activeTheme}
              copiedHex={copiedHex}
              onCopyHex={handleCopyHex}
            />
          </div>
        ) : (
          <div className="space-y-6">
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
              {COMPARE_IDS.map((id) => (
                <CompareGridCard
                  key={id}
                  theme={getPresetById(id)}
                  onSelectSingle={(targetId) => {
                    setSelectedThemeId(targetId);
                    setViewMode("single");
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                />
              ))}
            </div>

            {/* Baseline Strip */}
            <div
              className="flex flex-wrap items-center justify-between gap-3 rounded-sm border border-rule px-5 py-3.5"
              style={{
                backgroundColor: currentBaseline.palette.canvas,
                color: currentBaseline.palette.ink,
              }}
            >
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#1F4E46]">
                  Baseline
                </span>
                <span className="text-[13.5px] font-semibold text-[#1C1B18]">
                  현재 · Warm Paper
                </span>
                <div className="flex items-center gap-1.5">
                  {[
                    currentBaseline.palette.canvas,
                    currentBaseline.palette.surface,
                    currentBaseline.palette.ink,
                    currentBaseline.palette.accent,
                    currentBaseline.palette.secondary,
                  ].map((hex) => (
                    <span
                      key={hex}
                      className="inline-flex items-center gap-1 rounded-xs border border-[#DBD5C9] bg-white px-1.5 py-0.5 font-mono text-[10px] text-[#1C1B18]"
                    >
                      <span
                        className="h-2.5 w-2.5 rounded-full border border-black/15"
                        style={{ backgroundColor: hex }}
                      />
                      {hex}
                    </span>
                  ))}
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSelectedThemeId("current");
                  setViewMode("single");
                }}
                className="cursor-pointer font-mono text-[11.5px] font-medium text-[#1F4E46] underline underline-offset-4"
              >
                현재 기준선 풀 프리뷰 →
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
