import type { Metadata } from "next";
import { DesignSamplesClient } from "@/components/public/DesignSamplesClient";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Design Samples",
  description:
    "블로그 전체 리디자인 후보(Current + 시안 A/B/C/D)를 실제 콘텐츠로 격리 비교하는 로컬 샘플 페이지.",
  robots: { index: false, follow: false },
};

export default function DesignSamplesPage() {
  return <DesignSamplesClient />;
}
