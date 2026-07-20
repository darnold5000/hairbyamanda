"use client";

import { useEffect, useRef } from "react";

const CAL_SCRIPT = "https://app.cal.com/embed/embed.js";

declare global {
  interface Window {
    Cal?: {
      (command: string, ...args: unknown[]): void;
      loaded?: boolean;
      ns?: Record<string, unknown>;
      q?: unknown[];
    };
  }
}

function loadCalScript(): Promise<void> {
  if (typeof window === "undefined") return Promise.resolve();
  if (window.Cal?.loaded) return Promise.resolve();

  const existing = document.querySelector<HTMLScriptElement>(`script[src="${CAL_SCRIPT}"]`);
  if (existing) {
    return new Promise((resolve) => {
      if (window.Cal?.loaded) {
        resolve();
        return;
      }
      existing.addEventListener("load", () => resolve(), { once: true });
    });
  }

  return new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = CAL_SCRIPT;
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error("Failed to load Cal.com embed"));
    document.head.appendChild(script);
  });
}

interface CalEmbedProps {
  calLink: string;
  className?: string;
}

export function CalEmbed({ calLink, className = "" }: CalEmbedProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!calLink || !containerRef.current) return;

    let cancelled = false;
    const container = containerRef.current;

    const init = async () => {
      try {
        await loadCalScript();
        if (cancelled || !containerRef.current) return;

        container.innerHTML = "";

        window.Cal?.("init", { origin: "https://cal.com" });
        window.Cal?.("inline", {
          elementOrSelector: container,
          calLink,
          config: { layout: "month_view" },
        });
      } catch {
        // Widget failed to load
      }
    };

    void init();

    return () => {
      cancelled = true;
      container.innerHTML = "";
    };
  }, [calLink]);

  return (
    <div
      ref={containerRef}
      className={`min-h-[600px] w-full overflow-hidden rounded-xl bg-surface ${className}`}
      style={{ minWidth: "320px" }}
    />
  );
}
