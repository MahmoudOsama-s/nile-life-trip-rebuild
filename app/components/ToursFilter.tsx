"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { localePath, placeName, t, whatsappTourUrl } from "../lib/i18n";
import { useLocale } from "../lib/i18n-client";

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
  { name: "Giza", image: "/giza-pyramids.jpg", textKey: "filter.giza.text" },
  { name: "Cairo", image: "/nile-cruise-sunset.webp", textKey: "filter.cairo.text" },
  { name: "Alexandria", image: "/alexandria-harbour.jpg", textKey: "filter.alexandria.text" },
  { name: "Nile Cruise", image: "/nile-cruise-sunset.webp", textKey: "filter.cruise.text" },
  { name: "Fayoum", image: "/giza-pyramids.jpg", textKey: "filter.fayoum.text" },
];

function matchesCity(t: Tour, city: string) {
  if (city === "Nile Cruise") return t.title.toLowerCase().includes("cruise") || t.title.toLowerCase().includes("nile");
  return t.city.toLowerCase().includes(city.toLowerCase());
}

export default function ToursFilter({ tours, initialTab = "All" }: { tours: Tour[]; initialTab?: string }) {
  const locale = useLocale();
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
              <Image src={c.image} alt={placeName(locale, c.name)} fill className="object-cover transition duration-500 group-hover:scale-110"  sizes="(max-width: 768px) 100vw, 50vw" />
              <span className="absolute inset-0 bg-gradient-to-t from-nile/90 via-nile/25 to-transparent" />
              {active && <span className="absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-full bg-gold font-bold text-nile">✓</span>}
              <span className="absolute inset-x-0 bottom-0 p-4 text-sand">
                <span className="block text-xl font-bold">{placeName(locale, c.name)}</span>
                <span className="block text-sm text-sand/85">{t(locale, c.textKey)} • {countFor(c.name) === 1 ? t(locale, "filter.tourCountOne") : t(locale, "filter.tourCount", { count: countFor(c.name) })}</span>
                <span className="mt-1 inline-block rounded-full border border-white/40 bg-white/15 px-3 py-0.5 text-xs font-bold backdrop-blur-md">{active ? t(locale, "filter.tapToClear") : t(locale, "filter.tapToFilter")}</span>
              </span>
            </button>
          );
        })}
      </div>

      <div className="grid items-start gap-6 lg:grid-cols-[280px_1fr]">
        <aside className="space-y-6 rounded-3xl border border-white/40 bg-white/70 p-5 shadow-lg backdrop-blur-md lg:sticky lg:top-24">
          <div>
            <h3 className="font-bold text-nile">{t(locale, "filter.destination")}</h3>
            <div className="mt-2 space-y-1">
              {["All", ...CITIES.map((c) => c.name)].map((name) => (
                <button key={name} onClick={() => setCity(name)} className={`flex w-full items-center justify-between rounded-full px-4 py-2 text-sm font-bold ${city === name ? "bg-nile text-sand" : "text-nile hover:bg-sand"}`}>
                  <span>{name === "All" ? t(locale, "filter.allDestinations") : placeName(locale, name)}</span>
                  <span>{name === "All" ? tours.length : countFor(name)}</span>
                </button>
              ))}
            </div>
          </div>
          <div>
            <h3 className="font-bold text-nile">{t(locale, "filter.duration")}</h3>
            <div className="mt-2 flex flex-wrap gap-2">
              {["Any", "Half day", "Full day"].map((d) => (
                <button key={d} onClick={() => setDuration(d)} className={`rounded-full px-4 py-2 text-sm font-bold ${duration === d ? "bg-nile text-sand" : "border border-nile/20 bg-white/70 text-nile"}`}>{t(locale, d === "Any" ? "filter.any" : d === "Half day" ? "filter.halfDay" : "filter.fullDay")}</button>
              ))}
            </div>
          </div>
          <div>
            <h3 className="font-bold text-nile">{t(locale, "filter.maxPrice", { price: maxPrice })}</h3>
            <input type="range" min={30} max={maxAvailable} step={5} value={maxPrice} onChange={(e) => setMaxPrice(Number(e.target.value))} className="mt-2 w-full accent-[#E9BE57]" />
            <div className="flex justify-between text-xs text-gray-600"><span>$30</span><span>${maxAvailable}</span></div>
          </div>
        </aside>

        <div className="space-y-4">
          <p className="font-bold text-nile">{city !== "All" ? t(locale, "filter.showingIn", { shown: shown.length, total: tours.length, city: placeName(locale, city) }) : t(locale, "filter.showing", { shown: shown.length, total: tours.length })}</p>
          {shown.map((tour) => (
            <article key={tour.id} className="grid min-w-0 overflow-hidden rounded-3xl border border-white/40 bg-white/70 shadow-lg backdrop-blur-md transition hover:-translate-y-1 md:grid-cols-[300px_1fr]">
              <div className="relative h-52 md:h-full md:min-h-[220px]">
                {tour.image && <Image src={tour.image} alt={tour.title} fill className="object-cover"  sizes="(max-width: 768px) 100vw, 50vw" />}
                {tour.rating !== null && tour.rating >= 4 && <span className="absolute right-3 top-3 max-w-[calc(100%-1.5rem)] truncate whitespace-nowrap rounded-full bg-gold px-2.5 py-1 text-[11px] font-bold text-nile sm:px-3 sm:text-xs">★ {tour.rating} • {t(locale, "common.topRated")}</span>}
              </div>
              <div className="min-w-0 space-y-2 p-5">
                <p className="text-xs break-words text-sm font-bold tracking-wide text-gold sm:text-base sm:tracking-widest">{placeName(locale, tour.city).toLocaleUpperCase(locale === "tr" ? "tr-TR" : undefined)}</p>
                <h2 className="break-words text-xl font-bold text-nile sm:text-2xl">{tour.title}</h2>
                {tour.description && <p className="line-clamp-2 break-words text-gray-600 [overflow-wrap:anywhere]">{tour.description.replace(/\*\*|\*|\[([^\]]+)\]\([^)]+\)/g, "$1")}</p>}
                <p className="text-sm text-gray-600">⏱ {tour.duration}h • {t(locale, "filter.privateGuidePickup")}</p>
                <div className="flex flex-wrap items-center gap-3 pt-1 sm:flex-nowrap">
                  <p className="text-xl font-bold text-nile">{t(locale, "common.from")} ${tour.price} <span className="text-sm font-semibold text-gray-600">{t(locale, "common.perPerson")}</span>{tour.old_price && <span className="ml-2 text-base font-semibold text-red-700 line-through">${tour.old_price}</span>}</p>
                  <span className="flex-1" />
                  <a href={whatsappTourUrl(locale, tour.title, tour.price)} target="_blank" rel="noopener noreferrer" className="whitespace-nowrap rounded-full bg-gold px-4 py-2 text-sm font-bold text-nile sm:px-5">WhatsApp</a>
                  <Link href={localePath(locale, `/tours/${tour.slug}`)} className="whitespace-nowrap rounded-full bg-nile px-4 py-2 text-sm font-bold text-sand sm:px-5">{t(locale, "common.details")}</Link>
                </div>
              </div>
            </article>
          ))}
          {shown.length === 0 && <p className="rounded-3xl border border-white/40 bg-white/70 p-8 text-center text-gray-600 shadow-lg">{t(locale, "filter.noMatch")}</p>}
        </div>
      </div>
    </div>
  );
}
