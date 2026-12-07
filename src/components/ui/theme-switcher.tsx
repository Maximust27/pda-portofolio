"use client";

import { useId, useSyncExternalStore } from "react";
import { useTheme } from "next-themes";

const subscribe = () => () => {};
const clientSnapshot = () => true;
const serverSnapshot = () => false;

type ThemeLabels = {
  theme: string;
  system: string;
  light: string;
  dark: string;
};

export function ThemeSwitcher({ labels }: { labels: ThemeLabels }) {
  const id = useId();
  const mounted = useSyncExternalStore(subscribe, clientSnapshot, serverSnapshot);
  const { theme, setTheme } = useTheme();
  const preference = mounted && (theme === "light" || theme === "dark") ? theme : "system";

  return (
    <div className="pda-stack" data-gap="tight">
      <label className="type-label" htmlFor={id}>{labels.theme}</label>
      <select
        id={id}
        className="pda-select squircle type-control pda-transition"
        data-shape="control"
        disabled={!mounted}
        value={preference}
        onChange={(event) => setTheme(event.currentTarget.value)}
      >
        <option value="system">{labels.system}</option>
        <option value="light">{labels.light}</option>
        <option value="dark">{labels.dark}</option>
      </select>
    </div>
  );
}
