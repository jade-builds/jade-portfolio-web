"use client";

import { authClient } from "@/lib/auth-client";
import { ArrowLeft, Lock } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

interface SignInCardProps {
  callbackUrl: string;
  errorCode: string | null;
}

const ERROR_MESSAGES: Record<string, string> = {
  forbidden:
    "비허용 Google 계정이거나 소유자 식별 검증(OWNER_EMAIL · Google sub)에 실패했습니다. 등록된 단일 소유자 계정으로만 접근할 수 있습니다.",
  OWNER_ONLY:
    "등록된 단일 소유자 Google 계정만 워크스페이스에 로그인할 수 있습니다.",
  OWNER_SUB_MISMATCH:
    "Google 계정 고유 식별자(sub)가 소유자 설정과 일치하지 않습니다.",
  OWNER_NOT_CONFIGURED:
    "서버에 OWNER_EMAIL 환경변수가 설정되지 않아 fail-closed 차단되었습니다.",
  access_denied:
    "Google OAuth 인증이 취소되었거나 거부되었습니다.",
};

export function SignInCard({ callbackUrl, errorCode }: SignInCardProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [clientError, setClientError] = useState<string | null>(null);

  const displayedError =
    clientError ??
    (errorCode
      ? (ERROR_MESSAGES[errorCode] ??
        "소유자 인증 과정에서 접근이 차단되었습니다. 허용된 Google 계정인지 확인해 주세요.")
      : null);

  async function handleGoogleSignIn() {
    setIsLoading(true);
    setClientError(null);
    try {
      const result = await authClient.signIn.social({
        provider: "google",
        callbackURL: callbackUrl,
        errorCallbackURL: "/sign-in?error=forbidden",
      });

      if (result?.error) {
        setClientError(
          result.error.message ||
            "Google 로그인 요청을 시작할 수 없습니다. 잠시 후 다시 시도해 주세요.",
        );
        setIsLoading(false);
      }
    } catch {
      setClientError(
        "Google 로그인 연결 중 오류가 발생했습니다. 환경설정 또는 네트워크 상태를 확인해 주세요.",
      );
      setIsLoading(false);
    }
  }

  return (
    <div className="w-full max-w-md border border-rule bg-surface p-8">
      <div className="flex items-center gap-2 font-mono text-xs tracking-widest text-muted uppercase">
        <Lock className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
        <span>Private Workspace · Owner Only</span>
      </div>

      <h1 className="mt-4 text-2xl font-semibold tracking-tight text-ink">
        소유자 전용 워크스페이스
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-muted">
        비공개 면접 Q&amp;A 학습 허브와 공고 지원 CRM은 등록된 단일 소유자 Google
        OAuth 세션 검증을 통과한 경우에만 열람할 수 있습니다.
      </p>

      {displayedError && (
        <div
          role="alert"
          className="mt-6 border border-warn/40 bg-canvas p-4 text-sm text-ink"
        >
          <p className="font-mono text-xs font-medium tracking-wider text-warn uppercase">
            접근 차단 안내{errorCode ? ` · ${errorCode}` : ""}
          </p>
          <p className="mt-1.5 leading-relaxed text-ink">{displayedError}</p>
        </div>
      )}

      <div className="mt-6 border-t border-rule pt-6">
        <button
          type="button"
          onClick={handleGoogleSignIn}
          disabled={isLoading}
          className="flex w-full cursor-pointer items-center justify-center gap-2.5 border border-accent bg-accent px-4 py-3 text-sm font-medium text-canvas transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <span>
            {isLoading
              ? "Google 인증 페이지로 이동 중..."
              : "Google 계정으로 소유자 로그인"}
          </span>
        </button>

        <p className="mt-3 font-mono text-xs text-muted">
          인증 후 이동 경로: <span className="text-ink">{callbackUrl}</span>
        </p>
      </div>

      <div className="mt-8 border-t border-rule pt-5">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm text-muted underline-offset-4 transition-colors hover:text-accent hover:underline"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>공개 사이트로 돌아가기</span>
        </Link>
      </div>
    </div>
  );
}
