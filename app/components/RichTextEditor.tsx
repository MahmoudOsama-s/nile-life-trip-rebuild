"use client";

import { useEffect, useRef, useState } from "react";
import RichText from "./RichText";
import { supabase } from "../lib/supabase";

type Post = { slug: string; title: string; category: string };

export default function RichTextEditor({ value, onChange, placeholder }: { value: string; onChange: (v: string) => void; placeholder?: string }) {
  const ref = useRef<HTMLTextAreaElement>(null);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [posts, setPosts] = useState<Post[]>([]);
  const [search, setSearch] = useState("");
  const selection = useRef({ start: 0, end: 0, text: "" });

  useEffect(() => {
    if (!pickerOpen || posts.length > 0) return;
    supabase.from("blog_posts").select("slug,title,category").order("created_at", { ascending: false })
      .then(({ data }) => setPosts((data as Post[]) ?? []));
  }, [pickerOpen, posts.length]);

  function wrap(before: string, after = before) {
    const el = ref.current; if (!el) return;
    const { selectionStart: s, selectionEnd: e } = el;
    const selected = value.slice(s, e) || "text";
    onChange(value.slice(0, s) + before + selected + after + value.slice(e));
    requestAnimationFrame(() => { el.focus(); el.setSelectionRange(s + before.length, s + before.length + selected.length); });
  }
  function openBlogPicker() {
    const el = ref.current; if (!el) return;
    selection.current = { start: el.selectionStart, end: el.selectionEnd, text: value.slice(el.selectionStart, el.selectionEnd) };
    setPickerOpen(true);
  }
  function pickPost(post: Post) {
    const { start, end, text } = selection.current;
    const label = text || post.title;
    onChange(value.slice(0, start) + `[${label}](/blog/${post.slug})` + value.slice(end));
    setPickerOpen(false); setSearch("");
    ref.current?.focus();
  }
  function addCustomLink() {
    const { start, end, text } = selection.current;
    const url = window.prompt("Link URL", "https://");
    if (!url) return;
    onChange(value.slice(0, start) + `[${text || "link"}](${url})` + value.slice(end));
    setPickerOpen(false);
    ref.current?.focus();
  }
  function addBullet() {
    const el = ref.current; if (!el) return;
    const s = el.selectionStart;
    onChange(value.slice(0, s) + "\n- " + value.slice(s));
    el.focus();
  }

  const btn = "rounded-full border border-nile/20 bg-white px-3 py-1 text-sm font-bold text-nile hover:bg-gold/30";
  const shown = posts.filter((p) => (p.title + " " + p.category).toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap gap-2">
        <button type="button" className={btn} onClick={() => wrap("**")}><b>B</b> Bold</button>
        <button type="button" className={btn} onClick={() => wrap("*")}><i>I</i> Italic</button>
        <button type="button" className={btn} onClick={openBlogPicker}>🔗 Link to blog</button>
        <button type="button" className={btn} onClick={addBullet}>• Bullet</button>
      </div>
      <textarea ref={ref} required rows={6} value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder ?? "Write the description. Select a place name, make it Bold, then link it to its blog article."} className="w-full rounded-2xl border border-nile/20 bg-sand/50 p-3 text-gray-900 focus:border-gold focus:outline-none" />
      <div className="rounded-2xl border border-dashed border-gold/60 bg-white/60 p-4">
        <p className="mb-2 text-xs font-bold tracking-widest text-gold">PREVIEW</p>
        <RichText text={value} className="leading-relaxed text-gray-700" />
      </div>

      {pickerOpen && (
        <div className="fixed inset-0 z-[70] flex items-start justify-center bg-nile/80 p-4 backdrop-blur-md" onClick={() => setPickerOpen(false)}>
          <div className="mt-16 w-full max-w-lg rounded-3xl bg-sand p-5 shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between gap-3">
              <h3 className="text-lg font-bold text-nile">Choose a blog article</h3>
              <button type="button" onClick={() => setPickerOpen(false)} className="flex h-9 w-9 items-center justify-center rounded-full bg-nile font-bold text-sand">✕</button>
            </div>
            {selection.current.text && <p className="mt-1 text-sm text-gray-600">Link text: <b className="text-nile">{selection.current.text}</b></p>}
            <input autoFocus value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search articles…" className="mt-3 w-full rounded-full border border-nile/20 bg-white px-5 py-3 text-nile focus:border-gold focus:outline-none" />
            <div className="mt-3 max-h-72 space-y-2 overflow-y-auto">
              {shown.map((p) => (
                <button key={p.slug} type="button" onClick={() => pickPost(p)} className="flex w-full items-center justify-between gap-3 rounded-2xl bg-white px-4 py-3 text-left font-bold text-nile shadow hover:bg-gold/20">
                  <span>{p.title}</span>
                  <span className="shrink-0 rounded-full bg-gold px-3 py-0.5 text-xs">{p.category}</span>
                </button>
              ))}
              {shown.length === 0 && <p className="p-3 text-center text-gray-600">No articles found. Add one from Dashboard → Blog first.</p>}
            </div>
            <button type="button" onClick={addCustomLink} className="mt-3 w-full rounded-full border border-nile/20 bg-white px-4 py-2 text-sm font-bold text-nile">Or paste a custom link…</button>
          </div>
        </div>
      )}
    </div>
  );
}
