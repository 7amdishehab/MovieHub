import { useEffect, useState } from "react";

function firstTheme() {
  try {
    const saved = localStorage.getItem("theme");
    if (saved) return saved;
  } catch {
    // Storage is blocked: follow the system.
  }
  return matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

export function useTheme() {
  const [theme, setTheme] = useState(firstTheme);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  function toggle() {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    try {
      localStorage.setItem("theme", next);
    } catch {
      // Not saved; the choice still applies now.
    }
  }

  return { theme, toggle };
}
