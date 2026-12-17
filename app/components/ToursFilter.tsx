"use client";

import { useState } from "react";
import TourCard from "./TourCard";

type Tour = {
  id: number;
  slug: string;
  title: string;
  city: string;
  price: number;
  old_price: number | null;
  rating: number | null;
  duration: string;
  image: string | null;
};

const TABS = ["All", "Cairo", "Giza", "Alexandria", "Nile Cruise"];

export default function ToursFilter({ tours, initialTab = "All" }: { tours: Tour[]; initialTab?: string }) {
  const [tab, setTab] = useState(TABS.includes(initialTab) ? initialTab : "All");
  const shown = tab === "All" ? tours : tours.filter((t) => tab === "Nile Cruise" ? t.title.toLowerCase().includes("cruise") || t.title.toLowerCase().includes("nile") : t.city.toLowerCase().includes(tab.toLowerCase()));
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {TABS.map((t) => (
          <button key={t} onClick={() => setTab(t)} className={`rounded-full px-5 py-2 font-bold ${tab === t ? "bg-nile text-sand" : "border border-nile/20 bg-white/70 text-nile backdrop-blur-md"}`}>{t}</button>
        ))}
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {shown.map((tour) => (
          <TourCard key={tour.id} slug={tour.slug} title={tour.title} city={tour.city} price={tour.price} oldPrice={tour.old_price} rating={tour.rating} duration={tour.duration} image={tour.image} />
        ))}
      </div>
      {shown.length === 0 && <p className="text-gray-600">No tours in this category yet.</p>}
    </div>
  );
}
