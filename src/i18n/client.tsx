"use client";

import { createContext, useContext } from "react";
import { useRouter } from "next/navigation";
import { dictionaries, type Dict, type Locale } from "./dictionaries";

const LocaleContext = createContext<Locale>("en");

export function LocaleProvider({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  return <LocaleContext.Provider value={locale}>{children}</LocaleContext.Provider>;
}

export function useLocale(): Locale {
  return useContext(LocaleContext);
}

export function useDict(): Dict {
  return dictionaries[useLocale()];
}

export function LanguageToggle({ className = "" }: { className?: string }) {
  const locale = useLocale();
  const t = useDict();
  const router = useRouter();
  const next: Locale = locale === "en" ? "es" : "en";
  function switchLang() {
    document.cookie = `lang=${next}; path=/; max-age=${60 * 60 * 24 * 365}; samesite=lax`;
    router.refresh();
  }
  return (
    <button type="button" onClick={switchLang} className={className} aria-label={t.nav.switchAria} lang={next}>
      <span aria-hidden="true">🌐</span> {t.nav.switchTo}
    </button>
  );
}
