# Design Theme Presets (`jade-portfolio-web`)

본 문서는 `jade-portfolio-web` 리디자인 시안 비교(`/design-samples`)에서 확정된 **시안 B (현재 적용)** 와 향후 즉시 전환할 수 있도록 영구 보존하는 **시안 C (대체 프리셋)** 의 디자인 토큰, 컴포넌트 규칙, 다크 모드 대응 및 전환 가이드를 기록합니다.

---

## 1. 현재 적용 테마 — 시안 B · Expressive Interactive Dev Blog

- **적용 상태:** 사이트 전역 적용 완료 (`src/app/globals.css`, 공용/퍼블릭 레이아웃·컴포넌트)
- **레퍼런스 DNA:** Josh W. Comeau · samwho.dev · Overreacted
- **핵심 성격:**
  - Snow White 캔버스 위에 순백 카드(`bg-surface`), 얇은 룰(`#E2E8F0`), 은은한 그림자와 150ms hover elevation을 적용해 시각적 리듬감과 탐색 피드백을 강화합니다.
  - 4대 도메인(Portfolio · CS · Algorithm · Kubernetes)에 고정 시맨틱 컬러를 부여해 배지·네비게이션 활성 바·콜아웃·진행률 바에서 즉시 섹션을 구분할 수 있습니다.
  - `PreWatch` / `ExamTrap` / `DeepDive` / `Hint` / `Complexity Deduction` 등 학습 핵심 콜아웃은 **2px 시맨틱 컬러 보더**로 명확하게 감쌉니다.

### 1.1 베이스 팔레트 토큰 (Light / Dark)

| CSS 변수 | Tailwind 토큰 (`@theme inline`) | Light Mode | Dark Mode | 용도 |
| :--- | :--- | :--- | :--- | :--- |
| `--bg-canvas` | `canvas` | `#FCFCFD` | `#0B0E14` | 전역 페이지 배경 (Snow White / Deep Navy Slate) |
| `--bg-surface` | `surface` | `#FFFFFF` | `#131722` | 카드·패널·코드 블록 본문 배경 |
| `--bg-cover` | `cover` | `#F1F5F9` | `#1B2232` | 중첩 칩, 테이블 헤더, 코드 헤더, 진행 트랙 배경 |
| `--text-primary` | `ink` | `#111827` | `#F3F4F6` | 헤딩 및 주요 본문 텍스트 |
| `--text-body` | `body` | `#374151` | `#D1D5DB` | 보조 본문·설명 문단 |
| `--text-secondary` | `muted` | `#6B7280` | `#9CA3AF` | 메타 정보, 날짜, 캡션, 비활성 탭 |
| `--accent-primary` | `accent` | `#3B5BDB` | `#748FFC` | 주 강조색 (Indigo) |
| `--accent-soft` | `accent-soft` | `#EDF2FF` | `#1E2746` | 주 강조 틴트 배경 (Indigo Soft) |
| `--accent-warn` | `warn` | `#F05252` | `#FF6B6B` | 경고·시그니처 마침표·함정 보더 (Coral) |
| `--warn-soft` | `warn-soft` | `#FFF5F5` | `#2C191D` | 경고·함정 틴트 배경 |
| `--border-rule` | `rule` | `#E2E8F0` | `#263044` | 기본 구분선·카드 보더 |
| `--border-strong` | `rule-strong` | `#CBD5E1` | `#374663` | hover·강조 구분선 |

### 1.2 4대 카테고리 시맨틱 컬러 시스템

> 참고: `/design-samples`의 탐색용 초기 프리뷰(CS=Emerald, Algorithm=Red, K8s=Violet)에서 실제 도메인 가독성과 학습 대비를 고려해 최종 확정 시 아래 매핑으로 조정되었습니다.

