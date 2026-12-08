"use client";

import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { useEffect, useRef } from "react";

// next-themes sets data-theme before this script runs on the initial document.
const initializeAppearance = `(() => {
  const root = document.documentElement;
  root.classList.add(root.dataset.theme === "light" ? "light" : "dark");
})();`;

export function ThemeAppearance() {
  const { resolvedTheme } = useTheme();
  const pathname = usePathname();
  const current = useRef<ViewTransition | null>(null);

  useEffect(() => {
    if (resolvedTheme !== "dark" && resolvedTheme !== "light") return;
    const theme = resolvedTheme;
    const root = document.documentElement;
    let cancelled = false;
    let committed = false;
    let transition: ViewTransition | undefined;

    function commit() {
      if (cancelled) return;
      root.classList.toggle("light", theme === "light");
      root.classList.toggle("dark", theme === "dark");
      committed = true;
    }

    async function updateAppearance() {
      // Finish the current crossfade before capturing the next visual state.
      if (current.current) await current.current.finished.catch(() => {});
      if (cancelled || root.classList.contains(theme)) return;

      const image = document.querySelector<HTMLImageElement>(
        `.hero-frame[data-appearance="${theme}"] img`,
      );
      if (image) {
        image.loading = "eager";
        try {
          await image.decode();
        } catch {
          // Preserve the complete outgoing scene if the replacement fails.
          return;
        }
      }
      if (cancelled) return;

      if (!document.startViewTransition || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        root.dataset.themeTransition = "instant";
        commit();
        requestAnimationFrame(() => {
          if (root.dataset.themeTransition === "instant") delete root.dataset.themeTransition;
        });
        return;
      }

      root.dataset.themeTransition = "fade";
      transition = document.startViewTransition(commit);
      // A newer request can skip capture before the update callback runs.
      void transition.ready.catch(() => {});
      current.current = transition;
      await transition.finished.catch(() => {});
      if (current.current === transition) {
        current.current = null;
        delete root.dataset.themeTransition;
      }
    }

    void updateAppearance();
    return () => {
      cancelled = true;
      if (!committed) transition?.skipTransition();
    };
  }, [pathname, resolvedTheme]);

  return <script dangerouslySetInnerHTML={{ __html: initializeAppearance }} />;
}
