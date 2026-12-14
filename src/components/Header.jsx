import React, { useEffect, useId, useRef, useState } from "react";
import { useTheme } from "../context/ThemeContext";
import { FiSun, FiMoon, FiMonitor } from "react-icons/fi";

const LIGHT_NUDGE_KEY = "indecision-light-nudge-seen";

const Header = ({ title = "Indecision" }) => {
  const { themeMode, resolvedTheme, setThemeMode } = useTheme();
  const [isThemeModalOpen, setIsThemeModalOpen] = useState(false);
  const dialogRef = useRef(null);
  const titleId = useId();
  const descId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isThemeModalOpen) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [isThemeModalOpen]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = "";
      setIsThemeModalOpen(false);
    };
    dialog.addEventListener("close", handleClose);

    let removeLightDismiss = null;
    if (!("closedBy" in HTMLDialogElement.prototype)) {
      let pressedOutside = false;
      const isOutside = (e) => {
        const rect = dialog.getBoundingClientRect();
        return (
          e.clientX < rect.left ||
          e.clientX > rect.right ||
          e.clientY < rect.top ||
          e.clientY > rect.bottom
        );
      };
      const onPointerDown = (e) => {
        pressedOutside = isOutside(e);
      };
      const onPointerUp = (e) => {
        if (pressedOutside && isOutside(e)) dialog.close();
      };
      dialog.addEventListener("pointerdown", onPointerDown);
      dialog.addEventListener("pointerup", onPointerUp);
      removeLightDismiss = () => {
        dialog.removeEventListener("pointerdown", onPointerDown);
        dialog.removeEventListener("pointerup", onPointerUp);
      };
    }

    return () => {
      dialog.removeEventListener("close", handleClose);
      if (removeLightDismiss) removeLightDismiss();
    };
  }, []);

  const handleThemeToggle = () => {
    const isSystemDark =
      window.matchMedia &&
      window.matchMedia("(prefers-color-scheme: dark)").matches;
    const order = isSystemDark
      ? ["system", "light", "dark"]
      : ["system", "dark", "light"];
    const nextIndex = (order.indexOf(themeMode) + 1) % order.length;
    const nextMode = order[nextIndex];
    const nextResolved =
      nextMode === "system" ? (isSystemDark ? "dark" : "light") : nextMode;

    const nudgeSeen = localStorage.getItem(LIGHT_NUDGE_KEY) === "1";
    if (!nudgeSeen && (resolvedTheme === "dark" || nextResolved === "dark")) {
      setIsThemeModalOpen(true);
      return;
    }

    setThemeMode(nextMode);
  };

  const handleChooseLightTheme = () => {
    localStorage.setItem(LIGHT_NUDGE_KEY, "1");
    setThemeMode("light");
    setIsThemeModalOpen(false);
  };

  const handleChooseDarkTheme = () => {
    localStorage.setItem(LIGHT_NUDGE_KEY, "1");
    setThemeMode("dark");
    setIsThemeModalOpen(false);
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

      <dialog
        ref={dialogRef}
        className="apple-dialog"
        closedby="any"
        aria-labelledby={titleId}
        aria-describedby={descId}
      >
        <h1 id={titleId} className="apple-dialog__title">
          Use Light Theme?
        </h1>
        <p id={descId} className="apple-dialog__message">
          Black ink on pure white paper reduces text halation, keeps typography
          sharper, and eases eye strain while reading. Still prefer dark mode?
          You can switch anytime.
        </p>
        <div className="apple-dialog__actions">
          <button
            type="button"
            className="button button--secondary"
            autoFocus
            onClick={handleChooseDarkTheme}
          >
            Use Dark Mode
          </button>
          <button
            type="button"
            className="button"
            onClick={handleChooseLightTheme}
          >
            Use Light Theme
          </button>
        </div>
      </dialog>
    </>
  );
};

export default Header;
