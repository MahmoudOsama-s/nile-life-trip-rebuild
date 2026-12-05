"use client";

import { useState } from "react";
import { supabase } from "../lib/supabase";
import type { BlogPost } from "../lib/blog";

export default function AdminBlogList({ posts, onChanged, onEdit }: { posts: BlogPost[]; onChanged: () => void; onEdit: (post: BlogPost) => void }) {
  const [message, setMessage] = useState("");
  async function togglePublish(post: BlogPost) {
    const { error } = await supabase.from("blog_posts").update({ published: !post.published }).eq("id", post.id);
    if (error) { setMessage(`Failed: ${error.message}`); return; }
    onChanged();
  }
  async function deletePost(id: number) {
    if (!confirm("Delete this article?")) return;
    const { error } = await supabase.from("blog_posts").delete().eq("id", id);
    if (error) { setMessage(`Failed: ${error.message}`); return; }
    onChanged();
  }
  return (
    <div className="space-y-3 rounded-3xl bg-white/80 p-6 shadow-lg backdrop-blur-md">
      <h3 className="text-xl font-bold text-nile">Articles ({posts.length})</h3>
      {message && <p className="font-bold text-nile">{message}</p>}
      {posts.length === 0 && <p className="text-gray-600">No articles yet.</p>}
      <ul className="space-y-3">
        {posts.map((post) => (
          <li key={post.id} className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-nile/10 p-4">
            <div className="min-w-0">
              <p className="font-bold text-nile">{post.title}</p>
              <p className="text-sm text-gray-600">{post.category} • {post.read_time} • {post.published ? "Published" : "Draft"}</p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button onClick={() => onEdit(post)} className="shrink-0 rounded-full bg-gold px-4 py-2 text-sm font-bold text-nile">Edit</button>
              <button onClick={() => togglePublish(post)} className="shrink-0 rounded-full bg-nile px-4 py-2 text-sm font-bold text-sand">{post.published ? "Unpublish" : "Publish"}</button>
              <button onClick={() => deletePost(post.id)} className="shrink-0 rounded-full bg-red-600 px-4 py-2 text-sm font-bold text-white">Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
