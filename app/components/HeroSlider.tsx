"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { heroSlideText, localePath, t } from "../lib/i18n";
import { useLocale } from "../lib/i18n-client";

type Slide = {
  id: number;
  title: string | null;
  subtitle: string | null;
  image: string | null;
};

const FALLBACK_SLIDES: (Slide & { titleKey: string; subtitleKey: string })[] = [
  { id: 1, title: null, subtitle: null, titleKey: "hero.fallback1.title", subtitleKey: "hero.fallback1.subtitle", image: "/giza-pyramids.jpg" },
  { id: 2, title: null, subtitle: null, titleKey: "hero.fallback2.title", subtitleKey: "hero.fallback2.subtitle", image: "/giza-pyramids.jpg" },
  { id: 3, title: null, subtitle: null, titleKey: "hero.fallback3.title", subtitleKey: "hero.fallback3.subtitle", image: "/nile-cruise-sunset.webp" },
  { id: 4, title: null, subtitle: null, titleKey: "hero.fallback4.title", subtitleKey: "hero.fallback4.subtitle", image: "/alexandria-harbour.jpg" },
];

export default function HeroSlider({ slides }: { slides: Slide[] }) {
  const locale = useLocale();
  const items = slides.length > 0 ? slides : FALLBACK_SLIDES;
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setIndex((i) => (i + 1) % items.length), 6000);
    return () => clearInterval(timer);
  }, [items.length]);

  const slide = items[index];
  const fallback = "titleKey" in slide ? (slide as (typeof FALLBACK_SLIDES)[number]) : null;
  const slideTitle = fallback ? t(locale, fallback.titleKey) : heroSlideText(locale, slide.title);
  const slideSubtitle = fallback ? t(locale, fallback.subtitleKey) : heroSlideText(locale, slide.subtitle);

  return (
    <section className="relative h-[100svh] min-h-[560px] overflow-hidden">
      {slide.image && (
        <Image key={slide.id} src={slide.image} alt={slideTitle ?? "Nile Life Trip"} fill priority sizes="100vw" className="object-cover" />
      )}
      <div className="absolute inset-0 bg-gradient-to-r from-nile/90 via-nile/60 to-nile/20" />
      <div className="relative mx-auto flex h-full max-w-[1440px] flex-col items-start justify-center px-4 pt-16 text-left text-sand lg:px-8">
        <p className="mb-3 inline-block w-fit rounded-full border border-white/30 bg-white/10 px-4 py-1 text-sm backdrop-blur-md">{t(locale, "hero.eyebrow")}</p>
        <h1 className="max-w-3xl text-4xl font-bold md:text-6xl">{slideTitle}</h1>
        <p className="mt-4 max-w-xl text-lg">{slideSubtitle}</p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Link href={localePath(locale, "/tours")} className="rounded-full bg-gold px-6 py-3 font-bold text-nile">{t(locale, "common.browseTours")}</Link>
          <span className="rounded-full border border-white/30 bg-white/10 px-6 py-3 backdrop-blur-md">{t(locale, "hero.lovedByGuests")}</span>
        </div>
        <div className="mt-10 flex flex-wrap gap-3">
          <span className="rounded-2xl border border-white/30 bg-white/10 px-5 py-3 backdrop-blur-md"><strong className="block text-xl text-gold">★ 5.0</strong><span className="text-sm text-sand/85">{t(locale, "hero.guestRating")}</span></span>
          <span className="rounded-2xl border border-white/30 bg-white/10 px-5 py-3 backdrop-blur-md"><strong className="block text-xl text-gold">16</strong><span className="text-sm text-sand/85">{t(locale, "hero.dayToursCruises")}</span></span>
          <span className="rounded-2xl border border-white/30 bg-white/10 px-5 py-3 backdrop-blur-md"><strong className="block text-xl text-gold">200+</strong><span className="text-sm text-sand/85">{t(locale, "hero.happyGuests")}</span></span>
          <span className="rounded-2xl border border-white/30 bg-white/10 px-5 py-3 backdrop-blur-md"><strong className="block text-xl text-gold">5</strong><span className="text-sm text-sand/85">{t(locale, "hero.guideLanguages")}</span></span>
        </div>
      </div>
      <div className="absolute bottom-6 left-1/2 flex -translate-x-1/2 gap-2">
        {items.map((s, i) => (
          <button key={s.id} onClick={() => setIndex(i)} aria-label={t(locale, "hero.slide", { n: i + 1 })} className={`h-2.5 rounded-full transition-all ${i === index ? "w-8 bg-gold" : "w-2.5 bg-white/50"}`} />
        ))}
      </div>
      <button onClick={() => setIndex((index - 1 + items.length) % items.length)} aria-label={t(locale, "hero.previousSlide")} className="absolute left-4 top-1/2 hidden -translate-y-1/2 rounded-full border border-white/30 bg-nile/60 px-4 py-2 text-sand backdrop-blur-md lg:block">‹</button>
      <button onClick={() => setIndex((index + 1) % items.length)} aria-label={t(locale, "hero.nextSlide")} className="absolute right-4 top-1/2 hidden -translate-y-1/2 rounded-full border border-white/30 bg-nile/60 px-4 py-2 text-sand backdrop-blur-md lg:block">›</button>
    </section>
  );
}
