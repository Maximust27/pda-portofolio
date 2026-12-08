import Link from "next/link";
import { Globe } from "lucide-react";
import { LanguageDisclosure } from "./language-disclosure";
import { localeNames, routing, type Locale } from "@/i18n/routing";
import { localizedPath } from "@/i18n/paths";

export function LanguageSwitcher({ locale, label }: { locale: Locale; label: string }) {
  return (
    <LanguageDisclosure label={`${locale.toUpperCase()} — ${label} — ${localeNames[locale]}`} value={<><Globe aria-hidden="true" /><span>{locale.toUpperCase()}</span></>}>
      <nav aria-label={label}>
        <ul className="pda-language-list">
          {routing.locales.map(target => <li key={target}>
            <Link href={localizedPath(target)} hrefLang={target} lang={target} aria-current={locale === target ? "page" : undefined}
              prefetch={false} className="pda-language-link squircle type-control pda-transition" data-shape="control">{localeNames[target]}</Link>
          </li>)}
        </ul>
      </nav>
    </LanguageDisclosure>
  );
}
