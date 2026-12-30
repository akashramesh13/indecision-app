import React from "react";
import { useTheme } from "../context/ThemeContext";
import { FiSun, FiMoon, FiMonitor } from "react-icons/fi";

const Header = ({ title = "Indecision" }) => {
  const { themeMode, setThemeMode } = useTheme();
  const handleThemeToggle = () => {
    const isSystemDark =
      window.matchMedia &&
      window.matchMedia("(prefers-color-scheme: dark)").matches;
    const order = isSystemDark
      ? ["system", "light", "dark"]
      : ["system", "dark", "light"];
    const nextIndex = (order.indexOf(themeMode) + 1) % order.length;
    const nextMode = order[nextIndex];

    setThemeMode(nextMode);
  };

  const labelMap = {
    system: "Theme: System (switch theme)",
    light: "Theme: Light (switch theme)",
    dark: "Theme: Dark (switch theme)",
  };

  const renderIcon = () => {
    if (themeMode === "light") return <FiSun />;
    if (themeMode === "dark") return <FiMoon />;
    return <FiMonitor />;
  };

  return (
    <>
      <header className="navbar">
        <div className="navbar__left">
          <div className="navbar__brand">{title}</div>
        </div>
        <div className="navbar__right">
          <button
            type="button"
            className="theme-toggle"
            onClick={handleThemeToggle}
            title={labelMap[themeMode] || "Toggle Theme"}
            aria-label={labelMap[themeMode] || "Toggle Theme"}
          >
            {renderIcon()}
          </button>
        </div>
      </header>

    </>
  );
};

export default Header;
