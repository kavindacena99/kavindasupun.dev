import { useLayoutEffect, useState, useRef } from "react";
export default function useTheme() {
  const [theme, setTheme] = useState("system");
  const setMode = useRef(null);
  useLayoutEffect(() => {
    const media = matchMedia("(prefers-color-scheme: dark)");
    let mode = "system";
    try {
      const saved = localStorage.getItem("portfolio-theme");
      if (["light", "dark"].includes(saved)) mode = saved;
    } catch {
      /* Private browsing */
    }
    function sync() {
      document.documentElement.dataset.ready = "true";
      setTheme(mode);
      const color =
        mode === "system" ? (media.matches ? "dark" : "light") : mode;
      document.documentElement.dataset.theme = color;
      document.documentElement.style.colorScheme = color;
      document.querySelector('meta[name="theme-color"]').content =
        color === "dark" ? "#101512" : "#F6F7F3";
    }
    sync();
    media.addEventListener("change", sync);
    setMode.current = (next) => {
      mode = next;
      try {
        localStorage.setItem("portfolio-theme", mode);
      } catch {
        /* Session only */
      }
      sync();
    };
    return () => {
      media.removeEventListener("change", sync);
      setMode.current = null;
    };
  }, []);
  return {
    theme,
    cycle: () =>
      setMode.current?.(
        { system: "light", light: "dark", dark: "system" }[theme],
      ),
  };
}
