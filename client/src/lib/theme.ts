import { useSyncExternalStore } from "react";

export type Theme = "light" | "dark";
const THEME_KEY = "foodie_theme";

function getInitialTheme(): Theme {
  const stored = localStorage.getItem(THEME_KEY);
  if (stored === "light" || stored === "dark") return stored;
  return window.matchMedia?.("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

let currentTheme: Theme = getInitialTheme();
const listeners = new Set<() => void>();
function applyTheme(theme: Theme) {
  currentTheme = theme;
  document.documentElement.classList.toggle("dark", theme === "dark");
  localStorage.setItem(THEME_KEY, theme);
  listeners.forEach((listener) => listener());
}
function subscribe(listener: () => void) { listeners.add(listener); return () => listeners.delete(listener); }

/** Applies/removes the `.dark` class on <html> that index.css's CSS variables key off of. */
export function useTheme() {
  const theme = useSyncExternalStore(subscribe, () => currentTheme, () => "light");

  return {
    theme,
    toggleTheme: () => applyTheme(currentTheme === "light" ? "dark" : "light"),
  };
}
