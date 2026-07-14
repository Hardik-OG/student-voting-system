import { useEffect, type ReactNode } from "react";
import { useLiveQuery } from "dexie-react-hooks";
import { db } from "@/platform/database/database";
import { DEFAULT_SETTINGS_ID } from "@/platform/database/entities";

interface ThemeProviderProps {
  readonly children: ReactNode;
}

export function ThemeProvider({ children }: ThemeProviderProps) {
  const settings = useLiveQuery(
    () => db.userSettings.get(DEFAULT_SETTINGS_ID),
    []
  );

  useEffect(() => {
    if (!settings) {
      return;
    }

    const root = document.documentElement;
    const systemDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const effectiveTheme =
      settings.theme === "system"
        ? systemDark
          ? "dark"
          : "light"
        : settings.theme;

    root.dataset.theme = effectiveTheme;
    root.dataset.surface = settings.surface;
    root.dataset.density = settings.compactMode ? "compact" : "comfortable";
    root.classList.toggle("reduce-motion", settings.reducedMotion);
    root.classList.toggle("high-contrast", settings.highContrast);
  }, [settings]);

  return children;
}