| 카테고리 | 컬러 패밀리 | Light (`bg` / `fg` / `border` / `dot`) | Dark (`bg` / `fg` / `border` / `dot`) | 주요 적용 위치 |
| :--- | :--- | :--- | :--- | :--- |
| **Portfolio** | Indigo | `#EDF2FF` / `#364FC7` / `#BAC8FF` / `#3B5BDB` | `#1E2746` / `#91A7FF` / `#4263EB` / `#748FFC` | `/projects`, Selected Work, Key Impact 콜아웃, BrandLogo |
| **CS** | Coral | `#FFF5F5` / `#C92A2A` / `#FFC9C9` / `#F05252` | `#2C191D` / `#FF8787` / `#C92A2A` / `#FF6B6B` | `/blog` (Daily CS), TL;DR·ExamTrap·Boundary 콜아웃 |
| **Algorithm** | Warm Gold | `#FFF9DB` / `#B45309` / `#FFE066` / `#D97706` | `#2B2414` / `#FFD43B` / `#B45309` / `#FCC419` | `/algorithm`, Complexity Deduction·Hint·Mental Model |
| **Kubernetes** | Mint Teal | `#E6FCF5` / `#087F5B` / `#96F2D7` / `#0CA678` | `#122923` / `#63E6BE` / `#087F5B` / `#38D9A9` | `/kubernetes`, PreWatch Summary·DeepDive·Checklist |

### 1.3 형태·그림자·인터랙션 규격

- **타이포그래피:** 헤딩·본문 `Pretendard Variable` (`--font-sans`), 코드·메타 `JetBrains Mono` (`--font-mono`), 보조 세리프 `Newsreader` (`--font-serif`, 선택적 사용)
- **Radius:** 카드 `12px` (`rounded-xl`), 콜아웃 `12px`, 배지 `8px` (`rounded-lg`), 버튼 `10px`, 코드 블록 `12px`
- **Elevation & Hover (150ms):**
  - Light 카드 그림자: `0 1px 3px rgba(17, 24, 39, 0.04), 0 8px 24px -16px rgba(17, 24, 39, 0.14)`
  - Light hover 그림자: `0 4px 12px -4px rgba(17, 24, 39, 0.08), 0 16px 32px -18px rgba(59, 91, 219, 0.22)` + `translateY(-2px)`
  - Dark 카드 그림자: `0 2px 8px rgba(0, 0, 0, 0.35), 0 10px 24px -16px rgba(0, 0, 0, 0.55)`
  - Dark hover 그림자: `0 6px 18px -6px rgba(0, 0, 0, 0.45), 0 14px 32px -16px rgba(116, 143, 252, 0.25)` + `translateY(-2px)`
- **공용 유틸리티 클래스 (`src/app/globals.css`):**
  - `.theme-hero-backdrop`: 히어로 영역 Indigo(우상단 11%) / Coral(좌하단 8%) 방사형 그라디언트
  - `.b-card`, `.b-card-interactive`: 기본 카드 및 150ms hover elevation
  - `.cat-badge`, `.cat-badge-portfolio`, `.cat-badge-cs`, `.cat-badge-algo`, `.cat-badge-k8s`, `.cat-dot-*`: 1.5px 시맨틱 보더와 미세한 오프셋 섀도우가 포함된 도트 배지
  - `.callout-b`, `.callout-portfolio`, `.callout-cs`, `.callout-algo`, `.callout-k8s`, `.callout-warn`: 2px 시맨틱 컬러 보더 콜아웃
  - `.b-btn-primary`: Indigo CTA 버튼 + hover 살짝 상승 효과

---

## 2. 보존 프리셋 — 시안 C · Swiss Editorial Magazine / Bauhaus Tech

- **보존 상태:** 영구 기록 (추후 디자인 톤을 모노크롬·고밀도 스위스 그리드로 전환할 때 참조)
- **레퍼런스 DNA:** Rauno · Emil Kowalski · Linear
- **핵심 성격:**
  - 무채색 모노크롬(`#FAFAFA` / `#F4F4F5` / `#FFFFFF` / `#09090B`)을 절대적인 바탕으로 삼고, **Electric Cobalt(`#0055FF`)** 와 **Vermilion(`#EA580C`)** 을 작은 점과 핵심 숫자·활성 상태에만 극도로 절제해 사용합니다.
  - 그림자(`box-shadow: none`)를 완전히 제거하고 **1px 헤어라인 그리드 프레임**과 **컬러 dot 배지**, **1행 매트릭스 프로젝트 리스트**로 정밀하고 밀도 높은 인상을 구현합니다.

