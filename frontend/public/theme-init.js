(() => {
  let theme;
  try { theme = localStorage.getItem("portfolio-theme"); } catch { /* Storage is optional. */ }
  if (theme !== "light" && theme !== "dark") {
    theme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }
  document.documentElement.dataset.theme = theme;
  document.documentElement.style.colorScheme = theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", theme === "dark" ? "#101512" : "#F6F7F3");
})();
