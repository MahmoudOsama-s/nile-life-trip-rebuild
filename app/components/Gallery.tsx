"use client";

import { useRef, useState } from "react";
import Image from "next/image";
type GalleryProps = {
  tours: { id: number; image: string | null; title: string; city: string }[];
};

const PLACES = [
  { name: "Giza", image: "/giza-pyramids.jpg" },
  { name: "Cairo", image: "/nile-cruise-sunset.webp" },
  { name: "Alexandria", image: "/alexandria-harbour.jpg" },
  { name: "Nile Cruise", image: "/nile-cruise-sunset.webp" },
];

export default function Gallery({ tours }: GalleryProps) {
  const items = tours.filter((tour) => tour.image);
  const [place, setPlace] = useState<string | null>(null);
  const [open, setOpen] = useState<number | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const shown = place ? items.filter((t) => place === "Nile Cruise" ? t.title.toLowerCase().includes("cruise") || t.title.toLowerCase().includes("nile") : t.city.toLowerCase().includes(place.toLowerCase()) || t.title.toLowerCase().includes(place.toLowerCase())) : items;
  const selected = open !== null ? shown[open] : null;
  function pick(p: string) {
    setPlace(p);
    setTimeout(() => gridRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 50);
  }
  return (
    <section className="space-y-6">
      <div className="text-center">
        <p className="font-bold tracking-widest text-gold">GALLERY</p>
        <h2 className="text-3xl font-bold text-nile">See Egypt through our guests&apos; eyes</h2>
        <p className="mx-auto mt-2 max-w-xl text-gray-600">Tap a place to see all its photos.</p>
      </div>
      <div className="grid gap-4 md:grid-cols-4">
        {PLACES.map((p) => {
          const count = items.filter((t) => p.name === "Nile Cruise" ? t.title.toLowerCase().includes("cruise") || t.title.toLowerCase().includes("nile") : t.city.toLowerCase().includes(p.name.toLowerCase()) || t.title.toLowerCase().includes(p.name.toLowerCase())).length;
          return (
            <button key={p.name} onClick={() => pick(p.name)} className={`group relative h-56 overflow-hidden rounded-3xl text-left shadow-lg ${place === p.name ? "ring-4 ring-gold" : ""}`}>
              <Image src={p.image} alt={p.name} fill className="object-cover transition duration-500 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-nile/90 via-nile/30 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5">
                <h3 className="text-xl font-bold text-sand">{p.name}</h3>
                <p className="text-sm text-sand/90">{`${count} photo${count === 1 ? "" : "s"}`}</p>
              </div>
            </button>
          );
        })}
      </div>
      <div ref={gridRef} className="scroll-mt-28 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-bold text-nile">{place ? `${place} photos` : "All photos"}</h3>
          {place && <button onClick={() => setPlace(null)} className="rounded-full border border-nile/20 bg-white/70 px-4 py-2 font-bold text-nile backdrop-blur-md">← Back to all places</button>}
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {shown.map((tour, i) => (
            <button key={tour.id} onClick={() => setOpen(i)} className="group relative overflow-hidden rounded-2xl text-left">
              <Image src={tour.image!} alt={tour.title} width={800} height={600} className="h-48 w-full object-cover transition duration-500 group-hover:scale-105" />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-nile/90 to-transparent px-4 pb-3 pt-8 font-bold text-sand">{tour.title}</span>
            </button>
          ))}
        </div>
        {shown.length === 0 && <p className="text-gray-600">No photos for this place yet.</p>}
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
