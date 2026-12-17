"use client";

import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";
import Image from "next/image";
import { compressImage } from "../lib/compressImage";

type Slide = { id: number; title: string | null; subtitle: string | null; image: string | null; sort_order: number; active: boolean };

export default function AdminSlidesManager() {
  const [slides, setSlides] = useState<Slide[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState("");
  const [subtitle, setSubtitle] = useState("");
  const [image, setImage] = useState("");
  const [editing, setEditing] = useState<Slide | null>(null);

  async function load() {
    const { data } = await supabase.from("hero_slides").select("*").order("sort_order");
    setSlides(data ?? []);
  }
  useEffect(() => { load(); }, []);

  async function importDefaults() {
    const defaults = [
      { title: "See Egypt in One Perfect Day", subtitle: "Private day tours and Nile dinner cruises, with a local guide and WhatsApp confirmation.", image: "/giza-pyramids.jpg", sort_order: 0, active: true },
      { title: "Giza Pyramids Day Tour", subtitle: "Pyramids, Sphinx and the Valley Temple with a local guide.", image: "/giza-pyramids.jpg", sort_order: 1, active: true },
      { title: "Nile Dinner Cruise", subtitle: "Dinner and a show on the Nile at night.", image: "/nile-cruise-sunset.webp", sort_order: 2, active: true },
      { title: "Alexandria Day Tour", subtitle: "Qaitbay Citadel and the Corniche by the sea.", image: "/alexandria-harbour.jpg", sort_order: 3, active: true },
    ];
    const { error } = await supabase.from("hero_slides").insert(defaults);
    if (error) { alert(error.message); return; }
    load();
  }
  const [uploading, setUploading] = useState(false);
  async function uploadImage(file: File, apply: (url: string) => void) {
    setUploading(true);
    try {
      const compressed = await compressImage(file, 1600, 0.85);
      const fileName = `hero-${Date.now()}.webp`;
      const { error } = await supabase.storage.from("gallery-images").upload(fileName, compressed);
      if (error) { alert(`Upload failed: ${error.message}`); return; }
      const { data } = supabase.storage.from("gallery-images").getPublicUrl(fileName);
      apply(data.publicUrl);
    } finally { setUploading(false); }
  }
  async function addSlide(e: React.FormEvent) {
    e.preventDefault();
    const { error } = await supabase.from("hero_slides").insert({ title, subtitle, image, sort_order: slides.length, active: true });
    if (error) { alert(error.message); return; }
    setTitle(""); setSubtitle(""); setImage(""); setShowForm(false); load();
  }
  async function saveEdit(e: React.FormEvent) {
    e.preventDefault();
    if (!editing) return;
    await supabase.from("hero_slides").update({ title: editing.title, subtitle: editing.subtitle, image: editing.image }).eq("id", editing.id);
    setEditing(null); load();
  }
  async function toggleSlide(slide: Slide) {
    await supabase.from("hero_slides").update({ active: !slide.active }).eq("id", slide.id);
    load();
  }
  async function deleteSlide(id: number) {
    if (!confirm("Delete this slide?")) return;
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
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-xl font-bold text-nile">Hero Slides ({slides.length})</h2>
        <div className="flex gap-2">
          {slides.length === 0 && <button onClick={importDefaults} className="rounded-full bg-nile px-5 py-2 font-bold text-sand">Import the 4 homepage slides</button>}
          <button onClick={() => setShowForm(!showForm)} className="rounded-full bg-gold px-5 py-2 font-bold text-nile">{showForm ? "Cancel" : "+ Add Slide"}</button>
        </div>
      </div>
      {showForm && (
        <form onSubmit={addSlide} className="space-y-3 rounded-2xl bg-white p-4 shadow">
          <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title" required className="w-full rounded-2xl border border-nile/20 bg-sand/50 p-3 focus:border-gold focus:outline-none" />
          <input value={subtitle} onChange={(e) => setSubtitle(e.target.value)} placeholder="Subtitle" className="w-full rounded-2xl border border-nile/20 bg-sand/50 p-3 focus:border-gold focus:outline-none" />
          {image && <Image src={image} alt="Slide preview" width={400} height={200} className="h-36 w-full rounded-2xl object-cover" />}
          <label className="block text-sm font-bold text-nile">Slide photo — upload from your device (auto WebP)
            <input type="file" accept="image/*" onChange={(e) => { const f = e.target.files?.[0]; if (f) uploadImage(f, setImage); }} className="mt-1 block w-full rounded-2xl border border-nile/20 bg-sand/50 p-3" />
          </label>
          <input value={image} onChange={(e) => setImage(e.target.value)} placeholder="…or paste an image link" required className="w-full rounded-2xl border border-nile/20 bg-sand/50 p-3 focus:border-gold focus:outline-none" />
          {uploading && <p className="font-bold text-nile">Uploading photo…</p>}
          <button className="w-full rounded-full bg-nile px-4 py-3 font-bold text-sand">Add Slide</button>
        </form>
      )}
      {editing && (
        <form onSubmit={saveEdit} className="space-y-3 rounded-2xl bg-white p-4 shadow">
          <h3 className="font-bold text-nile">Edit slide</h3>
          <input value={editing.title ?? ""} onChange={(e) => setEditing({ ...editing, title: e.target.value })} placeholder="Title" required className="w-full rounded-2xl border border-nile/20 bg-sand/50 p-3 focus:border-gold focus:outline-none" />
          <input value={editing.subtitle ?? ""} onChange={(e) => setEditing({ ...editing, subtitle: e.target.value })} placeholder="Subtitle" className="w-full rounded-2xl border border-nile/20 bg-sand/50 p-3 focus:border-gold focus:outline-none" />
          {editing.image && <Image src={editing.image} alt="Slide preview" width={400} height={200} className="h-36 w-full rounded-2xl object-cover" />}
          <label className="block text-sm font-bold text-nile">Change photo — upload from your device (auto WebP)
            <input type="file" accept="image/*" onChange={(e) => { const f = e.target.files?.[0]; if (f) uploadImage(f, (url) => setEditing((cur) => cur ? { ...cur, image: url } : cur)); }} className="mt-1 block w-full rounded-2xl border border-nile/20 bg-sand/50 p-3" />
          </label>
          <input value={editing.image ?? ""} onChange={(e) => setEditing({ ...editing, image: e.target.value })} placeholder="…or paste an image link" required className="w-full rounded-2xl border border-nile/20 bg-sand/50 p-3 focus:border-gold focus:outline-none" />
          {uploading && <p className="font-bold text-nile">Uploading photo…</p>}
          <div className="flex flex-wrap gap-2">
            <button className="rounded-full bg-gold px-5 py-2 font-bold text-nile">Save changes</button>
            <button type="button" onClick={() => setEditing(null)} className="rounded-full bg-gray-200 px-5 py-2 font-bold text-gray-900">Cancel</button>
          </div>
        </form>
      )}
      <ul className="space-y-3">
        {slides.map((s) => (
          <li key={s.id} className="flex flex-wrap items-center gap-3 rounded-2xl bg-sand p-3">
            {s.image && <Image src={s.image} alt={s.title ?? "Slide"} width={120} height={70} className="h-14 w-24 rounded-xl object-cover" />}
            <div className="min-w-0 flex-1">
              <p className="font-bold text-nile">{s.title}</p>
              <p className="truncate text-sm text-gray-600">{s.subtitle ?? ""} • {s.image}</p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button onClick={() => move(s.id, -1)} className="rounded-full bg-white px-3 py-1 font-bold text-nile shadow">↑</button>
              <button onClick={() => move(s.id, 1)} className="rounded-full bg-white px-3 py-1 font-bold text-nile shadow">↓</button>
              <button onClick={() => setEditing(s)} className="rounded-full bg-gold px-3 py-1 font-bold text-nile">Edit</button>
              <button onClick={() => toggleSlide(s)} className="rounded-full bg-nile px-3 py-1 font-bold text-sand">{s.active ? "Hide" : "Show"}</button>
              <button onClick={() => deleteSlide(s.id)} className="rounded-full bg-red-600 px-3 py-1 font-bold text-white">Delete</button>
            </div>
          </li>
        ))}
        {slides.length === 0 && <p className="text-gray-600">No slides yet — add your first slide.</p>}
      </ul>
    </section>
  );
}
