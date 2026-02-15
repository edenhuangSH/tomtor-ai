"use client";

import { createContext, useContext, useState, useEffect, useCallback, ReactNode } from "react";
import en, { type Translations } from "./en";
import zh from "./zh";

export type Locale = "en" | "zh";

const STORAGE_KEY = "tomtor_language";

const translations: Record<Locale, Translations> = { en, zh };

interface I18nContextType {
  locale: Locale;
  t: Translations;
  setLocale: (locale: Locale) => void;
}

const I18nContext = createContext<I18nContextType>({
  locale: "en",
  t: en,
  setLocale: () => {},
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("en");

  useEffect(() => {
    // Load saved language preference
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "en" || saved === "zh") {
        setLocaleState(saved);
      }
    } catch {
      // Ignore localStorage errors
    }
  }, []);

  const setLocale = useCallback((newLocale: Locale) => {
    setLocaleState(newLocale);
    try {
      localStorage.setItem(STORAGE_KEY, newLocale);
    } catch {
      // Ignore localStorage errors
    }
    // Update html lang attribute
    if (typeof document !== "undefined") {
      document.documentElement.lang = newLocale === "zh" ? "zh-CN" : "en";
    }
  }, []);

  return (
    <I18nContext.Provider
      value={{
        locale,
        t: translations[locale],
        setLocale,
      }}
    >
      {children}
    </I18nContext.Provider>
  );
}

export function useTranslation() {
  return useContext(I18nContext);
}

/**
 * Simple template interpolation: replaces {key} with values
 * e.g. tpl("Hello, {name}!", { name: "Tomi" }) => "Hello, Tomi!"
 */
export function tpl(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (_, key) => String(values[key] ?? `{${key}}`));
}
