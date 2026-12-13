import { createContext, useContext, useLayoutEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

const THEMES = {
  day: {
    bg: "#FAF9F6",
    surf: "#FFFFFF",
    sb: "#F1EEE8",
    bdr: "#E5E1DB",
    txt: "#121417",
    mid: "#6B6560",
    fnt: "#736D65",
    acc: "#FF5A1F",
    accBg: "rgba(255,90,31,0.07)",
    uBg: "#121417",
    uFg: "#FAF9F6",
    shd: "0 1px 10px rgba(0,0,0,0.06)",
    toggleBg: "#E8E4DC",
    toggleDot: "#121417",
  },
  night: {
    bg: "#121417",
    surf: "#1B1E22",
    sb: "#17191D",
    bdr: "#34373C",
    txt: "#EDE8E0",
    mid: "#BDB9B2",
    fnt: "#ACA9A5",
    acc: "#FF5A1F",
    accBg: "rgba(255,90,31,0.12)",
    uBg: "#EDE8E0",
    uFg: "#121417",
    shd: "0 1px 16px rgba(0,0,0,0.5)",
    toggleBg: "#34373C",
    toggleDot: "#EDE8E0",
  },
};

const Theme = createContext(null);
export const useTheme = () => useContext(Theme);
export function ThemeProvider({ children }) {
  const [isDark, setDark] = useState(() => {
    try {
      return localStorage.getItem("ash_theme") === "night";
    } catch {
      return false;
    }
  });
  const C = isDark ? THEMES.night : THEMES.day;
  useLayoutEffect(() => {
    const root = document.documentElement;
    root.dataset.mode = isDark ? "night" : "day";
    root.style.colorScheme = isDark ? "dark" : "light";
    for (const [key, value] of Object.entries(C))
      root.style.setProperty("--ash-" + key, value);
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", C.bg);
    try {
      localStorage.setItem("ash_theme", root.dataset.mode);
    } catch {
      /* private browsing */
    }
  }, [isDark, C]);
  return (
    <Theme.Provider
      value={{ isDark, C, toggleTheme: () => setDark((v) => !v) }}
    >
      {children}
    </Theme.Provider>
  );
}
export function Mode() {
  const { isDark, toggleTheme } = useTheme();
  const Icon = isDark ? Sun : Moon;
  const title = isDark ? "Day mode" : "Night mode";
  return (
    <button
      type="button"
      className="ash-mode"
      title={title}
      aria-label={title}
      onClick={toggleTheme}
    >
      <Icon size={17} />
    </button>
  );
}
