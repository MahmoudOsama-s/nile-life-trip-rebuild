"use client";

import { useRef, useState } from "react";
import { supabase } from "../lib/supabase";

export default function AddBlogForm({ onAdded }: { onAdded: () => void }) {
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [category, setCategory] = useState("Giza");
  const [excerpt, setExcerpt] = useState("");
  const [content, setContent] = useState("");
  const [readTime, setReadTime] = useState("5 min read");
  const [tourSlug, setTourSlug] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [published, setPublished] = useState(true);
  const [seoTitle, setSeoTitle] = useState("");
  const [seoDescription, setSeoDescription] = useState("");
  const [message, setMessage] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setMessage("Saving...");
    let image = imageUrl;
    const file = fileInputRef.current?.files?.[0];
    if (file) {
      const fileName = `${Date.now()}-${file.name}`;
      const { error: uploadError } = await supabase.storage.from("tour-images").upload(fileName, file);
      if (uploadError) { setMessage(`Upload failed: ${uploadError.message}`); return; }
      const { data } = supabase.storage.from("tour-images").getPublicUrl(fileName);
      image = data.publicUrl;
    }
    const { error } = await supabase.from("blog_posts").insert({
      title,
      slug: slug || title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""),
      category,
      excerpt,
      content,
      image,
      read_time: readTime,
      tour_slug: tourSlug || null,
      published,
      seo_title: seoTitle || null,
      seo_description: seoDescription || null,
    });
    if (error) { setMessage(`Failed: ${error.message}`); return; }
    setMessage("Article added!");
    setTitle(""); setSlug(""); setExcerpt(""); setContent(""); setTourSlug(""); setImageUrl("");
    if (fileInputRef.current) fileInputRef.current.value = "";
    onAdded();
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3 rounded-3xl bg-white/80 p-6 shadow-lg backdrop-blur-md">
      <h3 className="text-xl font-bold text-nile">Add Article</h3>
      <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title" required className="w-full rounded-2xl border border-nile/20 bg-sand/50 p-3 focus:border-gold focus:outline-none" />
      <input value={slug} onChange={(e) => setSlug(e.target.value)} placeholder="Slug (optional, auto from title)" className="w-full rounded-2xl border border-nile/20 bg-sand/50 p-3 focus:border-gold focus:outline-none" />
      <div className="grid grid-cols-2 gap-3">
        <select value={category} onChange={(e) => setCategory(e.target.value)} className="rounded-2xl border border-nile/20 bg-sand/50 p-3 focus:border-gold focus:outline-none">
          <option>Giza</option><option>Cairo</option><option>Alexandria</option><option>Nile Cruise</option><option>Tips</option><option>Food</option>
        </select>
        <input value={readTime} onChange={(e) => setReadTime(e.target.value)} placeholder="Read time, e.g. 5 min read" className="rounded-2xl border border-nile/20 bg-sand/50 p-3 focus:border-gold focus:outline-none" />
      </div>
      <textarea value={excerpt} onChange={(e) => setExcerpt(e.target.value)} placeholder="Short excerpt" rows={2} required className="w-full rounded-2xl border border-nile/20 bg-sand/50 p-3 focus:border-gold focus:outline-none" />
      <textarea value={content} onChange={(e) => setContent(e.target.value)} placeholder="Article content (full text)" rows={5} className="w-full rounded-2xl border border-nile/20 bg-sand/50 p-3 focus:border-gold focus:outline-none" />
      <input value={tourSlug} onChange={(e) => setTourSlug(e.target.value)} placeholder="Related tour slug (optional, e.g. giza-day)" className="w-full rounded-2xl border border-nile/20 bg-sand/50 p-3 focus:border-gold focus:outline-none" />
      <input value={imageUrl} onChange={(e) => setImageUrl(e.target.value)} placeholder="Image URL (optional, or upload below)" className="w-full rounded-2xl border border-nile/20 bg-sand/50 p-3 focus:border-gold focus:outline-none" />
      <input type="file" accept="image/*" ref={fileInputRef} className="w-full rounded-2xl border border-nile/20 bg-sand/50 p-3 focus:border-gold focus:outline-none" />
      <input value={seoTitle} onChange={(e) => setSeoTitle(e.target.value)} placeholder="SEO title for Google (optional)" className="w-full rounded-2xl border border-nile/20 bg-sand/50 p-3 focus:border-gold focus:outline-none" />
      <textarea value={seoDescription} onChange={(e) => setSeoDescription(e.target.value)} placeholder="SEO description for Google (optional, 150 characters)" rows={2} className="w-full rounded-2xl border border-nile/20 bg-sand/50 p-3 focus:border-gold focus:outline-none" />
      <label className="flex items-center gap-2 font-bold text-nile">
        <input type="checkbox" checked={published} onChange={(e) => setPublished(e.target.checked)} /> Published
      </label>
      <button type="submit" className="rounded-full bg-gold px-6 py-3 font-bold text-nile">Add Article</button>
      {message && <p className="font-bold text-nile">{message}</p>}
    </form>
  );
}

