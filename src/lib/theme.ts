// Shared preference contract. CSS resolves "system" through prefers-color-scheme.
export const THEME_STORAGE_KEY = "pda-theme";
export const THEME_PREFERENCES = ["system", "light", "dark"] as const;
export type ThemePreference = (typeof THEME_PREFERENCES)[number];

export function normalizeTheme(value: unknown): ThemePreference {
  return value === "light" || value === "dark" ? value : "system";
}

// Fixed, application-owned script. No user-provided source or markup.
export const THEME_BOOTSTRAP = `(() => {
  let preference = "system";
  try {
    const stored = localStorage.getItem(${JSON.stringify(THEME_STORAGE_KEY)});
    if (stored === "light" || stored === "dark") preference = stored;
  } catch {}
  const root = document.documentElement;
  root.setAttribute("data-theme", preference);
  // Decorative entry, once per tab. Never delay actual page content or deep links.
  try {
    if (!location.hash && window.scrollY < 2 && !matchMedia("(prefers-reduced-motion: reduce)").matches && !sessionStorage.getItem("pda-entry-seen")) {
      sessionStorage.setItem("pda-entry-seen", "1");
      root.setAttribute("data-pda-entry", "play");
    }
  } catch {}
})();`;
