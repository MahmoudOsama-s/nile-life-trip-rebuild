"use client";

import Link from "next/link";
import { localePath, t } from "./lib/i18n";
import { useLocale } from "./lib/i18n-client";

export default function NotFound() {
  const locale = useLocale();
  return (
    <main className="space-y-4 p-6 pt-32 text-center">
      <h1 className="text-3xl font-bold text-nile">{t(locale, "notFound.title")}</h1>
      <p className="text-gray-600">{t(locale, "notFound.text")}</p>
      <Link
        href={localePath(locale, "/")}
        className="inline-block rounded-full bg-gold px-6 py-2 font-bold text-nile"
      >
        {t(locale, "notFound.backHome")}
      </Link>
    </main>
  );
}
