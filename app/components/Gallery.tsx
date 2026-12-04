"use client";

import { useState } from "react";
import Image from "next/image";
type GalleryProps = {
  tours: { id: number; image: string | null; title: string }[];
};

export default function Gallery({ tours }: GalleryProps) {
  const items = tours.filter((tour) => tour.image);
  const [open, setOpen] = useState<number | null>(null);
  const selected = open !== null ? items[open] : null;
  return (
    <section className="space-y-4">
      <h2 className="text-2xl font-bold text-nile">Gallery</h2>
      <div className="grid gap-4 md:grid-cols-3">
        {items.map((tour, i) => (
          <button key={tour.id} onClick={() => setOpen(i)} className="group relative overflow-hidden rounded-2xl text-left">
            <Image src={tour.image!} alt={tour.title} width={800} height={600} className="h-48 w-full object-cover transition duration-500 group-hover:scale-105" />
            <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-nile/90 to-transparent px-4 pb-3 pt-8 font-bold text-sand">{tour.title}</span>
          </button>
        ))}
      </div>
      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-nile/90 p-4" onClick={() => setOpen(null)}>
          <div className="relative w-full max-w-3xl">
            <Image src={selected.image!} alt={selected.title} width={1200} height={800} className="h-auto w-full rounded-2xl object-cover" />
            <p className="mt-3 text-center text-lg font-bold text-sand">{selected.title}</p>
            <button onClick={() => setOpen(null)} aria-label="Close" className="absolute -top-3 -right-3 rounded-full bg-gold px-4 py-2 font-bold text-nile">✕</button>
          </div>
        </div>
      )}
    </section>
  );
}
