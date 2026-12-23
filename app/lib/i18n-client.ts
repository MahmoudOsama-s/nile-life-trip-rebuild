"use client";

import { usePathname } from "next/navigation";
import { localeFromPathname, type Locale } from "./i18n";

// Client-side locale, derived from the URL prefix (/es/... -> "es").
export function useLocale(): Locale {
  return localeFromPathname(usePathname());
}
