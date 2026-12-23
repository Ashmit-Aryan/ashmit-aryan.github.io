import { useEffect, useState } from "react";

// Runs inline in <head>, before first paint, so neither page flashes the wrong theme.
export const themeScript = `(() => {
  let saved = null;
  try { saved = localStorage.getItem("portfolio-theme"); } catch {}
  const dark = saved ? saved === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
  document.documentElement.classList.toggle("dark", dark);
})()`;

export function useTheme() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => setIsDark(document.documentElement.classList.contains("dark")), []);

  const toggleTheme = () => {
    const next = !isDark;
    setIsDark(next);
    document.documentElement.classList.toggle("dark", next);
    window.localStorage.setItem("portfolio-theme", next ? "dark" : "light");
  };

  return { isDark, toggleTheme };
}
