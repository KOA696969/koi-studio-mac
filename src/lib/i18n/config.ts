/** Locale configuration: Chinese is the default/primary language; 12 UI languages are supported */
export const LOCALES = [
  "zh",
  "zh-Hant",
  "en",
  "ja",
  "ko",
  "es",
  "pt",
  "fr",
  "de",
  "ru",
  "ar",
  "th",
  "vi",
] as const;
export type Locale = (typeof LOCALES)[number];

/** Default locale: Chinese first */
export const DEFAULT_LOCALE: Locale = "zh";

/** Labels shown in the language switcher (always written in the target language itself) */
export const LOCALE_LABELS: Record<Locale, string> = {
  zh: "中文",
  "zh-Hant": "繁體中文",
  en: "English",
  ja: "日本語",
  ko: "한국어",
  es: "Español",
  pt: "Português",
  fr: "Français",
  de: "Deutsch",
  ru: "Русский",
  ar: "العربية",
  th: "ไทย",
  vi: "Tiếng Việt",
};

/** Longer labels for menus that have room for the native name plus region */
export const LOCALE_FULL_LABELS: Record<Locale, string> = {
  zh: "中文（简体）",
  "zh-Hant": "中文（繁體）",
  en: "English (US)",
  ja: "日本語",
  ko: "한국어",
  es: "Español",
  pt: "Português (Brasil)",
  fr: "Français",
  de: "Deutsch",
  ru: "Русский",
  ar: "العربية",
  th: "ไทย",
  vi: "Tiếng Việt",
};

/** Locales written right-to-left */
export const RTL_LOCALES: readonly Locale[] = ["ar"];

/** BCP-47 tag used for <html lang="…"> */
export const LOCALE_HTML_LANG: Record<Locale, string> = {
  zh: "zh-CN",
  "zh-Hant": "zh-Hant",
  en: "en",
  ja: "ja",
  ko: "ko",
  es: "es",
  pt: "pt-BR",
  fr: "fr",
  de: "de",
  ru: "ru",
  ar: "ar",
  th: "th",
  vi: "vi",
};

export function isRtlLocale(locale: Locale): boolean {
  return RTL_LOCALES.includes(locale);
}

/** Bilingual message entries for a single namespace (one page/module) */
export interface NamespaceMessages {
  zh: Record<string, string>;
  en: Record<string, string>;
}

/** BCP-47 primary subtag → supported locale (region ignored on purpose) */
function matchLocale(tag: string): Locale | null {
  const lower = tag.toLowerCase().replace("_", "-");
  // Chinese variants: Traditional (TW/HK/MO/Hant) gets its own dictionary, everything else Simplified
  if (lower.startsWith("zh")) {
    if (/^zh-(tw|hk|mo|hant)/.test(lower)) return "zh-Hant";
    return "zh";
  }
  // Portuguese: Brazil and Portugal share one dictionary
  if (lower.startsWith("pt")) return "pt";
  const primary = lower.split("-")[0];
  const hit = LOCALES.find((l) => l === primary);
  return hit ?? null;
}

/**
 * Auto-detects the UI locale from the user's system/browser language.
 * Walks the preference list and returns the first supported language;
 * unmatched languages fall back to English (the international default).
 * Returns the default locale in environments without navigator (SSR).
 */
export function detectBrowserLocale(): Locale {
  if (typeof navigator === "undefined") return DEFAULT_LOCALE;
  const langs = (navigator.languages && navigator.languages.length
    ? navigator.languages
    : [navigator.language]) as string[];
  for (const l of langs) {
    if (!l) continue;
    const hit = matchLocale(l);
    if (hit) return hit;
  }
  return "en";
}