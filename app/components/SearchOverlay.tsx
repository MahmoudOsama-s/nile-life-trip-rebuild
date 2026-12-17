"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "../lib/supabase";

type Result = { label: string; href: string; kind: string };

export default function SearchOverlay({ open, onClose }: { open: boolean; onClose: () => void }) {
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
      setResults([
        ...(tours ?? []).map((t) => ({ label: `${t.title} — ${t.city}`, href: `/tours/${t.slug}`, kind: "Tour" })),
        ...(posts ?? []).map((p) => ({ label: p.title, href: `/blog/${p.slug}`, kind: "Blog" })),
      ]);
    }, 300);
    return () => clearTimeout(t);
  }, [query, open]);

  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[60] bg-nile/80 p-4 backdrop-blur-md" onClick={onClose}>
      <div className="mx-auto mt-20 max-w-xl rounded-3xl bg-sand p-5 shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center gap-3">
          <span className="text-2xl">🔍</span>
          <input autoFocus value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search tours and stories…" className="w-full rounded-full border border-nile/20 bg-white px-5 py-3 text-nile focus:border-gold focus:outline-none" />
          <button onClick={onClose} aria-label="Close search" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-nile font-bold text-sand">✕</button>
        </div>
        <div className="mt-4 space-y-2">
          {results.map((r) => (
            <Link key={r.href} href={r.href} onClick={onClose} className="flex items-center justify-between rounded-2xl bg-white px-4 py-3 font-bold text-nile shadow hover:bg-gold/20">
              <span>{r.label}</span><span className="rounded-full bg-gold px-3 py-0.5 text-xs text-nile">{r.kind}</span>
            </Link>
          ))}
          {query.trim().length >= 2 && results.length === 0 && <p className="p-3 text-center text-gray-600">No results for “{query}” yet.</p>}
          {query.trim().length < 2 && <p className="p-3 text-center text-gray-600">Type at least 2 letters — try “Giza” or “Nile”.</p>}
        </div>
      </div>
    </div>
  );
}
