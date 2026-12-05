"use client";

import { useState } from "react";
import { supabase } from "../lib/supabase";
import TourPhotoPicker from "./TourPhotoPicker";

type Tour = {
  id: number;
  slug: string;
  title: string;
  city: string;
  price: number;
  duration: string;
  description: string;
  image: string | null;
  images?: string[] | null;
  included?: string[] | null;
  excluded?: string[] | null;
  old_price: number | null;
  rating: number | null;
};

function toList(text: string): string[] {
  return text.split("\n").map((s) => s.trim()).filter(Boolean);
}

export default function EditTourForm({
  tour,
  onSaved,
  onCancel,
}: {
  tour: Tour;
  onSaved: () => void;
  onCancel: () => void;
}) {
  const [title, setTitle] = useState(tour.title);
  const [city, setCity] = useState(tour.city);
  const [price, setPrice] = useState(String(tour.price));
  const [duration, setDuration] = useState(tour.duration ?? "");
const [description, setDescription] = useState(tour.description ?? "");
  const [oldPrice, setOldPrice] = useState(
    tour.old_price ? String(tour.old_price) : ""
  );
  const [rating, setRating] = useState(
    tour.rating ? String(tour.rating) : ""
  );
  const [included, setIncluded] = useState((tour.included ?? []).join("\n"));
  const [seoTitle, setSeoTitle] = useState<string>((tour as any).seo_title ?? "");
  const [seoDescription, setSeoDescription] = useState<string>((tour as any).seo_description ?? "");
  const [excluded, setExcluded] = useState((tour.excluded ?? []).join("\n"));
  const [selectedPhotos, setSelectedPhotos] = useState<string[]>(tour.images ?? (tour.image ? [tour.image] : []));

  async function handleSubmit(e: React.SyntheticEvent) {
    e.preventDefault();

    const gallery: string[] = selectedPhotos;
    const imageUrl = gallery[0] ?? tour.image;

    await supabase
      .from("tours")
      .update({
        title: title,
        city: city,
        price: Number(price),
        duration: duration,
        description: description,
        old_price: oldPrice ? Number(oldPrice) : null,
        rating: rating ? Number(rating) : null,
        included: toList(included),
        seo_title: seoTitle || null,
        seo_description: seoDescription || null,
        excluded: toList(excluded),
        images: gallery,
        image: imageUrl,
      })
      .eq("id", tour.id);
    onSaved();
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 rounded-2xl bg-white p-4 shadow">
      <h2 className="text-xl font-bold text-nile">Edit tour: {tour.title}</h2>
      {tour.image && (<img src={tour.image} alt={tour.title} className="h-48 w-full rounded-2xl object-cover" />)}
      <input type="text" required value={title} onChange={(e) => setTitle(e.target.value)} className="w-full rounded border p-2 text-gray-900" />
      <input type="text" required value={city} onChange={(e) => setCity(e.target.value)} className="w-full rounded border p-2 text-gray-900" />
      <input type="number" required value={price} onChange={(e) => setPrice(e.target.value)} className="w-full rounded border p-2 text-gray-900" />
      <input type="text" required value={duration} onChange={(e) => setDuration(e.target.value)} className="w-full rounded border p-2 text-gray-900" />
      <textarea required value={description} onChange={(e) => setDescription(e.target.value)} className="w-full rounded border p-2 text-gray-900" />
      <input type="number" placeholder="Old price (optional)" value={oldPrice} onChange={(e) => setOldPrice(e.target.value)} className="w-full rounded border p-2 text-gray-900" />
      <input type="number" min={1} max={5} placeholder="Rating (optional)" value={rating} onChange={(e) => setRating(e.target.value)} className="w-full rounded border p-2 text-gray-900" />
      <label className="block text-sm font-bold text-nile">Included — one item per line</label>
      <textarea rows={3} value={included} onChange={(e) => setIncluded(e.target.value)} className="w-full rounded border p-2 text-gray-900" />
      <label className="block text-sm font-bold text-nile">Excluded — one item per line</label>
      <textarea rows={2} value={excluded} onChange={(e) => setExcluded(e.target.value)} className="w-full rounded border p-2 text-gray-900" />
      <label className="block text-sm font-bold text-nile">SEO — title for Google (optional)</label>
      <input type="text" placeholder="SEO title (optional)" value={seoTitle} onChange={(e) => setSeoTitle(e.target.value)} className="w-full rounded border p-2 text-gray-900" />
      <label className="block text-sm font-bold text-nile">SEO — description for Google (optional)</label>
      <textarea placeholder="SEO description (optional)" rows={2} value={seoDescription} onChange={(e) => setSeoDescription(e.target.value)} className="w-full rounded border p-2 text-gray-900" />
      <label className="block text-sm font-bold text-nile">Photos — pick from the Gallery (already compressed to WebP). The first photo you pick is the main card photo.</label>
      <TourPhotoPicker selected={selectedPhotos} onChange={setSelectedPhotos} />
      <button type="submit" className="mr-2 rounded-full bg-gold px-6 py-2 font-bold text-nile">Save changes</button>
      <button type="button" onClick={onCancel} className="rounded-full bg-gray-200 px-6 py-2 font-bold text-gray-900">Cancel</button>
    </form>
  );
}
