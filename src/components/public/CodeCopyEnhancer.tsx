"use client";

import { useEffect, useRef, type ReactNode } from "react";

interface CodeCopyEnhancerProps {
  children: ReactNode;
}

async function writeClipboardText(text: string): Promise<boolean> {
  if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback below for restricted clipboard permissions.
    }
  }

  try {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export function CodeCopyEnhancer({ children }: CodeCopyEnhancerProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) {
      return;
    }

    const timers = new WeakMap<HTMLButtonElement, number>();

    // Ensure standalone <pre> elements outside .code-block also receive a copy button.
    const rawPres = Array.from(container.querySelectorAll("pre"));
    for (const pre of rawPres) {
      if (pre.closest(".code-block")) {
        continue;
      }

      const wrapper = document.createElement("div");
      wrapper.className = "code-block";

      const header = document.createElement("div");
      header.className = "code-block-header";

      const langSpan = document.createElement("span");
      langSpan.className = "code-block-lang";
      langSpan.textContent = "code";

      const button = document.createElement("button");
      button.type = "button";
      button.className = "code-block-copy";
      button.setAttribute("data-code-copy", "true");
      button.setAttribute("aria-label", "Copy code snippet");
      button.textContent = "Copy";

      header.appendChild(langSpan);
      header.appendChild(button);

      pre.parentNode?.insertBefore(wrapper, pre);
      wrapper.appendChild(header);
      wrapper.appendChild(pre);
    }

    const handleClick = async (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof HTMLElement)) {
        return;
      }

      const button = target.closest<HTMLButtonElement>('button[data-code-copy="true"]');
      if (!button || !container.contains(button)) {
        return;
      }

      const block = button.closest(".code-block");
      const codeNode = block?.querySelector("pre code") ?? block?.querySelector("pre");
      const text = codeNode?.textContent ?? "";
      if (!text) {
        return;
      }

      const copied = await writeClipboardText(text);
      if (!copied) {
        return;
      }

      const prevTimer = timers.get(button);
      if (prevTimer !== undefined) {
        window.clearTimeout(prevTimer);
      }

      button.textContent = "Copied";
      button.setAttribute("data-copied", "true");
      button.style.borderColor = "var(--accent-primary)";
      button.style.color = "var(--accent-primary)";

      const nextTimer = window.setTimeout(() => {
        button.textContent = "Copy";
        button.removeAttribute("data-copied");
        button.style.borderColor = "";
        button.style.color = "";
      }, 1800);

      timers.set(button, nextTimer);
    };

    container.addEventListener("click", handleClick);
    return () => {
      container.removeEventListener("click", handleClick);
    };
  }, []);

  return <div ref={containerRef}>{children}</div>;
}
