import React, {
  createContext,
  useContext,
  useEffect,
  useLayoutEffect,
  useState,
} from "react";
import { lightTheme, darkTheme } from "../styles/themes";

const STORAGE_KEY = "indecision-theme-mode";

const ThemeContext = createContext(undefined);

function camelToKebab(str) {
  return str.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
}

function applyTheme(theme) {
  const root = document.documentElement;
  Object.entries(theme).forEach(([key, value]) => {
    root.style.setProperty(`--color-${camelToKebab(key)}`, value);
  });
}

function updateFavicon(resolvedTheme) {
  const isDark = resolvedTheme === "dark";
  const accentColor = isDark ? "#0A84FF" : "#0071E3";
  const bgColor = isDark ? "#000000" : "#FFFFFF";
  const textColor = isDark ? "#F5F5F7" : "#1D1D1F";

  const svg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100">
  <rect width="100" height="100" rx="24" fill="${bgColor}" />
  <text x="50" y="68" font-family="monospace, system-ui, -apple-system, sans-serif" font-size="46" font-weight="900" fill="${textColor}" text-anchor="middle" letter-spacing="-2">
    <tspan fill="${accentColor}">&lt;</tspan>I<tspan fill="${accentColor}">/&gt;</tspan>
  </text>
</svg>`.trim();

  const blob = new Blob([svg], { type: "image/svg+xml" });
  const url = URL.createObjectURL(blob);
  let link = document.querySelector("link[rel~='icon']");
  if (!link) {
    link = document.createElement("link");
    link.rel = "icon";
    document.head.appendChild(link);
  }
  const previousUrl = link.dataset.objectUrl;
  link.href = url;
  link.dataset.objectUrl = url;
  if (previousUrl) {
    URL.revokeObjectURL(previousUrl);
  }
}

export function ThemeProvider({ children }) {
  const [themeMode, setThemeModeState] = useState(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === "terminal") {
      localStorage.setItem(STORAGE_KEY, "dark");
      return "dark";
    }
    if (stored === "light" || stored === "dark" || stored === "system") {
      return stored;
    }
    return "system";
  });

  const [systemIsDark, setSystemIsDark] = useState(
    () => window.matchMedia("(prefers-color-scheme: dark)").matches
  );

  useEffect(() => {
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const handler = (e) => setSystemIsDark(e.matches);

    if (mq.addEventListener) {
      mq.addEventListener("change", handler);
      return () => mq.removeEventListener("change", handler);
    }
    mq.addListener(handler);
    return () => mq.removeListener(handler);
  }, []);

  const resolvedTheme =
    themeMode === "system" ? (systemIsDark ? "dark" : "light") : themeMode;

  useLayoutEffect(() => {
    const theme = resolvedTheme === "dark" ? darkTheme : lightTheme;
    applyTheme(theme);
    document.documentElement.setAttribute("data-theme", resolvedTheme);
    document.documentElement.style.colorScheme = resolvedTheme;
    updateFavicon(resolvedTheme);

    let metaThemeColor = document.querySelector("meta[name='theme-color']");
    if (!metaThemeColor) {
      metaThemeColor = document.createElement("meta");
      metaThemeColor.name = "theme-color";
      document.head.appendChild(metaThemeColor);
    }
    metaThemeColor.content = resolvedTheme === "dark" ? "#000000" : "#ffffff";
  }, [resolvedTheme]);

  const setThemeMode = (mode) => {
    setThemeModeState(mode);
    localStorage.setItem(STORAGE_KEY, mode);
  };

  return (
    <ThemeContext.Provider value={{ themeMode, resolvedTheme, setThemeMode }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used inside ThemeProvider");
  }
  return context;
}