### 2.1 시안 C 전체 토큰 명세

| 역할 | Token (참고 변수명) | Light Hex | Dark Hex (전환 시 권장) | 비고 |
| :--- | :--- | :--- | :--- | :--- |
| Canvas | `--bg-canvas` | `#FAFAFA` | `#09090B` | 전역 배경 |
| Surface | `--bg-surface` | `#F4F4F5` | `#111113` | 보조 면·필터 바 |
| Elevated / Card | `--bg-card` | `#FFFFFF` | `#18181B` | 헤어라인 프레임 내부 카드 |
| Ink (Primary Text) | `--text-primary` | `#09090B` | `#FAFAFA` | 제목·본문 |
| Secondary Text | `--text-body` | `#52525B` | `#D4D4D8` | 설명·요약 |
| Muted Text | `--text-secondary` | `#71717A` | `#A1A1AA` | 메타·날짜·라벨 |
| Primary Accent (Electric Cobalt) | `--accent-primary` | `#0055FF` | `#3B82F6` | 활성 표시·링크·핵심 코드 |
| Accent Soft | `--accent-soft` | `#EEF4FF` | `#0F1E3D` | hover tint·강조 칩 |
| Secondary Accent (Vermilion) | `--accent-warn` | `#EA580C` | `#FB923C` | 함정·경고·보조 포인트 |
| Secondary Soft | `--warn-soft` | `#FFF7ED` | `#2E160B` | 경고 틴트 |
| Hairline Border | `--border-rule` | `#E4E4E7` | `#27272A` | 기본 1px 헤어라인 (`DesignSamplesClient` 프리뷰 카드 보더 `#D4D4D8` 병기) |
| Strong Border | `--border-strong` | `#09090B` | `#FAFAFA` | 섹션 상·하단 1px 강한 구분선·콜아웃 프레임 |

#### 시안 C 코드 블록 토큰 (`DesignSamplesClient.tsx` 기준)

- 배경 `#09090B` / 헤더 `#18181B` / 보더 `#27272A`
- 본문 `#FAFAFA` / 보조 `#A1A1AA` / 주석 `#71717A`
- 키워드 `#60A5FA` / 문자열 `#FB923C` / 타입 `#E4E4E7`

#### 시안 C 카테고리 컬러 dot 배지 (`swissDot` 규칙)

배지 배경은 모두 모노크롬(`#FFFFFF`, Dark `#18181B`), 텍스트 `#09090B`(Dark `#FAFAFA`), 보더 `1px solid #E4E4E7`(또는 `#D4D4D8`), `border-radius: 2px`로 통일하고 **좌측 6px 원형 dot**의 색만 구분합니다.

| 카테고리 | Dot Hex |
| :--- | :--- |
| Portfolio | `#09090B` (Dark `#FAFAFA`) |
| CS | `#0055FF` |
| Algorithm | `#EA580C` |
| Kubernetes | `#0891B2` |

### 2.2 시안 C 시그니처 레이아웃 & 디테일

- **Radius:** 카드·배지·버튼·코드 블록 모두 **`2px`** (직각에 가까운 바우하우스 컷)
- **Shadow:** **`none`** (그림자 완전 배제)
- **히어로 1px 헤어라인 격자 배경:**
  ```css
  background-color: #FAFAFA;
  background-image:
    linear-gradient(to right, rgba(9, 9, 11, 0.05) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(9, 9, 11, 0.05) 1px, transparent 1px);
  background-size: 36px 36px;
  border-bottom: 1px solid #09090B;
  ```
