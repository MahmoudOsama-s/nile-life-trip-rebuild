"use client";

import { useState } from "react";
import { supabase } from "../lib/supabase";
import type { BlogPost } from "../lib/blog";

export default function EditBlogForm({ post, onSaved, onCancel }: { post: BlogPost; onSaved: () => void; onCancel: () => void }) {
  const [title, setTitle] = useState(post.title);
  const [category, setCategory] = useState(post.category);
  const [excerpt, setExcerpt] = useState(post.excerpt);
  const [content, setContent] = useState(post.content);
  const [readTime, setReadTime] = useState(post.read_time);
  const [tourSlug, setTourSlug] = useState(post.tour_slug ?? "");
  const [image, setImage] = useState(post.image);
  const [seoTitle, setSeoTitle] = useState<string>(post.seo_title ?? "");
  const [seoDescription, setSeoDescription] = useState<string>(post.seo_description ?? "");
  const [message, setMessage] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const { error } = await supabase.from("blog_posts").update({ title, category, excerpt, content, read_time: readTime, tour_slug: tourSlug || null, image, seo_title: seoTitle || null, seo_description: seoDescription || null }).eq("id", post.id);
    if (error) { setMessage(`Failed: ${error.message}`); return; }
    onSaved();
  }

  const input = "w-full rounded-2xl border border-nile/20 bg-sand/50 p-3 focus:border-gold focus:outline-none";
  return (
    <form onSubmit={handleSubmit} className="space-y-3 rounded-3xl bg-white/80 p-6 shadow-lg backdrop-blur-md">
      <h3 className="text-xl font-bold text-nile">Edit article: {post.title}</h3>
      <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title" required className={input} />
      <div className="grid grid-cols-2 gap-3">
        <select value={category} onChange={(e) => setCategory(e.target.value)} className={input}>
          <option>Giza</option><option>Cairo</option><option>Alexandria</option><option>Nile Cruise</option><option>Tips</option><option>Food</option>
        </select>
        <input value={readTime} onChange={(e) => setReadTime(e.target.value)} placeholder="Read time" className={input} />
      </div>
      <textarea value={excerpt} onChange={(e) => setExcerpt(e.target.value)} placeholder="Short excerpt" rows={2} required className={input} />
      <textarea value={content ?? ""} onChange={(e) => setContent(e.target.value)} placeholder="Article content" rows={5} className={input} />
      <input value={tourSlug} onChange={(e) => setTourSlug(e.target.value)} placeholder="Related tour slug (optional)" className={input} />
      <input value={image ?? ""} onChange={(e) => setImage(e.target.value)} placeholder="Image URL" className={input} />
      <input value={seoTitle} onChange={(e) => setSeoTitle(e.target.value)} placeholder="SEO title for Google (optional)" className={input} />
      <textarea value={seoDescription} onChange={(e) => setSeoDescription(e.target.value)} placeholder="SEO description for Google (optional)" rows={2} className={input} />
      <div className="flex flex-wrap gap-2">
        <button type="submit" className="rounded-full bg-gold px-6 py-3 font-bold text-nile">Save changes</button>
        <button type="button" onClick={onCancel} className="rounded-full bg-gray-200 px-6 py-3 font-bold text-gray-900">Cancel</button>
      </div>
      {message && <p className="font-bold text-nile">{message}</p>}
    </form>
  );
}
