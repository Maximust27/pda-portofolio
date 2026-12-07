import Link from "next/link";
import { Globe } from "lucide-react";
import { LanguageDisclosure } from "./language-disclosure";
import { localeNames, routing, type Locale } from "@/i18n/routing";
import { localizedPath, type LocalizedPath } from "@/i18n/paths";

export function LanguageSwitcher({ locale, path, label, localePaths, fallbackLabel, disclosure = false }: {
  locale: Locale;
  path: LocalizedPath;
  label: string;
  localePaths?: Partial<Record<Locale, LocalizedPath>>;
  fallbackLabel?: string;
  disclosure?: boolean;
}) {
  const links = (
    <nav aria-label={label} className="pda-stack" data-gap="tight">
      {!disclosure && <span className="type-label">{label}</span>}
      <ul className="pda-cluster pda-language-list" data-gap="tight">
        {routing.locales.map((target) => (
          <li key={target}>
            <Link
              href={localizedPath(target, localePaths?.[target] ?? path)}
              hrefLang={target}
              lang={target}
              aria-label={localePaths?.[target] && localePaths[target] !== path ? `${localeNames[target]} — ${fallbackLabel ?? ""}` : localeNames[target]}
              aria-current={locale === target ? "page" : undefined}
              prefetch={false}
              className="pda-language-link squircle type-control pda-transition"
              data-shape="control"
            >
              {disclosure ? localeNames[target] : target.toUpperCase()}{localePaths?.[target] && localePaths[target] !== path && <span aria-hidden="true"> ↗</span>}
            </Link>
          </li>
        ))}
      </ul>
      {localePaths && routing.locales.some((target) => localePaths[target] && localePaths[target] !== path) && <p className="type-caption text-secondary-text">{fallbackLabel}</p>}
    </nav>
  );
  return disclosure ? <LanguageDisclosure label={`${label} — ${localeNames[locale]}`} value={<><Globe aria-hidden="true" /><span>{locale.toUpperCase()}</span></>}>{links}</LanguageDisclosure> : links;
}
