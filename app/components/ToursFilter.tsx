"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";

type Tour = {
  id: number;
  slug: string;
  title: string;
  city: string;
  price: number;
  old_price: number | null;
  rating: number | null;
  duration: string;
  description: string | null;
  image: string | null;
};

const CITIES = [
  { name: "Giza", image: "/giza-pyramids.jpg", text: "Pyramids & Sphinx" },
  { name: "Cairo", image: "/nile-cruise-sunset.webp", text: "Old Cairo & Citadel" },
  { name: "Alexandria", image: "/alexandria-harbour.jpg", text: "Sea & history" },
  { name: "Nile Cruise", image: "/nile-cruise-sunset.webp", text: "Dinner on the Nile" },
  { name: "Fayoum", image: "/giza-pyramids.jpg", text: "Waterfalls & nature" },
];

function matchesCity(t: Tour, city: string) {
  if (city === "Nile Cruise") return t.title.toLowerCase().includes("cruise") || t.title.toLowerCase().includes("nile");
  return t.city.toLowerCase().includes(city.toLowerCase());
}

export default function ToursFilter({ tours, initialTab = "All" }: { tours: Tour[]; initialTab?: string }) {
  const [city, setCity] = useState(CITIES.some((c) => c.name === initialTab) ? initialTab : "All");
  const [duration, setDuration] = useState("Any");
  const maxAvailable = Math.max(50, ...tours.map((t) => t.price));
  const [maxPrice, setMaxPrice] = useState(maxAvailable);

  const shown = useMemo(() => tours.filter((t) => {
    if (city !== "All" && !matchesCity(t, city)) return false;
    const hours = parseFloat(t.duration) || 0;
    if (duration === "Half day" && hours > 5) return false;
    if (duration === "Full day" && hours <= 5) return false;
    if (t.price > maxPrice) return false;
    return true;
  }), [tours, city, duration, maxPrice]);

  const countFor = (name: string) => tours.filter((t) => matchesCity(t, name)).length;

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {CITIES.map((c) => {
          const active = city === c.name;
          return (
            <button key={c.name} onClick={() => setCity(active ? "All" : c.name)} className={`group relative h-40 overflow-hidden rounded-3xl text-left shadow-lg transition hover:-translate-y-1 ${active ? "ring-4 ring-gold" : ""}`}>
              <Image src={c.image} alt={c.name} fill className="object-cover transition duration-500 group-hover:scale-110"  sizes="(max-width: 768px) 100vw, 50vw" />
              <span className="absolute inset-0 bg-gradient-to-t from-nile/90 via-nile/25 to-transparent" />
              {active && <span className="absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-full bg-gold font-bold text-nile">✓</span>}
              <span className="absolute inset-x-0 bottom-0 p-4 text-sand">
                <span className="block text-xl font-bold">{c.name}</span>
                <span className="block text-sm text-sand/85">{c.text} • {countFor(c.name)} tour{countFor(c.name) === 1 ? "" : "s"}</span>
                <span className="mt-1 inline-block rounded-full border border-white/40 bg-white/15 px-3 py-0.5 text-xs font-bold backdrop-blur-md">{active ? "Tap to clear" : "Tap to filter"}</span>
              </span>
            </button>
          );
        })}
      </div>

      <div className="grid items-start gap-6 lg:grid-cols-[280px_1fr]">
        <aside className="space-y-6 rounded-3xl border border-white/40 bg-white/70 p-5 shadow-lg backdrop-blur-md lg:sticky lg:top-24">
          <div>
            <h3 className="font-bold text-nile">Destination</h3>
            <div className="mt-2 space-y-1">
              {["All", ...CITIES.map((c) => c.name)].map((name) => (
                <button key={name} onClick={() => setCity(name)} className={`flex w-full items-center justify-between rounded-full px-4 py-2 text-sm font-bold ${city === name ? "bg-nile text-sand" : "text-nile hover:bg-sand"}`}>
                  <span>{name === "All" ? "All destinations" : name}</span>
                  <span>{name === "All" ? tours.length : countFor(name)}</span>
                </button>
              ))}
            </div>
          </div>
          <div>
            <h3 className="font-bold text-nile">Duration</h3>
            <div className="mt-2 flex flex-wrap gap-2">
              {["Any", "Half day", "Full day"].map((d) => (
                <button key={d} onClick={() => setDuration(d)} className={`rounded-full px-4 py-2 text-sm font-bold ${duration === d ? "bg-nile text-sand" : "border border-nile/20 bg-white/70 text-nile"}`}>{d}</button>
              ))}
            </div>
          </div>
          <div>
            <h3 className="font-bold text-nile">Max price: ${maxPrice}</h3>
            <input type="range" min={30} max={maxAvailable} step={5} value={maxPrice} onChange={(e) => setMaxPrice(Number(e.target.value))} className="mt-2 w-full accent-[#E9BE57]" />
            <div className="flex justify-between text-xs text-gray-600"><span>$30</span><span>${maxAvailable}</span></div>
          </div>
        </aside>

        <div className="space-y-4">
          <p className="font-bold text-nile">Showing {shown.length} of {tours.length} tours{city !== "All" ? ` in ${city}` : ""}</p>
          {shown.map((tour) => (
            <article key={tour.id} className="grid min-w-0 overflow-hidden rounded-3xl border border-white/40 bg-white/70 shadow-lg backdrop-blur-md transition hover:-translate-y-1 md:grid-cols-[300px_1fr]">
              <div className="relative h-52 md:h-full md:min-h-[220px]">
                {tour.image && <Image src={tour.image} alt={tour.title} fill className="object-cover"  sizes="(max-width: 768px) 100vw, 50vw" />}
                {tour.rating !== null && tour.rating >= 4 && <span className="absolute right-3 top-3 whitespace-nowrap rounded-full bg-gold px-3 py-1 text-xs font-bold text-nile">★ {tour.rating} • Top rated</span>}
              </div>
              <div className="min-w-0 space-y-2 p-5">
                <p className="text-xs font-bold tracking-widest text-gold">{tour.city.toUpperCase()}</p>
                <h2 className="text-2xl font-bold text-nile">{tour.title}</h2>
                {tour.description && <p className="line-clamp-2 break-words text-gray-600 [overflow-wrap:anywhere]">{tour.description.replace(/\*\*|\*|\[([^\]]+)\]\([^)]+\)/g, "$1")}</p>}
                <p className="text-sm text-gray-600">⏱ {tour.duration}h • Private guide • Hotel pickup</p>
                <div className="flex flex-wrap items-center gap-3 pt-1 sm:flex-nowrap">
                  <p className="text-xl font-bold text-nile">From ${tour.price} <span className="text-sm font-semibold text-gray-600">/ person</span>{tour.old_price && <span className="ml-2 text-base font-semibold text-red-700 line-through">${tour.old_price}</span>}</p>
                  <span className="flex-1" />
                  <a href={`https://wa.me/201226036805?text=${encodeURIComponent(`Hello Nile Life Trip, I want to book: ${tour.title} - $${tour.price} (from your website nilelifetrip.com)`)}`} target="_blank" rel="noopener noreferrer" className="whitespace-nowrap rounded-full bg-gold px-5 py-2 text-sm font-bold text-nile">WhatsApp</a>
                  <Link href={`/tours/${tour.slug}`} className="whitespace-nowrap rounded-full bg-nile px-5 py-2 text-sm font-bold text-sand">Details →</Link>
                </div>
              </div>
            </article>
          ))}
          {shown.length === 0 && <p className="rounded-3xl border border-white/40 bg-white/70 p-8 text-center text-gray-600 shadow-lg">No tours match these filters yet. Try a higher max price or another city.</p>}
        </div>
      </div>
    </div>
  );
}
