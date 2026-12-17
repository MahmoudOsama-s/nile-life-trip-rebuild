"use client";

import { useRef } from "react";
import RichText from "./RichText";

export default function RichTextEditor({ value, onChange, placeholder }: { value: string; onChange: (v: string) => void; placeholder?: string }) {
  const ref = useRef<HTMLTextAreaElement>(null);

  function wrap(before: string, after = before) {
    const el = ref.current; if (!el) return;
    const { selectionStart: s, selectionEnd: e } = el;
    const selected = value.slice(s, e) || "text";
    onChange(value.slice(0, s) + before + selected + after + value.slice(e));
    requestAnimationFrame(() => { el.focus(); el.setSelectionRange(s + before.length, s + before.length + selected.length); });
  }
  function addLink() {
    const el = ref.current; if (!el) return;
    const { selectionStart: s, selectionEnd: e } = el;
    const selected = value.slice(s, e) || "place name";
    const url = window.prompt("Link URL (for a blog article use /blog/article-slug)", "/blog/");
    if (!url) return;
    onChange(value.slice(0, s) + `[${selected}](${url})` + value.slice(e));
    el.focus();
  }
  function addBullet() {
    const el = ref.current; if (!el) return;
    const s = el.selectionStart;
    onChange(value.slice(0, s) + "\n- " + value.slice(s));
    el.focus();
  }

  const btn = "rounded-full border border-nile/20 bg-white px-3 py-1 text-sm font-bold text-nile hover:bg-gold/30";
  return (
    <div className="space-y-2">
      <div className="flex flex-wrap gap-2">
        <button type="button" className={btn} onClick={() => wrap("**")}><b>B</b> Bold</button>
        <button type="button" className={btn} onClick={() => wrap("*")}><i>I</i> Italic</button>
        <button type="button" className={btn} onClick={addLink}>🔗 Link (blog)</button>
        <button type="button" className={btn} onClick={addBullet}>• Bullet</button>
      </div>
      <textarea ref={ref} required rows={6} value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder ?? "Write the description. Select a place name, make it Bold, then add its blog link."} className="w-full rounded-2xl border border-nile/20 bg-sand/50 p-3 text-gray-900 focus:border-gold focus:outline-none" />
      <div className="rounded-2xl border border-dashed border-gold/60 bg-white/60 p-4">
        <p className="mb-2 text-xs font-bold tracking-widest text-gold">PREVIEW</p>
        <RichText text={value} className="leading-relaxed text-gray-700" />
      </div>
    </div>
  );
}
