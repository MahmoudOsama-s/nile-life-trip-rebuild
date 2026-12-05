"use client";

import { useRef, useState } from "react";
import { supabase } from "../lib/supabase";

function toList(text: string): string[] {
  return text.split("\n").map((s) => s.trim()).filter(Boolean);
}

export default function AddTourForm({ onAdded }: { onAdded: () => void }) {
  const [slug, setSlug] = useState("");
  const [title, setTitle] = useState("");
  const [city, setCity] = useState("");
 const [price, setPrice] = useState("");
 const [oldPrice, setOldPrice] = useState("");
const [rating, setRating] = useState("");
  const [duration, setDuration] = useState("");
  const [description, setDescription] = useState("");
  const [seoTitle, setSeoTitle] = useState("");
  const [seoDescription, setSeoDescription] = useState("");
  const [included, setIncluded] = useState("");
  const [excluded, setExcluded] = useState("");
  const [galleryUrls, setGalleryUrls] = useState("");
  const [imageFiles, setImageFiles] = useState<FileList | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: React.SyntheticEvent) {
    e.preventDefault();
    setErrorMsg("");

    const gallery: string[] = toList(galleryUrls);
    if (imageFiles) {
      for (const file of Array.from(imageFiles)) {
        const fileName = `${Date.now()}-${file.name}`;
        const { data: uploadData, error: uploadError } = await supabase.storage.from("tour-images").upload(fileName, file);
        if (uploadError) { setErrorMsg("Could not upload the image. Please try again."); return; }
        const { data: urlData } = supabase.storage.from("tour-images").getPublicUrl(uploadData.path);
        gallery.push(urlData.publicUrl);
      }
    }
    const imageUrl = gallery[0] ?? null;

    const { error } = await supabase.from("tours").insert({
      slug: slug,
      title: title,
      city: city,
      price: Number(price),
      old_price: oldPrice ? Number(oldPrice) : null,
      rating: rating ? Number(rating) : null,
      duration: duration,
      description: description,
      seo_title: seoTitle || null,
      seo_description: seoDescription || null,
      included: toList(included),
      excluded: toList(excluded),
      images: gallery,
      image: imageUrl,
    });

    if (error) {
      setErrorMsg(`Could not add the tour: ${error.message}`);
      return;
    }

    setSlug(""); setTitle(""); setCity(""); setPrice(""); setOldPrice(""); setRating(""); setDuration(""); setDescription(""); setIncluded(""); setExcluded(""); setGalleryUrls(""); setImageFiles(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
    onAdded();
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 rounded-3xl border border-white/40 bg-white/80 p-6 shadow-lg backdrop-blur-md">
      <h2 className="text-xl font-bold text-nile">Add a tour</h2>
      <input type="text" placeholder="Slug, e.g. luxor-day-tour" required value={slug} onChange={(e) => setSlug(e.target.value)} className="w-full rounded-2xl border border-nile/20 bg-sand/50 p-3 text-gray-900 focus:border-gold focus:outline-none" />
      <input type="text" placeholder="Title" required value={title} onChange={(e) => setTitle(e.target.value)} className="w-full rounded-2xl border border-nile/20 bg-sand/50 p-3 text-gray-900 focus:border-gold focus:outline-none" />
      <input type="text" placeholder="City" required value={city} onChange={(e) => setCity(e.target.value)} className="w-full rounded-2xl border border-nile/20 bg-sand/50 p-3 text-gray-900 focus:border-gold focus:outline-none" />
      <input type="number" placeholder="Price" required min={0} value={price} onChange={(e) => setPrice(e.target.value)} className="w-full rounded-2xl border border-nile/20 bg-sand/50 p-3 text-gray-900 focus:border-gold focus:outline-none" />
      <input type="number" placeholder="Old price (optional)" min={0} value={oldPrice} onChange={(e) => setOldPrice(e.target.value)} className="w-full rounded-2xl border border-nile/20 bg-sand/50 p-3 text-gray-900 focus:border-gold focus:outline-none" />
      <input type="number" placeholder="Rating, e.g. 4.8 (optional)" min={0} max={5} step={0.1} value={rating} onChange={(e) => setRating(e.target.value)} className="w-full rounded-2xl border border-nile/20 bg-sand/50 p-3 text-gray-900 focus:border-gold focus:outline-none" />
      <input type="text" placeholder="Duration, e.g. 8 hours" required value={duration} onChange={(e) => setDuration(e.target.value)} className="w-full rounded-2xl border border-nile/20 bg-sand/50 p-3 text-gray-900 focus:border-gold focus:outline-none" />
      <input type="text" placeholder="Description" required value={description} onChange={(e) => setDescription(e.target.value)} className="w-full rounded-2xl border border-nile/20 bg-sand/50 p-3 text-gray-900 focus:border-gold focus:outline-none" />
      <label className="block text-sm font-bold text-nile">Included — one item per line</label>
      <textarea placeholder={"Local guide\nPrivate transport\nEntrance tickets"} rows={3} value={included} onChange={(e) => setIncluded(e.target.value)} className="w-full rounded-2xl border border-nile/20 bg-sand/50 p-3 text-gray-900 focus:border-gold focus:outline-none" />
      <label className="block text-sm font-bold text-nile">Excluded — one item per line</label>
      <textarea placeholder={"Personal expenses\nTips"} rows={2} value={excluded} onChange={(e) => setExcluded(e.target.value)} className="w-full rounded-2xl border border-nile/20 bg-sand/50 p-3 text-gray-900 focus:border-gold focus:outline-none" />
      <label className="block text-sm font-bold text-nile">SEO — title for Google (optional, e.g. Giza Pyramids Day Tour | Nile Life Trip)</label>
      <input type="text" placeholder="SEO title (optional)" value={seoTitle} onChange={(e) => setSeoTitle(e.target.value)} className="w-full rounded-2xl border border-nile/20 bg-sand/50 p-3 text-gray-900 focus:border-gold focus:outline-none" />
      <label className="block text-sm font-bold text-nile">SEO — description for Google (optional, 150 characters)</label>
      <textarea placeholder="SEO description (optional)" rows={2} value={seoDescription} onChange={(e) => setSeoDescription(e.target.value)} className="w-full rounded-2xl border border-nile/20 bg-sand/50 p-3 text-gray-900 focus:border-gold focus:outline-none" />
      <label className="block text-sm font-bold text-nile">Gallery — upload more than one photo, or paste image URLs (one per line). The first photo is the main card photo.</label>
      <input type="file" accept="image/*" multiple ref={fileInputRef} onChange={(e) => setImageFiles(e.target.files)} className="w-full rounded-2xl border border-nile/20 bg-sand/50 p-3 text-gray-900 focus:border-gold focus:outline-none" />
      <textarea placeholder="https://...\nhttps://..." rows={2} value={galleryUrls} onChange={(e) => setGalleryUrls(e.target.value)} className="w-full rounded-2xl border border-nile/20 bg-sand/50 p-3 text-gray-900 focus:border-gold focus:outline-none" />
      {errorMsg && <p className="text-red-600">{errorMsg}</p>}
      <button type="submit" className="w-full rounded-full bg-nile px-6 py-3 font-bold text-sand">Add tour</button>
    </form>
  );
}

