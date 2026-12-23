"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import {
  LOCALES,
  LOCALE_NAMES,
  localeFromPathname,
  localePath,
  stripLocale,
  t,
} from "../lib/i18n";

// Globe dropdown in the header. Switching keeps the same page: it only
// adds/removes the locale prefix on the current path. Plain <a> full
// navigation (not next/link) so the new locale always gets a fresh server
// render — client-side navigation can serve cached RSC/props from the
// previous locale (Spanish tour content showing on the French page).
export default function LanguageSwitcher({
  variant = "desktop",
  onNavigate,
}: {
  variant?: "desktop" | "mobile";
  onNavigate?: () => void;
}) {
  const pathname = usePathname() ?? "/";
  const locale = localeFromPathname(pathname);
  const basePath = stripLocale(pathname);
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    function onClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  if (variant === "mobile") {
    return (
      <div className="px-4 py-3">
        <p className="mb-2 text-sm font-bold text-sand/70">🌐 {t(locale, "nav.language")}</p>
        <div className="flex flex-wrap gap-2">
          {LOCALES.map((code) => (
            <a
              key={code}
              href={localePath(code, basePath)}
              onClick={onNavigate}
              aria-current={code === locale ? "true" : undefined}
              className={`rounded-full px-4 py-2 font-bold ${
                code === locale
                  ? "bg-gold text-nile"
                  : "border border-white/40 bg-white/15 text-sand hover:text-gold"
              }`}
            >
              {LOCALE_NAMES[code]}
            </a>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen(!open)}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={t(locale, "nav.language")}
        className="flex h-10 shrink-0 items-center gap-1 rounded-full border border-white/30 bg-nile/60 px-2.5 sm:h-11 sm:gap-1.5 sm:px-3 font-bold backdrop-blur-md hover:text-gold"
      >
        <span aria-hidden="true">🌐</span>
        <span className="hidden xl:inline">{LOCALE_NAMES[locale]}</span>
        <span className="uppercase xl:hidden">{locale}</span>
        <span aria-hidden="true" className="text-xs">▾</span>
      </button>
      {open && (
        <div
          role="menu"
          className="absolute right-0 top-full z-50 mt-2 min-w-40 overflow-hidden rounded-2xl border border-white/10 bg-nile/95 shadow-xl backdrop-blur-md"
        >
          {LOCALES.map((code) => (
            <a
              key={code}
              href={localePath(code, basePath)}
              onClick={() => setOpen(false)}
              role="menuitem"
              aria-current={code === locale ? "true" : undefined}
              className={`flex items-center justify-between px-4 py-3 font-bold hover:bg-white/10 hover:text-gold ${
                code === locale ? "text-gold" : "text-sand"
              }`}
            >
              {LOCALE_NAMES[code]}
              {code === locale && <span aria-hidden="true">✓</span>}
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
