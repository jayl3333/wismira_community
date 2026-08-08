import { createContext, useContext, useState, useCallback, type ReactNode } from "react";
import zh from "./zh";
import en from "./en";
import type { Translations } from "./zh";

export type Locale = "zh" | "en";

const translations: Record<Locale, Translations> = { zh, en };

interface I18nContextValue {
  locale: Locale;
  t: Translations;
  setLocale: (l: Locale) => void;
  toggleLocale: () => void;
}

const I18nContext = createContext<I18nContextValue>({
  locale: "zh",
  t: zh,
  setLocale: () => {},
  toggleLocale: () => {},
});

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>(() => {
    try {
      const stored = localStorage.getItem("wismira-locale");
      if (stored === "en" || stored === "zh") return stored;
    } catch { /* ignore */ }
    return "zh";
  });

  const toggleLocale = useCallback(() => {
    setLocale((prev) => {
      const next = prev === "zh" ? "en" : "zh";
      try { localStorage.setItem("wismira-locale", next); } catch { /* ignore */ }
      return next;
    });
  }, []);

  const handleSetLocale = useCallback((l: Locale) => {
    setLocale(l);
    try { localStorage.setItem("wismira-locale", l); } catch { /* ignore */ }
  }, []);

  return (
    <I18nContext.Provider value={{ locale, t: translations[locale], setLocale: handleSetLocale, toggleLocale }}>
      {children}
    </I18nContext.Provider>
  );
}

/** Hook to access i18n in any component. */
export function useI18n() {
  return useContext(I18nContext);
}