- **히어로 포인트 넘버:** 우측 정렬 `font-mono text-[42px] font-light tracking-tighter tabular-nums text-[#0055FF]` (예: `04`)
- **1행 매트릭스 프로젝트 리스트 (1-Row Hairline Matrix):**
  - 상·하단 `1px solid #09090B`, 행 간 `1px solid #E4E4E7`
  - 컬럼 그리드: `sm:grid-cols-[82px_210px_1fr_130px]` (`code` · `title` · `impact` · `period` 우측 정렬)
- **콜아웃 스타일 (`hairline`):** 배경 `#FFFFFF`(또는 `#F4F4F5`), `1px solid #09090B`, 그림자 없음
- **Hover 피드백 (150ms tint):** 카드 상승(`translateY`) 없이 배경만 `#F4F4F5` → `#EEF4FF` 또는 `border-color`를 `#09090B` / `#0055FF`로 전환 (`transition: background-color 150ms ease, border-color 150ms ease`)

---

## 3. 시안 B → 시안 C 전환 가이드

향후 시안 C(Swiss Editorial Magazine / Bauhaus Tech)로 사이트를 전환하려면 아래 5단계를 순서대로 적용하면 기존 Tailwind 클래스(`bg-canvas`, `bg-surface`, `text-ink`, `text-accent`, `border-rule` 등)를 깨뜨리지 않고 교체할 수 있습니다.

1. **`src/app/globals.css` 토큰 교체:**
   - `:root` 및 Dark 블록의 CSS 변수 값을 섹션 2.1 표 값으로 교체합니다.
   - `--shadow-card`, `--shadow-card-hover`, `--shadow-button`을 모두 `none`으로 변경합니다.
   - `--cat-*-bg`를 `#FFFFFF`(Dark `#18181B`), `--cat-*-fg`를 `#09090B`(Dark `#FAFAFA`), `--cat-*-border`를 `#E4E4E7`(Dark `#27272A`)로 통일하고 `--cat-*-dot`에만 각 시그니처 dot 색을 지정합니다.
2. **공용 컴포넌트 클래스 전환 (`@layer components`):**
   - `.theme-hero-backdrop`: 방사형 그라디언트 대신 섹션 2.2의 36px×36px `linear-gradient` 헤어라인 격자로 교체합니다.
   - `.b-card`: `border-radius: 2px; box-shadow: none;`으로 변경하고 `.b-card-interactive:hover`에서 `transform: translateY(-2px)`를 제거한 뒤 `background-color: var(--accent-soft); border-color: var(--border-strong);`의 150ms tint로 교체합니다.
   - `.cat-badge`: `border-width: 1px; border-radius: 2px; box-shadow: none;`으로 변경합니다.
   - `.callout-b` 계열: `border-width: 1px; border-color: var(--border-strong); border-radius: 2px; background-color: var(--bg-surface);`로 정리합니다.
3. **프로젝트 리스트 레이아웃 전환:**
   - `HomePage` (`src/app/(public)/page.tsx`) 및 `ProjectFilterClient.tsx`의 카드 그리드를 `sm:grid-cols-[82px_210px_1fr_130px]` 1행 헤어라인 매트릭스 테이블형 리스트로 교체합니다.
4. **로고 & 아이콘 확인:**
   - `BrandLogo.tsx`의 마침표를 Vermilion(`#EA580C`, `text-warn`), 프레임 선을 Cobalt(`#0055FF`, `stroke-accent`) 또는 Ink(`#09090B`)로 조정합니다.
   - 필요 시 `src/app/icon.svg`와 `src/app/opengraph-image.tsx`도 동일 팔레트로 맞춥니다.
5. **검증:**
   - `pnpm exec tsc --noEmit` 통과 확인
   - `/`, `/projects`, `/blog`, `/algorithm`, `/kubernetes`의 Light/Dark 모드 대비 및 1px 보더 겹침(`divide-y` vs `border-t`)을 시각 점검합니다.

---

## 4. 비교 프리뷰 보존

- `/design-samples` (`src/components/public/DesignSamplesClient.tsx`)는 인라인 하드코딩 팔레트를 사용하므로 전역 CSS 토큰 변경과 무관하게 `Current` + `시안 A/B/C/D`를 계속 비교할 수 있습니다.
