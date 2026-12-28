"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export type StudyDomain =
  | "algorithm"
  | "kubernetes"
  | "aws-ai"
  | "cs-architecture"
  | "kafka"
  | "redis";

export interface StudyProgressItem {
  completed: boolean;
  completedAt: string | null;
  completedDate: string | null;
}

interface GetStudyProgressResponse {
  isOwner: boolean;
  items: Record<string, StudyProgressItem>;
}

interface PostStudyProgressResponse {
  ok: boolean;
  domain: StudyDomain;
  slug: string;
  item: StudyProgressItem;
  error?: string;
}

const KST_DATE_FORMATTER = new Intl.DateTimeFormat("en-CA", {
  timeZone: "Asia/Seoul",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

function getTodayKstDate(): string {
  return KST_DATE_FORMATTER.format(new Date());
}

/**
 * Loads study completion progress for a domain and provides owner-only
 * optimistic toggling backed by `/api/study-progress`.
 */
export function useStudyProgress(domain: StudyDomain) {
  const [isOwner, setIsOwner] = useState(false);
  const [items, setItems] = useState<Record<string, StudyProgressItem>>({});
  const [loading, setLoading] = useState(true);
  const [pendingSlugs, setPendingSlugs] = useState<ReadonlySet<string>>(
    () => new Set(),
  );
  const [error, setError] = useState<string | null>(null);

  const mountedRef = useRef(true);
  const activeDomainRef = useRef(domain);
  const requestIdRef = useRef(0);
  const isOwnerRef = useRef(false);
  const itemsRef = useRef<Record<string, StudyProgressItem>>({});
  const pendingRef = useRef<Set<string>>(new Set());

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);

  useEffect(() => {
    activeDomainRef.current = domain;
  }, [domain]);

  const fetchProgress = useCallback(
    async (signal?: AbortSignal) => {
      const requestId = ++requestIdRef.current;
      const targetDomain = domain;

      if (mountedRef.current) {
        setLoading(true);
        setError(null);
      }

      try {
        const response = await fetch(
          `/api/study-progress?domain=${encodeURIComponent(targetDomain)}`,
          {
            method: "GET",
            cache: "no-store",
            signal,
          },
        );

        if (!response.ok) {
          throw new Error("학습 완료 상태를 불러오지 못했습니다.");
        }

        const data = (await response.json()) as Partial<GetStudyProgressResponse>;
        if (
          !mountedRef.current ||
          signal?.aborted ||
          requestId !== requestIdRef.current ||
          activeDomainRef.current !== targetDomain
        ) {
          return;
        }

        const nextIsOwner = data.isOwner === true;
        const nextItems =
          data.items && typeof data.items === "object" ? data.items : {};

        isOwnerRef.current = nextIsOwner;
        itemsRef.current = nextItems;
        setIsOwner(nextIsOwner);
        setItems(nextItems);
      } catch (err) {
        if (err instanceof DOMException && err.name === "AbortError") {
          return;
        }
        if (
          !mountedRef.current ||
          requestId !== requestIdRef.current ||
          activeDomainRef.current !== targetDomain
        ) {
          return;
        }
        setError(
          err instanceof Error
            ? err.message
            : "학습 완료 상태를 불러오지 못했습니다.",
        );
      } finally {
        if (
          mountedRef.current &&
          !signal?.aborted &&
          requestId === requestIdRef.current &&
          activeDomainRef.current === targetDomain
        ) {
          setLoading(false);
        }
      }
    },
    [domain],
  );

  useEffect(() => {
    const controller = new AbortController();
    pendingRef.current.clear();
    setPendingSlugs(new Set());
    isOwnerRef.current = false;
    itemsRef.current = {};
    setIsOwner(false);
    setItems({});

    void fetchProgress(controller.signal);

    return () => {
      controller.abort();
    };
  }, [fetchProgress]);

  const refresh = useCallback(async () => {
    await fetchProgress();
  }, [fetchProgress]);

  const toggleProgress = useCallback(
    async (slug: string) => {
      const normalizedSlug = slug.trim();
      if (!normalizedSlug || !isOwnerRef.current) {
        return;
      }
      if (pendingRef.current.has(normalizedSlug)) {
        return;
      }

      const targetDomain = domain;
      const previousItem = itemsRef.current[normalizedSlug];
      const nextCompleted = !(previousItem?.completed ?? false);
      const optimisticItem: StudyProgressItem = nextCompleted
        ? {
            completed: true,
            completedAt: new Date().toISOString(),
            completedDate: getTodayKstDate(),
          }
        : {
            completed: false,
            completedAt: null,
            completedDate: null,
          };

      const nextPending = new Set(pendingRef.current);
      nextPending.add(normalizedSlug);
      pendingRef.current = nextPending;

      const optimisticItems = {
        ...itemsRef.current,
        [normalizedSlug]: optimisticItem,
      };
      itemsRef.current = optimisticItems;

      if (mountedRef.current && activeDomainRef.current === targetDomain) {
        setPendingSlugs(new Set(nextPending));
        setItems(optimisticItems);
        setError(null);
      }

      try {
        const response = await fetch("/api/study-progress", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          cache: "no-store",
          body: JSON.stringify({
            domain: targetDomain,
            slug: normalizedSlug,
            completed: nextCompleted,
          }),
        });

        let payload: Partial<PostStudyProgressResponse> | null = null;
        try {
          payload = (await response.json()) as Partial<PostStudyProgressResponse>;
        } catch {
          payload = null;
        }

        if (!response.ok || payload?.ok !== true || !payload.item) {
          if (response.status === 401 || response.status === 403) {
            throw new Error("오너 권한이 필요합니다. 다시 로그인해 주세요.");
          }
          throw new Error(
            payload?.error || "학습 완료 상태 저장에 실패했습니다.",
          );
        }

        if (!mountedRef.current || activeDomainRef.current !== targetDomain) {
          return;
        }

        const committedItems = {
          ...itemsRef.current,
          [normalizedSlug]: payload.item,
        };
        itemsRef.current = committedItems;
        setItems(committedItems);
      } catch (err) {
        if (!mountedRef.current || activeDomainRef.current !== targetDomain) {
          return;
        }

        const revertedItems = { ...itemsRef.current };
        if (previousItem === undefined) {
          delete revertedItems[normalizedSlug];
        } else {
          revertedItems[normalizedSlug] = previousItem;
        }
        itemsRef.current = revertedItems;
        setItems(revertedItems);
        setError(
          err instanceof Error
            ? err.message
            : "학습 완료 상태 저장에 실패했습니다.",
        );
      } finally {
        if (activeDomainRef.current === targetDomain) {
          const updatedPending = new Set(pendingRef.current);
          updatedPending.delete(normalizedSlug);
          pendingRef.current = updatedPending;
          if (mountedRef.current) {
            setPendingSlugs(new Set(updatedPending));
          }
        }
      }
    },
    [domain],
  );

  return {
    isOwner,
    items,
    loading,
    pendingSlugs,
    error,
    toggleProgress,
    refresh,
  };
}
