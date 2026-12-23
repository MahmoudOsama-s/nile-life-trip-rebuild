import { headers } from "next/headers";
import { DEFAULT_LOCALE, isLocale, type Locale } from "./i18n";

// Server-side locale, set by proxy.ts from the URL prefix (/es/... -> "es",
// unprefixed -> "en"). Falls back to English outside proxied routes.
export async function getLocale(): Promise<Locale> {
  const value = (await headers()).get("x-locale");
  return isLocale(value) ? value : DEFAULT_LOCALE;
}
