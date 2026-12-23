import TourCard from "./TourCard";
import Image from "next/image";
import { t } from "../lib/i18n";
import { getLocale } from "../lib/i18n-server";

type PopularToursProps = {
  tours: {
    id: number;
    slug: string;
    title: string;
    city: string;
    price: number;
    old_price: number | null;
    rating: number | null;
    duration: string;
    image: string | null;
  }[];
};

export default async function PopularTours({ tours }: PopularToursProps) {
  const locale = await getLocale();
  return (
    <section className="relative overflow-hidden rounded-3xl">
      <Image src="https://quhnwjgexfurajpagyzx.supabase.co/storage/v1/object/public/gallery-images/1785794765_IMG_5380.webp" alt={t(locale, "popular.imageAlt")} fill className="object-cover"  sizes="(max-width: 768px) 100vw, 50vw" />
      <div className="absolute inset-0 bg-nile/70" />
      <div className="relative space-y-6 p-8 md:p-12">
        <div className="text-center">
          <p className="break-words text-sm font-bold tracking-wide text-gold sm:text-base sm:tracking-widest">{t(locale, "popular.eyebrow")}</p>
          <h2 className="text-3xl font-bold text-sand">{t(locale, "popular.title")}</h2>
          <p className="mx-auto mt-2 max-w-xl text-sand/85">{t(locale, "popular.subtitle")}</p>
        </div>
        <div className="grid items-stretch gap-6 lg:grid-cols-3">
          {tours.slice(0, 3).map((tour) => (
            <TourCard
              key={tour.id}
              slug={tour.slug}
              title={tour.title}
              city={tour.city}
              price={tour.price}
              oldPrice={tour.old_price}
              rating={tour.rating}
              duration={tour.duration}
              image={tour.image}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
