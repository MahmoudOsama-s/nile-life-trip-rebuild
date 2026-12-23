import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Locale routing (Next.js 16 proxy convention; middleware.ts is deprecated).
//
// English is unprefixed (/, /tours). Prefixed locales (/es, /fr/tours, /ru, /tr, /de) are
// rewritten to the unprefixed route so the browser URL keeps the prefix,
// while the `x-locale` request header tells server components which locale
// to render. A `locale` cookie remembers the visitor's last language.
//
// To add a language: add its code to PREFIXED_LOCALES here
// and in app/lib/i18n.ts, plus its dictionary there.
const PREFIXED_LOCALES = ["es", "fr", "ru", "tr", "de"];

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const first = pathname.split("/")[1];
  const locale = PREFIXED_LOCALES.includes(first) ? first : "en";

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-locale", locale);

  let response: NextResponse;
  if (locale === "en") {
    response = NextResponse.next({ request: { headers: requestHeaders } });
  } else {
    const url = request.nextUrl.clone();
    const rest = pathname.slice(locale.length + 1);
    url.pathname = rest === "" ? "/" : rest;
    response = NextResponse.rewrite(url, {
      request: { headers: requestHeaders },
    });
  }

  response.cookies.set("locale", locale, {
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
    sameSite: "lax",
  });
  return response;
}

export const config = {
  // Run on public pages only: skip admin, API routes, Next internals,
  // and any path with a file extension (images, sitemap.xml, robots.txt,
  // icon.svg, ...).
  matcher: ["/((?!admin|api|_next|.*\\..*).*)"],
};
