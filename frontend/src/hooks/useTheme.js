import { useLayoutEffect, useState } from "react";

const STORAGE_KEY = "portfolio-theme";

function preferredTheme() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === "light" || saved === "dark") return saved;
  } catch { /* Storage is optional. */ }
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

export default function useTheme() {
  // A deterministic first render matches the static HTML during hydration.
  const [theme, setTheme] = useState(null);

  useLayoutEffect(() => { setTheme(preferredTheme()); }, []);

  useLayoutEffect(() => {
    if (!theme) return;
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", theme === "dark" ? "#101211" : "#F6F6F3");
    try { window.localStorage.setItem(STORAGE_KEY, theme); } catch { /* Storage is optional. */ }
  }, [theme]);

  return {
    theme: theme || "light",
    isDark: theme === "dark",
    toggleTheme: () => setTheme((current) => current === "dark" ? "light" : "dark"),
  };
}
