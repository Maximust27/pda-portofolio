"use client";

import { Monitor, Moon, Sun } from "lucide-react";
import { useTheme } from "@/components/providers/theme-provider";
import { Dropdown, type DropdownOption } from "@/components/ui/dropdown";
import type { ThemePreference } from "@/lib/theme";

type ThemeLabels = {
  theme: string;
  system: string;
  light: string;
  dark: string;
};

export function ThemeSwitcher({ labels }: { labels: ThemeLabels }) {
  const { theme, setTheme } = useTheme();
  const options: DropdownOption<ThemePreference>[] = [
    { value: "system", label: labels.system, icon: <Monitor /> },
    { value: "light", label: labels.light, icon: <Sun /> },
    { value: "dark", label: labels.dark, icon: <Moon /> },
  ];

  return <Dropdown label={labels.theme} value={theme} options={options} onChange={setTheme} />;
}
