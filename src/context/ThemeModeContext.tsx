"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import type { ThemeTimeMode } from "@/data/products";

const STORAGE_KEY = "unskip_time_mode";

interface ThemeModeContextValue {
  timeMode: ThemeTimeMode;
  setTimeMode: (mode: ThemeTimeMode) => void;
}

const ThemeModeContext = createContext<ThemeModeContextValue>({
  timeMode: "morning",
  setTimeMode: () => {},
});

function isThemeTimeMode(value: string): value is ThemeTimeMode {
  return value === "morning" || value === "night" || value === "anytime";
}

export function ThemeModeProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [timeMode, setTimeModeState] = useState<ThemeTimeMode>("morning");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved && isThemeTimeMode(saved)) {
        setTimeModeState(saved);
        document.documentElement.setAttribute("data-time-mode", saved);
      } else {
        document.documentElement.setAttribute("data-time-mode", "morning");
      }
    } catch {
      document.documentElement.setAttribute("data-time-mode", "morning");
    }
  }, []);

  const setTimeMode = (nextMode: ThemeTimeMode) => {
    setTimeModeState(nextMode);
    document.documentElement.setAttribute("data-time-mode", nextMode);
    try {
      window.localStorage.setItem(STORAGE_KEY, nextMode);
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <ThemeModeContext.Provider value={{ timeMode, setTimeMode }}>
      {children}
    </ThemeModeContext.Provider>
  );
}

export function useThemeMode() {
  return useContext(ThemeModeContext);
}
