"use client";
import { useSyncExternalStore } from "react";
import { Sun, Moon, Monitor } from "lucide-react";
const modes = ["system", "light", "dark"] as const;
function current() {
  return (
    modes.find(
      (mode) =>
        (document.getElementById("theme-" + mode) as HTMLInputElement | null)
          ?.checked,
    ) ?? "system"
  );
}
function subscribe(callback: () => void) {
  window.addEventListener("themechange", callback);
  return () => window.removeEventListener("themechange", callback);
}
export function ThemeToggle() {
  const mode = useSyncExternalStore(
    subscribe,
    current,
    (): (typeof modes)[number] => "system",
  );
  const Icon = mode === "dark" ? Moon : mode === "light" ? Sun : Monitor;
  function change() {
    const next = modes[(modes.indexOf(current()) + 1) % modes.length];
    const input = document.getElementById("theme-" + next);
    if (input instanceof HTMLInputElement) input.checked = true;
    try {
      localStorage.setItem("portfolio-theme", next);
    } catch {
      /* Storage may be unavailable; the in-memory selection still works. */
    }
    window.dispatchEvent(new Event("themechange"));
  }
  return (
    <button
      className="icon-button"
      onClick={change}
      aria-label={`Theme: ${mode}. Switch to ${modes[(modes.indexOf(mode) + 1) % modes.length]}.`}
      title={`Theme: ${mode}`}
    >
      <Icon size={18} aria-hidden="true" />
    </button>
  );
}
