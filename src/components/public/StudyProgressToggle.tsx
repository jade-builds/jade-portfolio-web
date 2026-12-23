"use client";

import {
  useStudyProgress,
  type StudyDomain,
} from "@/lib/use-study-progress";

interface StudyProgressToggleProps {
  domain: StudyDomain;
  slug: string;
  className?: string;
}

/**
 * Displays completion status for a study item.
 * Owners can toggle completion; visitors only see a read-only badge once completed.
 */
export function StudyProgressToggle({
  domain,
  slug,
  className = "",
}: StudyProgressToggleProps) {
  const { isOwner, items, loading, pendingSlugs, error, toggleProgress } =
    useStudyProgress(domain);

  if (loading) {
    return null;
  }

  const item = items[slug];
  const completed = item?.completed ?? false;
  const completedDate = item?.completedDate ?? null;
  const pending = pendingSlugs.has(slug);

  if (!isOwner) {
    if (!completed) {
      return null;
    }

    return (
      <span
        className={`inline-flex items-center gap-1.5 rounded-[2px] border border-accent bg-accent-soft px-2.5 py-1 font-mono text-[11px] font-medium leading-none tracking-[0.02em] text-accent tabular-nums shadow-none ${className}`.trim()}
      >
        <span>완료</span>
        {completedDate ? <span>· {completedDate}</span> : null}
      </span>
    );
  }

  const buttonLabel = pending
    ? `${completed ? "[✓]" : "[ ]"} 저장 중…`
    : completed
      ? `[✓] 학습 완료${completedDate ? ` · ${completedDate}` : ""}`
      : "[ ] 학습 완료 체크";

  const stateClassName = completed
    ? "border-accent bg-accent-soft text-accent"
    : "border-rule bg-surface text-ink hover:border-rule-strong hover:bg-cover";

  return (
    <span className={`inline-flex flex-wrap items-center gap-2 ${className}`.trim()}>
      <button
        type="button"
        disabled={pending}
        aria-pressed={completed}
        aria-busy={pending}
        onClick={() => void toggleProgress(slug)}
        className={`inline-flex cursor-pointer items-center rounded-[2px] border px-2.5 py-1 font-mono text-[11px] font-medium leading-none tracking-[0.02em] tabular-nums shadow-none transition-colors disabled:cursor-wait disabled:opacity-65 ${stateClassName}`}
      >
        {buttonLabel}
      </button>
      {error ? (
        <span
          role="alert"
          className="font-mono text-[11px] leading-none text-warn"
        >
          {error}
        </span>
      ) : null}
    </span>
  );
}
