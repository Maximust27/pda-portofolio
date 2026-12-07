import Link from "next/link";
import { localeNames, routing, type Locale } from "@/i18n/routing";
import { localizedPath, type LocalizedPath } from "@/i18n/paths";

export function LanguageSwitcher({ locale, path, label }: {
  locale: Locale;
  path: LocalizedPath;
  label: string;
}) {
  return (
    <nav aria-label={label} className="pda-stack" data-gap="tight">
      <span className="type-label">{label}</span>
      <ul className="pda-cluster pda-language-list" data-gap="tight">
        {routing.locales.map((target) => (
          <li key={target}>
            <Link
              href={localizedPath(target, path)}
              hrefLang={target}
              lang={target}
              aria-label={localeNames[target]}
              aria-current={locale === target ? "page" : undefined}
              prefetch={false}
              className="pda-language-link squircle type-control pda-transition"
              data-shape="control"
            >
              {target.toUpperCase()}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
