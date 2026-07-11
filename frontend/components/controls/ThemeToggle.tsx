"use client";

import { useEffect, useState } from "react";

/**
 * Dark/light switch. The theme is applied to <html> by an inline script in the
 * layout (before paint, to avoid a flash); this just reflects and toggles it.
 */
export default function ThemeToggle() {
  const [light, setLight] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setLight(document.documentElement.classList.contains("light"));
    setMounted(true);
  }, []);

  function toggle() {
    const next = !light;
    setLight(next);
    document.documentElement.classList.toggle("light", next);
    try {
      localStorage.setItem("theme", next ? "light" : "dark");
    } catch {
      /* localStorage may be unavailable; theme still applies this session */
    }
  }

  return (
    <button
      onClick={toggle}
      aria-label={`Switch to ${light ? "dark" : "light"} mode`}
      title={`Switch to ${light ? "dark" : "light"} mode`}
      className="grid h-9 w-9 place-items-center rounded-lg border border-edge bg-surface text-[15px] transition-colors hover:border-edge-strong hover:bg-surface-hover"
    >
      {/* Avoid a hydration mismatch: render nothing until we know the theme. */}
      <span className={mounted ? "" : "opacity-0"}>{light ? "🌙" : "☀️"}</span>
    </button>
  );
}
