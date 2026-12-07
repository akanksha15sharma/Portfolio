"use client";

import { useEffect, useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";

type Theme = "light" | "dark";
const preferenceKey = "portfolio-theme";
let sessionTheme: Theme | null = null;

function savedTheme(): Theme | null {
  try {
    const stored = localStorage.getItem(preferenceKey);
    return stored === "light" || stored === "dark" ? stored : null;
  } catch {
    return null;
  }
}
function systemTheme(): Theme {
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}
function apply(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  document.documentElement.style.colorScheme = theme;
}
function snapshot(): Theme {
  return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}
function subscribe(callback: () => void) {
  const media = window.matchMedia("(prefers-color-scheme: dark)");
  const onSystem = () => {
    if (!sessionTheme && !savedTheme()) {
      apply(systemTheme());
      callback();
    }
  };
  const onStorage = (event: StorageEvent) => {
    if (event.key !== preferenceKey && event.key !== null) return;
    sessionTheme = null;
    apply(savedTheme() ?? systemTheme());
    callback();
  };
  media.addEventListener("change", onSystem);
  window.addEventListener("storage", onStorage);
  window.addEventListener("portfolio-theme", callback);
  return () => {
    media.removeEventListener("change", onSystem);
    window.removeEventListener("storage", onStorage);
    window.removeEventListener("portfolio-theme", callback);
  };
}

export default function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, snapshot, () => "dark");
  useEffect(() => {
    document
      .querySelectorAll('meta[name="theme-color"]')
      .forEach((meta) =>
        meta.setAttribute("content", theme === "light" ? "#f5f7f2" : "#0b0e0c"),
      );
  }, [theme]);
  const toggle = () => {
    const next: Theme = theme === "dark" ? "light" : "dark";
    sessionTheme = next;
    apply(next);
    try {
      localStorage.setItem(preferenceKey, next);
    } catch {
      /* Retain the session preference when storage is unavailable. */
    }
    window.dispatchEvent(new Event("portfolio-theme"));
  };
  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={toggle}
      aria-label="Light theme"
      aria-pressed={theme === "light"}
      title={
        theme === "light" ? "Switch to dark theme" : "Switch to light theme"
      }
    >
      {theme === "light" ? <Sun size={18} /> : <Moon size={18} />}
      <span className="sr-only">Toggle light and dark appearance</span>
    </button>
  );
}
