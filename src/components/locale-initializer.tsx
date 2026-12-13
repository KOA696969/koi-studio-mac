"use client";

import { useEffect } from "react";
import { useSettingsStore } from "@/lib/stores/settings-store";
import { useLocale } from "@/lib/i18n";
import {
  detectBrowserLocale,
  isRtlLocale,
  LOCALE_HTML_LANG,
} from "@/lib/i18n/config";

/**
 * Locale initializer (mounted in the root layout, renders nothing):
 * 1) On first load, auto-detect the UI language from the user's system/browser settings
 *    (only when the user has not manually switched, i.e. localeSource === "auto");
 * 2) Keep <html lang> and text direction in sync with the current UI language.
 */
export function LocaleInitializer() {
  const locale = useLocale();

  // auto-detect from system language (do not override if the user has manually selected)
  useEffect(() => {
    const { localeSource, applyAutoLocale } = useSettingsStore.getState();
    // only follow system language when the user has not manually chosen (auto, or field absent in older persisted state)
    if (localeSource !== "user") {
      applyAutoLocale(detectBrowserLocale());
    }
  }, []);

  // sync <html lang> and dir (Arabic is right-to-left)
  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.lang = LOCALE_HTML_LANG[locale] ?? "en";
      document.documentElement.dir = isRtlLocale(locale) ? "rtl" : "ltr";
    }
  }, [locale]);

  return null;
}