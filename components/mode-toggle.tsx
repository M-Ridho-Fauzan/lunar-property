"use client";

import { useSyncExternalStore } from "react";
import { useTheme } from "next-themes";

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  return () => observer.disconnect();
}

export function ModeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const light = useSyncExternalStore(
    subscribe,
    () => document.documentElement.classList.contains("light"),
    () => false,
  );

  return (
    <button
      className="button theme-control"
      type="button"
      aria-pressed={light}
      onClick={() => setTheme(resolvedTheme === "light" ? "dark" : "light")}
    >
      <svg
        className="theme-moon"
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M21.75 15A9.75 9.75 0 0 1 9 2.25 9.75 9.75 0 1 0 21.75 15Z"
        />
      </svg>
      <svg
        className="theme-sun"
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <path
          strokeLinecap="round"
          d="M12 2v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4m0-14.2-1.4 1.4M6.3 17.7l-1.4 1.4"
        />
        <circle cx="12" cy="12" r="4" />
      </svg>
      Light theme
    </button>
  );
}
