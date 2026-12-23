"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "../lib/supabase";
import { localePath, placeName, t } from "../lib/i18n";
import { toursEs, blogsEs, toursFr, blogsFr, toursRu, blogsRu, toursTr, blogsTr, toursDe, blogsDe } from "../lib/content-es";
import { useLocale } from "../lib/i18n-client";

type Result = { label: string; href: string; kind: string };

export default function SearchOverlay({ open, onClose }: { open: boolean; onClose: () => void }) {
  const locale = useLocale();
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Result[]>([]);

  useEffect(() => {
    if (!open || query.trim().length < 2) { setResults([]); return; }
    const t = setTimeout(async () => {
      const q = `%${query.trim()}%`;
      const [{ data: tours }, { data: posts }] = await Promise.all([
        supabase.from("tours").select("slug,title,city").or(`title.ilike.${q},city.ilike.${q}`).limit(5),
        supabase.from("blog_posts").select("slug,title,category").eq("published", true).ilike("title", q).limit(5),
      ]);
      const needle = query.trim().toLocaleLowerCase(locale === "tr" ? "tr-TR" : undefined);
      const localTours = locale === "es" ? toursEs : locale === "fr" ? toursFr : locale === "ru" ? toursRu : locale === "tr" ? toursTr : locale === "de" ? toursDe : null;
      const localBlogs = locale === "es" ? blogsEs : locale === "fr" ? blogsFr : locale === "ru" ? blogsRu : locale === "tr" ? blogsTr : locale === "de" ? blogsDe : null;
      const esTours = localTours
        ? Object.entries(localTours).filter(([, v]) => v.title.toLocaleLowerCase(locale === "tr" ? "tr-TR" : undefined).includes(needle)).slice(0, 5)
            .map(([slug, v]) => ({ label: v.title, href: `/tours/${slug}`, kind: "tour" }))
        : [];
      const esPosts = localBlogs
        ? Object.entries(localBlogs).filter(([, v]) => v.title.toLocaleLowerCase(locale === "tr" ? "tr-TR" : undefined).includes(needle)).slice(0, 5)
            .map(([slug, v]) => ({ label: v.title, href: `/blog/${slug}`, kind: "blog" }))
        : [];
      const seen = new Set([...esTours, ...esPosts].map((r) => r.href));
      setResults([
        ...esTours,
        ...(tours ?? []).filter((t) => !seen.has(`/tours/${t.slug}`)).map((t) => ({
          label: localTours?.[t.slug] ? localTours[t.slug].title : `${t.title} — ${placeName(locale, t.city)}`,
          href: `/tours/${t.slug}`, kind: "tour",
        })),
        ...esPosts,
        ...(posts ?? []).filter((p) => !seen.has(`/blog/${p.slug}`)).map((p) => ({
          label: localBlogs?.[p.slug] ? localBlogs[p.slug].title : p.title,
          href: `/blog/${p.slug}`, kind: "blog",
        })),
      ].slice(0, 10));
    }, 300);
    return () => clearTimeout(t);
  }, [query, open, locale]);

  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[60] bg-nile/80 p-4 backdrop-blur-md" onClick={onClose}>
      <div className="mx-auto mt-20 max-w-xl rounded-3xl bg-sand p-5 shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center gap-3">
          <span className="text-2xl">🔍</span>
          <input autoFocus value={query} onChange={(e) => setQuery(e.target.value)} placeholder={t(locale, "search.placeholder")} className="w-full rounded-full border border-nile/20 bg-white px-5 py-3 text-nile focus:border-gold focus:outline-none" />
          <button onClick={onClose} aria-label={t(locale, "search.close")} className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-nile font-bold text-sand">✕</button>
        </div>
        <div className="mt-4 space-y-2">
          {results.map((r) => (
            <Link key={r.href} href={localePath(locale, r.href)} onClick={onClose} className="flex items-center justify-between rounded-2xl bg-white px-4 py-3 font-bold text-nile shadow hover:bg-gold/20">
              <span>{r.label}</span><span className="rounded-full bg-gold px-3 py-0.5 text-xs text-nile">{t(locale, r.kind === "tour" ? "search.tour" : "search.blog")}</span>
            </Link>
          ))}
          {query.trim().length >= 2 && results.length === 0 && <p className="p-3 text-center text-gray-600">{t(locale, "search.noResults", { query })}</p>}
          {query.trim().length < 2 && <p className="p-3 text-center text-gray-600">{t(locale, "search.typeMore")}</p>}
        </div>
      </div>
    </div>
  );
}
