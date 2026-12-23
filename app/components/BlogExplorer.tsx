"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { BlogPost } from "../lib/blog";
import { localePath, readTime, t } from "../lib/i18n";
import { useLocale } from "../lib/i18n-client";

export default function BlogExplorer({ posts }: { posts: BlogPost[] }) {
  const locale = useLocale();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const categories = ["All", ...Array.from(new Set(posts.map((p) => p.category)))];
  const filtered = useMemo(() => posts.filter((p) =>
    (category === "All" || p.category === category) &&
    (p.title + " " + p.excerpt).toLocaleLowerCase(locale === "tr" ? "tr-TR" : undefined).includes(query.toLocaleLowerCase(locale === "tr" ? "tr-TR" : undefined))
  ), [posts, query, category, locale]);
  const featured = filtered[0];
  const rest = filtered.slice(1);

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-3 rounded-3xl border border-white/40 bg-white/70 p-4 shadow-lg backdrop-blur-md md:flex-row md:items-center">
        <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder={t(locale, "blog.searchPlaceholder")} className="w-full rounded-full border border-nile/20 bg-sand/60 px-5 py-3 text-nile focus:border-gold focus:outline-none md:max-w-xs" />
        <div className="flex flex-wrap gap-2">
          {categories.map((c) => (
            <button key={c} onClick={() => setCategory(c)} className={`rounded-full px-4 py-2 text-sm font-bold ${category === c ? "bg-nile text-sand" : "border border-nile/20 bg-white/70 text-nile"}`}>{c === "All" ? t(locale, "blog.all") : c}</button>
          ))}
        </div>
      </div>

      {filtered.length === 0 && <p className="rounded-3xl border border-white/40 bg-white/70 p-8 text-center text-gray-600 shadow-lg">{t(locale, "blog.noMatch")}</p>}

      {featured && (
        <Link href={localePath(locale, `/blog/${featured.slug}`)} className="group grid overflow-hidden rounded-3xl border border-white/40 bg-white/70 shadow-xl backdrop-blur-md transition hover:-translate-y-1 md:grid-cols-2">
          <div className="relative h-64 md:h-full md:min-h-[340px]">
            {featured.image && <Image src={featured.image} alt={featured.title} fill className="object-cover transition duration-500 group-hover:scale-105" />}
            <span className="absolute left-3 top-3 max-w-[calc(100%-1.5rem)] truncate rounded-full bg-gold px-3 py-1 text-xs font-bold text-nile sm:left-4 sm:top-4">{t(locale, "blog.featured")} • {featured.category}</span>
          </div>
          <div className="space-y-3 p-6 md:p-8">
            <p className="text-xs break-words text-sm font-bold tracking-wide text-gold sm:text-base sm:tracking-widest">{t(locale, "blog.latestStory")} • {readTime(locale, featured.read_time)}</p>
            <h2 className="text-3xl font-bold leading-snug text-nile">{featured.title}</h2>
            <p className="text-gray-600">{featured.excerpt}</p>
            <span className="inline-block rounded-full bg-nile px-5 py-2 text-sm font-bold text-sand">{t(locale, "blog.readStory")}</span>
          </div>
        </Link>
      )}

      <div className="grid gap-6 md:grid-cols-3">
        {rest.map((post) => (
          <Link key={post.slug} href={localePath(locale, `/blog/${post.slug}`)} className="group relative block h-[360px] overflow-hidden rounded-3xl shadow-xl transition duration-300 hover:-translate-y-2 hover:shadow-2xl">
            {post.image && <Image src={post.image} alt={post.title} fill className="object-cover transition duration-500 group-hover:scale-110" />}
            <div className="absolute inset-0 bg-gradient-to-t from-nile/95 via-nile/30 to-transparent" />
            <span className="absolute left-3 top-3 max-w-[calc(100%-1.5rem)] truncate rounded-full bg-gold px-3 py-1 text-xs font-bold text-nile sm:left-4 sm:top-4">{post.category}</span>
            <div className="absolute inset-x-0 bottom-0 p-5">
              <div className="rounded-2xl border border-white/30 bg-white/15 p-4 backdrop-blur-md">
                <h3 className="text-lg font-bold leading-snug text-white">{post.title}</h3>
                <p className="mt-1 text-sm text-white/85">{readTime(locale, post.read_time)}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
