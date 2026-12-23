"use client";

import { useState } from "react";
import Image from "next/image";
import { t } from "../lib/i18n";
import { useLocale } from "../lib/i18n-client";

export default function TourGallery({ images, title }: { images: string[]; title: string }) {
  const locale = useLocale();
  const [active, setActive] = useState(0);
  if (images.length === 0) return null;
  return (
    <div className="space-y-3">
      <Image src={images[active]} alt={title} width={1200} height={800} className="h-96 w-full rounded-3xl object-cover shadow-lg" />
      {images.length > 1 && (
        <div className="grid grid-cols-4 gap-3">
          {images.map((src, i) => (
            <button key={i} onClick={() => setActive(i)} aria-label={t(locale, "tour.photo", { n: i + 1 })} className={`overflow-hidden rounded-xl ${active === i ? "ring-4 ring-gold" : ""}`}>
              <Image src={src} alt={`${title} photo ${i + 1}`} width={300} height={200} className="h-20 w-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
