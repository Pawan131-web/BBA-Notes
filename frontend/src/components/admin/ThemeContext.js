"use client";

import { createContext, useContext, useEffect, useState, useCallback } from "react";

const ThemeContext = createContext({
  theme: "light",
  resolvedTheme: "light",
  setTheme: () => {},
});

export function ThemeProvider({ children }) {
  const [theme, setThemeState] = useState("light");
  const [resolvedTheme, setResolvedTheme] = useState("light");

  const applyTheme = useCallback((targetTheme) => {
    const root = document.getElementById("admin-root") || document.querySelector(".admin-root");
    let resolved = targetTheme === "dark" ? "dark" : "light";
    if (targetTheme === "system" && typeof window !== "undefined") {
      resolved = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    }
    setResolvedTheme(resolved);

    if (root) {
      root.setAttribute("data-theme", resolved);
    }
  }, []);

  // Read stored preference on mount and track OS color scheme when "system" is selected
  useEffect(() => {
    try {
      const v = localStorage.getItem("admin-theme-v2");
      if (!v) {
        localStorage.setItem("admin-theme-v2", "true");
        localStorage.setItem("admin-theme", "light");
        setThemeState("light");
        applyTheme("light");
        return;
      }
      const stored = localStorage.getItem("admin-theme");
      const initial = stored === "dark" || stored === "system" ? stored : "light";
      setThemeState(initial);
      applyTheme(initial);
    } catch {
      applyTheme("light");
    }
  }, [applyTheme]);

  useEffect(() => {
    if (theme !== "system" || typeof window === "undefined") return;
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const handleChange = () => applyTheme("system");
    mq.addEventListener("change", handleChange);
    return () => mq.removeEventListener("change", handleChange);
  }, [theme, applyTheme]);

  const setTheme = (nextTheme) => {
    const normalized =
      nextTheme === "dark" || nextTheme === "system" ? nextTheme : "light";
    setThemeState(normalized);
    try {
      localStorage.setItem("admin-theme-v2", "true");
      localStorage.setItem("admin-theme", normalized);
    } catch {
      // ignore quota / permission errors
    }
    applyTheme(normalized);
  };

  return (
    <ThemeContext.Provider value={{ theme, resolvedTheme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useAdminTheme() {
  return useContext(ThemeContext);
}
