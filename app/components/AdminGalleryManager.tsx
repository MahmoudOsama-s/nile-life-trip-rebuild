"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { supabase } from "../lib/supabase";
import { compressImage } from "../lib/compressImage";

type GalleryPhoto = { id: number; image_url: string; title: string | null; place: string | null; sort_order: number | null };

const PLACES = ["Giza", "Cairo", "Alexandria", "Nile Cruise"];

export default function AdminGalleryManager() {
  const [photos, setPhotos] = useState<GalleryPhoto[]>([]);
  const [place, setPlace] = useState("Giza");
  const [title, setTitle] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [uploading, setUploading] = useState(false);
  const [visibleCount, setVisibleCount] = useState(12);
  const fileRef = useRef<HTMLInputElement>(null);

  async function loadPhotos() {
    const { data } = await supabase.from("gallery_photos").select("*").order("sort_order", { ascending: true });
    setPhotos(data ?? []);
  }
  useEffect(() => { loadPhotos(); }, []);

  async function handleUpload(e: React.SyntheticEvent) {
    e.preventDefault();
    const files = fileRef.current?.files;
    if (!files || files.length === 0) { setErrorMsg("Choose at least one photo."); return; }
    setErrorMsg("");
    setUploading(true);
    for (const file of Array.from(files)) {
      // Compress to WebP (max 1200px) before upload, so no heavy photo reaches the site.
      const webp = await compressImage(file, 1200, 0.8);
      const fileName = `${Date.now()}-${webp.name}`;
      const { error: upErr } = await supabase.storage.from("gallery-images").upload(fileName, webp);
      if (upErr) { setErrorMsg(`Could not upload ${file.name}: ${upErr.message}`); setUploading(false); return; }
      const { data } = supabase.storage.from("gallery-images").getPublicUrl(fileName);
      // New photos go to the beginning: sort_order lower than the current first photo.
      const minOrder = photos.length ? Math.min(...photos.map((p) => p.sort_order ?? 0)) : 0;
      const { error: dbErr } = await supabase.from("gallery_photos").insert({ image_url: data.publicUrl, title: title || null, place, sort_order: minOrder - 1 });
      if (dbErr) { setErrorMsg(`Could not save ${file.name}: ${dbErr.message}`); setUploading(false); return; }
    }
    setTitle("");
    if (fileRef.current) fileRef.current.value = "";
    setUploading(false);
    loadPhotos();
  }

  const [dragId, setDragId] = useState<number | null>(null);
  const [overId, setOverId] = useState<number | null>(null);

  async function handleDrop(target: GalleryPhoto) {
    if (dragId === null || dragId === target.id) return;
    const from = photos.findIndex((p) => p.id === dragId);
    const to = photos.findIndex((p) => p.id === target.id);
    const next = [...photos];
    const [moved] = next.splice(from, 1);
    next.splice(to, 0, moved);
    setPhotos(next);
    setDragId(null);
    setOverId(null);
    // Save the new order: 0, 1, 2, ... in the dragged order.
    for (let i = 0; i < next.length; i++) {
      await supabase.from("gallery_photos").update({ sort_order: i }).eq("id", next[i].id);
    }
  }

  async function handleDelete(photo: GalleryPhoto) {
    if (!confirm(`Delete this photo from the gallery?`)) return;
    const { error } = await supabase.from("gallery_photos").delete().eq("id", photo.id);
    if (error) { setErrorMsg(`Could not delete: ${error.message}`); return; }
    const fileName = photo.image_url.split("/gallery-images/")[1];
    if (fileName) await supabase.storage.from("gallery-images").remove([decodeURIComponent(fileName)]);
    loadPhotos();
  }

  return (
    <div className="space-y-6">
      <form onSubmit={handleUpload} className="space-y-3 rounded-3xl border border-white/40 bg-white/80 p-6 shadow-lg backdrop-blur-md">
        <h3 className="text-xl font-bold text-nile">Add photos to the Gallery</h3>
        <p className="text-sm font-bold text-nile/70">Drag photos with your mouse to reorder them — the order here is the order on the home page.</p>
        <p className="text-sm text-gray-600">Every photo is compressed and converted to WebP (max 1200px) before upload, so the site stays fast.</p>
        <div className="flex flex-wrap gap-3">
          <select value={place} onChange={(e) => setPlace(e.target.value)} className="rounded-2xl border border-nile/20 bg-sand/50 p-3 font-bold text-nile focus:border-gold focus:outline-none">
            {PLACES.map((p) => <option key={p} value={p}>{p}</option>)}
          </select>
          <input type="text" placeholder="Caption (optional)" value={title} onChange={(e) => setTitle(e.target.value)} className="flex-1 rounded-2xl border border-nile/20 bg-sand/50 p-3 focus:border-gold focus:outline-none" />
        </div>
        <input ref={fileRef} type="file" accept="image/*" multiple className="w-full rounded-2xl border border-nile/20 bg-sand/50 p-3" />
        {errorMsg && <p className="font-bold text-red-600">{errorMsg}</p>}
        <button type="submit" disabled={uploading} className="rounded-full bg-gold px-6 py-3 font-bold text-nile disabled:opacity-50">{uploading ? "Uploading…" : "Upload photos"}</button>
      </form>
      <div className="grid gap-4 md:grid-cols-3">
        {photos.slice(0, visibleCount).map((photo) => (
          <div key={photo.id} draggable onDragStart={() => setDragId(photo.id)} onDragEnd={() => { setDragId(null); setOverId(null); }} onDragOver={(e) => { e.preventDefault(); setOverId(photo.id); }} onDrop={() => handleDrop(photo)} className={`cursor-grab overflow-hidden rounded-3xl bg-white shadow active:cursor-grabbing ${overId === photo.id ? "ring-4 ring-gold" : ""} ${dragId === photo.id ? "opacity-50" : ""}`}>
            <div className="relative aspect-[4/3]"><Image src={photo.image_url} alt={photo.title ?? photo.place ?? "Gallery photo"} fill className="object-cover object-center" /></div>
            <div className="flex items-center justify-between gap-2 p-3">
              <p className="truncate text-sm font-bold text-nile">{photo.title ?? photo.place ?? "Photo"}</p>
              <button onClick={() => handleDelete(photo)} className="shrink-0 rounded-full bg-red-600 px-3 py-1 text-sm font-bold text-white">Delete</button>
            </div>
          </div>
        ))}
      </div>
      {photos.length === 0 && <p className="text-gray-600">No gallery photos yet — upload the first ones above.</p>}
      {photos.length > visibleCount && (
        <div className="text-center">
          <button onClick={() => setVisibleCount((c) => c + 12)} className="rounded-full bg-nile px-8 py-3 font-bold text-sand">Show more ({photos.length - visibleCount} left)</button>
        </div>
      )}
    </div>
  );
}
