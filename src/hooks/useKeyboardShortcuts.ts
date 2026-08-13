"use client";

import { useEffect } from "react";

export function useKeyboardShortcuts(handlers: Record<string, () => void>) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();
      const modifier = e.metaKey || e.ctrlKey;

      if (modifier && key === "k") {
        e.preventDefault();
        handlers["cmd-k"]?.();
      }

      if (e.key === "?" && e.shiftKey) {
        e.preventDefault();
        handlers["help"]?.();
      }

      if (modifier && key === "d") {
        e.preventDefault();
        handlers["toggle-theme"]?.();
      }

      if (modifier && key === "r") {
        e.preventDefault();
        handlers["reading-mode"]?.();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handlers]);
}
