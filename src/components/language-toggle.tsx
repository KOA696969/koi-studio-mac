"use client";

import { LuChevronDown, LuLanguages } from "react-icons/lu";
import { useLocale, useSetLocale } from "@/lib/i18n";
import {
  LOCALES,
  LOCALE_FULL_LABELS,
  LOCALE_LABELS,
  type Locale,
} from "@/lib/i18n/config";

/**
 * Language selector: 12 UI languages, picked from a compact dropdown.
 * The choice is persisted in the settings store (localStorage) and applies immediately.
 * Placed in the sidebar footer of every page.
 */
export function LanguageToggle({ className = "" }: { className?: string }) {
  const locale = useLocale();
  const setLocale = useSetLocale();

  return (
    <div
      className={`relative inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-xs font-medium text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors ${className}`}
      title={LOCALE_LABELS[locale]}
    >
      <LuLanguages className="w-3.5 h-3.5 shrink-0" />
      <select
        aria-label="Language"
        value={locale}
        onChange={(e) => setLocale(e.target.value as Locale)}
        className="cursor-pointer appearance-none bg-transparent pe-4 text-xs font-medium outline-none focus:outline-none"
        style={{ color: "inherit" }}
      >
        {LOCALES.map((l) => (
          <option key={l} value={l} className="bg-background text-foreground">
            {LOCALE_FULL_LABELS[l]}
          </option>
        ))}
      </select>
      <LuChevronDown className="pointer-events-none absolute end-1.5 w-3 h-3 opacity-70" />
    </div>
  );
}