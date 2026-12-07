"use client";

import { useServerInsertedHTML } from "next/navigation";
import { useLayoutEffect, useRef, useSyncExternalStore, type ReactNode } from "react";
import { normalizeTheme, THEME_BOOTSTRAP, THEME_STORAGE_KEY, type ThemePreference } from "@/lib/theme";

// Browser-only cache, preserving the current choice even when storage is unavailable.
// Never initialize browser state during server rendering.
let currentPreference: ThemePreference | undefined;
const listeners = new Set<() => void>();

function readPreference(): ThemePreference {
  if (typeof document === "undefined") return "system";
  if (currentPreference !== undefined) return currentPreference;
  try {
    return normalizeTheme(window.localStorage.getItem(THEME_STORAGE_KEY));
  } catch {
    return "system";
  }
}

function applyPreference(preference: ThemePreference) {
  document.documentElement.setAttribute("data-theme", preference);
}

function publishPreference(preference: ThemePreference) {
  currentPreference = preference;
  applyPreference(preference);
  listeners.forEach((listener) => listener());
}

function setTheme(preference: ThemePreference) {
  const next = normalizeTheme(preference);
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, next);
  } catch {
    // Storage may be blocked. In-session theme changes still work.
  }
  publishPreference(next);
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => { listeners.delete(listener); };
}

function serverSnapshot(): ThemePreference {
  // Static HTML cannot read localStorage. Keep hydration deterministic.
  // The theme trigger's CSS follows the root preference set by the bootstrap,
  // so this fallback does not cause a visible incorrect label.
  return "system";
}

export function useTheme() {
  const theme = useSyncExternalStore(subscribe, readPreference, serverSnapshot);
  return { theme, setTheme };
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const inserted = useRef(false);

  // Insert bootstrap into initial server HTML, not the hydrated React tree.
  // On locale navigation/client remount, no script element is rendered.
  useServerInsertedHTML(() => {
    if (inserted.current) return null;
    inserted.current = true;
    return <script id="pda-theme-bootstrap" dangerouslySetInnerHTML={{ __html: THEME_BOOTSTRAP }} />;
  });

  useLayoutEffect(() => {
    applyPreference(readPreference());

    function onStorage(event: StorageEvent) {
      if (event.key !== THEME_STORAGE_KEY && event.key !== null) return;
      // Ignore sessionStorage and unrelated storage areas.
      try {
        if (event.storageArea !== window.localStorage) return;
      } catch {
        return;
      }
      publishPreference(normalizeTheme(event.newValue));
    }

    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  return <>{children}</>;
}
