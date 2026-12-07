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

export function ThemeSwitcher({ labels, placement = "overlay" }: { labels: ThemeLabels; placement?: "overlay" | "inline" }) {
  const { theme, setTheme } = useTheme();
  const options: DropdownOption<ThemePreference>[] = [
    { value: "system", label: labels.system, icon: <Monitor /> },
    { value: "light", label: labels.light, icon: <Sun /> },
    { value: "dark", label: labels.dark, icon: <Moon /> },
  ];

  // The static HTML includes all three localized values. CSS exposes exactly
  // the value already applied to <html> by the bootstrap, even before hydration.
  // React's store remains the source of truth for selection and interactions.
  return (
    <Dropdown
      label={labels.theme}
      placement={placement}
      value={theme}
      options={options}
      onChange={setTheme}
      valueContent={
        <>
          {options.map((option) => (
            <span key={option.value} className="pda-theme-value" data-preference={option.value}>
              <span aria-hidden="true" className="pda-dropdown-icon">{option.icon}</span>
              <span className="pda-dropdown-value">{option.label}</span>
            </span>
          ))}
        </>
      }
    />
  );
}
