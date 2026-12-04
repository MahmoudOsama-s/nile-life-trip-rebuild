"use client";

import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

type Slide = { id: number; title: string | null; subtitle: string | null; image: string | null; sort_order: number; active: boolean };

export default function AdminSlidesManager() {
  const [slides, setSlides] = useState<Slide[]>([]);
  const [title, setTitle] = useState("");
  const [subtitle, setSubtitle] = useState("");
  const [image, setImage] = useState("");

  async function load() {
    const { data } = await supabase.from("hero_slides").select("*").order("sort_order");
    setSlides(data ?? []);
  }
  useEffect(() => { load(); }, []);

  async function addSlide(e: React.FormEvent) {
    e.preventDefault();
    const { error } = await supabase.from("hero_slides").insert({ title, subtitle, image, sort_order: slides.length, active: true });
    if (error) { alert(error.message); return; }
    setTitle(""); setSubtitle(""); setImage(""); load();
  }
  async function toggleSlide(slide: Slide) {
    await supabase.from("hero_slides").update({ active: !slide.active }).eq("id", slide.id);
    load();
  }
  async function deleteSlide(id: number) {
    await supabase.from("hero_slides").delete().eq("id", id);
    load();
  }
  async function move(id: number, dir: number) {
    const i = slides.findIndex((s) => s.id === id);
    const j = i + dir;
    if (j < 0 || j >= slides.length) return;
    await supabase.from("hero_slides").update({ sort_order: slides[j].sort_order }).eq("id", id);
    await supabase.from("hero_slides").update({ sort_order: slides[i].sort_order }).eq("id", slides[j].id);
    load();
  }

  return (
    <section className="space-y-4 rounded-3xl border border-white/40 bg-white/70 p-6 shadow-lg backdrop-blur-md">
      <h2 className="text-xl font-bold text-nile">Hero Slides</h2>
      <form onSubmit={addSlide} className="flex flex-wrap gap-2">
        <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title" required className="rounded-full border px-4 py-2" />
        <input value={subtitle} onChange={(e) => setSubtitle(e.target.value)} placeholder="Subtitle" className="rounded-full border px-4 py-2" />
        <input value={image} onChange={(e) => setImage(e.target.value)} placeholder="Image e.g. /giza-pyramids.jpg" required className="rounded-full border px-4 py-2" />
        <button className="rounded-full bg-nile px-4 py-2 font-bold text-sand">Add Slide</button>
      </form>
      <ul className="space-y-2">
        {slides.map((s) => (
          <li key={s.id} className="flex flex-wrap items-center gap-2 rounded-2xl bg-sand p-3">
            <span className="font-bold text-nile">{s.title}</span>
            <span className="text-gray-600">{s.image}</span>
            <button onClick={() => move(s.id, -1)} className="font-bold text-nile">↑</button>
            <button onClick={() => move(s.id, 1)} className="font-bold text-nile">↓</button>
            <button onClick={() => toggleSlide(s)} className="rounded-full bg-gold px-3 py-1 font-bold text-nile">{s.active ? "Hide" : "Show"}</button>
            <button onClick={() => deleteSlide(s.id)} className="rounded-full bg-red-600 px-3 py-1 font-bold text-white">Delete</button>
          </li>
        ))}
      </ul>
    </section>
  );
}
