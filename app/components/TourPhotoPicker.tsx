"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { supabase } from "../lib/supabase";

// Pick tour photos from the Gallery library — every photo there is already
// compressed to WebP, so the tour never uploads a heavy image again.
// The first selected photo is the main card photo.
export default function TourPhotoPicker({ selected, onChange }: { selected: string[]; onChange: (urls: string[]) => void }) {
  const [photos, setPhotos] = useState<{ id: number; image_url: string; title: string | null; place: string | null }[]>([]);
  useEffect(() => {
    supabase.from("gallery_photos").select("*").order("created_at", { ascending: false }).then(({ data }) => setPhotos(data ?? []));
  }, []);
  function toggle(url: string) {
    onChange(selected.includes(url) ? selected.filter((u) => u !== url) : [...selected, url]);
  }
  if (photos.length === 0) return <p className="text-sm text-gray-600">No photos in the Gallery yet — add some first from Dashboard → Gallery.</p>;
  return (
    <div className="grid grid-cols-3 gap-2 md:grid-cols-4">
      {photos.map((photo) => {
        const isSelected = selected.includes(photo.image_url);
        const index = selected.indexOf(photo.image_url);
        return (
          <button type="button" key={photo.id} onClick={() => toggle(photo.image_url)} className={`relative h-24 overflow-hidden rounded-2xl ${isSelected ? "ring-4 ring-gold" : "opacity-70"}`}>
            <Image src={photo.image_url} alt={photo.title ?? photo.place ?? "Gallery photo"} fill className="object-cover object-center" />
            {isSelected && <span className="absolute left-1 top-1 rounded-full bg-gold px-2 py-0.5 text-xs font-bold text-nile">{index === 0 ? "Main" : index + 1}</span>}
          </button>
        );
      })}
    </div>
  );
}
